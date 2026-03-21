"""
MLB セイバーメトリクスデータ取得スクリプト

pybaseball から打撃・投球の高度統計を取得し、
PostgreSQL の batting_sabermetrics / pitching_sabermetrics テーブルに投入する。

使い方:
  python fetch_sabermetrics.py                    # 現在のシーズン
  python fetch_sabermetrics.py --season 2024      # 指定シーズン
  python fetch_sabermetrics.py --season 2010-2020 # 期間指定
"""

import argparse
import os
import sys
from datetime import datetime, timezone

import psycopg2
from dotenv import load_dotenv
from pybaseball import batting_stats, pitching_stats, playerid_reverse_lookup

load_dotenv()

DATABASE_URL = os.environ.get("DATABASE_URL")
if not DATABASE_URL:
    print("ERROR: DATABASE_URL が設定されていません", file=sys.stderr)
    sys.exit(1)


def get_connection():
    return psycopg2.connect(DATABASE_URL)


def log_import(conn, import_type: str, season: int, records_count: int, status: str, error_message: str | None = None):
    """import_logs テーブルに実行履歴を記録"""
    with conn.cursor() as cur:
        cur.execute(
            """
            INSERT INTO import_logs (import_type, season, records_count, status, error_message, started_at, finished_at)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """,
            (import_type, season, records_count, status, error_message, datetime.now(timezone.utc), datetime.now(timezone.utc)),
        )
    conn.commit()


def safe_float(val):
    """NaN / None を安全に float に変換"""
    if val is None:
        return None
    try:
        f = float(val)
        if f != f:  # NaN check
            return None
        return f
    except (ValueError, TypeError):
        return None


def build_fangraphs_to_mlb_map(fangraphs_ids: list[int]) -> dict[int, int]:
    """FanGraphs ID → MLB ID のマッピングを構築"""
    print(f"  Building FanGraphs→MLB ID mapping for {len(fangraphs_ids)} players...")
    try:
        lookup = playerid_reverse_lookup(fangraphs_ids, key_type="fangraphs")
        mapping = {}
        for _, row in lookup.iterrows():
            fg_id = int(row["key_fangraphs"])
            mlb_id = row["key_mlbam"]
            if mlb_id is not None and not (isinstance(mlb_id, float) and mlb_id != mlb_id):
                mapping[fg_id] = int(mlb_id)
        print(f"  → Mapped {len(mapping)}/{len(fangraphs_ids)} players.")
        return mapping
    except Exception as e:
        print(f"  WARNING: ID mapping failed: {e}", file=sys.stderr)
        return {}


def fetch_batting(conn, season: int):
    """打撃セイバーメトリクスを取得してDBに投入"""
    print(f"Fetching batting stats for {season}...")

    try:
        df = batting_stats(season, qual=50)
    except Exception as e:
        log_import(conn, "batting", season, 0, "failure", str(e))
        print(f"ERROR: batting_stats 取得失敗: {e}", file=sys.stderr)
        return

    # FanGraphs ID → MLB ID マッピング
    fg_ids = [int(x) for x in df["IDfg"].tolist()]
    id_map = build_fangraphs_to_mlb_map(fg_ids)

    count = 0
    with conn.cursor() as cur:
        cur.execute("DELETE FROM batting_sabermetrics WHERE season = %s", (season,))

        for _, row in df.iterrows():
            fg_id = int(row["IDfg"])
            mlb_id = id_map.get(fg_id)
            if mlb_id is None:
                continue

            cur.execute(
                """
                INSERT INTO batting_sabermetrics
                    (mlb_player_id, season, wrc_plus, woba, war, babip, iso, hard_hit_pct, barrel_pct)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    mlb_id,
                    season,
                    safe_float(row.get("wRC+")),
                    safe_float(row.get("wOBA")),
                    safe_float(row.get("WAR")),
                    safe_float(row.get("BABIP")),
                    safe_float(row.get("ISO")),
                    safe_float(row.get("Hard%")),
                    safe_float(row.get("Barrel%")),
                ),
            )
            count += 1

    conn.commit()
    log_import(conn, "batting", season, count, "success")
    print(f"  → {count} batting records inserted.")


def fetch_pitching(conn, season: int):
    """投球セイバーメトリクスを取得してDBに投入"""
    print(f"Fetching pitching stats for {season}...")

    try:
        df = pitching_stats(season, qual=30)
    except Exception as e:
        log_import(conn, "pitching", season, 0, "failure", str(e))
        print(f"ERROR: pitching_stats 取得失敗: {e}", file=sys.stderr)
        return

    # FanGraphs ID → MLB ID マッピング
    fg_ids = [int(x) for x in df["IDfg"].tolist()]
    id_map = build_fangraphs_to_mlb_map(fg_ids)

    count = 0
    with conn.cursor() as cur:
        cur.execute("DELETE FROM pitching_sabermetrics WHERE season = %s", (season,))

        for _, row in df.iterrows():
            fg_id = int(row["IDfg"])
            mlb_id = id_map.get(fg_id)
            if mlb_id is None:
                continue

            cur.execute(
                """
                INSERT INTO pitching_sabermetrics
                    (mlb_player_id, season, fip, x_fip, war, k_pct, bb_pct, csw_pct, hard_hit_pct)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    mlb_id,
                    season,
                    safe_float(row.get("FIP")),
                    safe_float(row.get("xFIP")),
                    safe_float(row.get("WAR")),
                    safe_float(row.get("K%")),
                    safe_float(row.get("BB%")),
                    safe_float(row.get("CSW%")),
                    safe_float(row.get("Hard%")),
                ),
            )
            count += 1

    conn.commit()
    log_import(conn, "pitching", season, count, "success")
    print(f"  → {count} pitching records inserted.")


def parse_season(value: str) -> list[int]:
    """シーズン引数をパース。'2024' → [2024], '2010-2020' → [2010..2020]"""
    if "-" in value:
        parts = value.split("-", 1)
        start, end = int(parts[0]), int(parts[1])
        if start > end:
            print(f"ERROR: 開始年({start})が終了年({end})より大きいです", file=sys.stderr)
            sys.exit(1)
        return list(range(start, end + 1))
    return [int(value)]


def main():
    parser = argparse.ArgumentParser(description="MLB セイバーメトリクス取得")
    parser.add_argument("--season", type=str, default=str(datetime.now().year), help="対象シーズン (例: 2024, 2010-2020)")
    args = parser.parse_args()

    seasons = parse_season(args.season)

    conn = get_connection()
    try:
        for i, season in enumerate(seasons):
            print(f"\n[{i + 1}/{len(seasons)}] === {season} シーズン ===")
            fetch_batting(conn, season)
            fetch_pitching(conn, season)
        print(f"\nDone! ({len(seasons)} seasons: {seasons[0]}-{seasons[-1]})" if len(seasons) > 1 else f"\nDone! ({seasons[0]} season)")
    finally:
        conn.close()


if __name__ == "__main__":
    main()
