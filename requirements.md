# MLB Stats JP — 要件定義書

> バージョン: 1.3  
> 作成日: 2026-03-21  
> ステータス: Final

---

## 1. プロジェクト概要

| 項目                 | 内容                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| プロジェクト名（仮） | MLB Stats JP                                                         |
| 目的                 | MLB選手・チーム情報を日本語で快適に検索・閲覧・比較できるWebサービス |
| ターゲットユーザー   | 全レベルのMLBファン（初心者〜コア）                                  |
| 主要言語             | 日本語メイン（選手名・UIすべて日本語）                               |
| データ更新頻度       | シーズン単位（シーズン中は定期 revalidate）                          |
| デザイン方針         | スポーツアプリ風（カードUI・グラフ定番）                             |

---

## 2. ペルソナ

### 2.1 メインペルソナ

**田中 蓮（28歳）— ソフトウェアエンジニア・東京在住**

MLB歴6年。大谷翔平をきっかけに沼り、今はセイバーメトリクスにハマり中。ファンタジーベースボールはMLB公式アプリで3シーズン継続中。毎朝の通勤電車でスタッツを確認するのが日課。

| 属性         | 内容                                     |
| ------------ | ---------------------------------------- |
| 年齢         | 20代・デイリーユーザー（毎日チェック）   |
| 関心         | セイバーメトリクス・ファンタジースポーツ |
| デバイス     | スマホ＋PC 両方同程度                    |
| ITリテラシー | 高（エンジニア）                         |

**目標・動機**

- ファンタジーのロスターを最適化するため、週次でスタッツを比較したい
- 大谷・山本・今永の成績を毎朝1分で確認したい
- OPS・wRC+・FIPなど深いスタッツも臆せず見たい
- 「このピッチャーとあのバッターどっちが貢献してる？」をパッと比べたい

**フラストレーション（既存サービスへの不満）**

- MLB公式サイトは英語で重い。スマホで見づらい
- Baseball Referenceは情報量が多すぎて欲しい数字を探しにくい
- 日本語サービスは基本スタッツしかなく、分析が物足りない
- 選手を比べたいのに、いちいち別タブで開き直す必要がある

### 2.2 主な利用シーン

| シーン                 | デバイス | 時間帯         | 所要     | 求めるもの                             |
| ---------------------- | -------- | -------------- | -------- | -------------------------------------- |
| 朝の通勤チェック       | スマホ   | 7〜9時         | 1〜2分   | 日本人選手への最短アクセス・カード表示 |
| ファンタジー戦略タイム | PC       | 夜（週1〜2回） | 10〜30分 | 選手比較・ソート可能なスタッツ表       |
| 試合観戦中のながら見   | スマホ   | 深夜〜早朝     | 断続的   | ダークモード・片手操作・検索速度       |
| SNSでの話題共有        | スマホ   | 随時           | 30秒     | 比較URLシェア・OGPプレビュー           |

---

## 3. デザイン方針

### 3.1 基本方針

| 項目               | 方針                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------- |
| 情報密度           | 高め。スタッツを省略せず出す。指標名にツールチップで説明を付けて全レベルに開く        |
| カラーモード       | ダークモード標準搭載。システム設定に自動追従（深夜観戦ユーザー対応）                  |
| タイポグラフィ     | 数字は `font-variant-numeric: tabular-nums`（等幅）で縦揃え。Tailwind: `tabular-nums` |
| モバイルレイアウト | 主要5スタッツをファーストビューに収める。横スクロールより縦積み優先                   |
| 日本人選手         | チーム詳細・検索結果で🇯🇵アイコン＋ハイライト表示                                      |
| 体感速度           | Skeleton UIで遷移の待ちを感じさせない。検索は debounce 300ms                          |

### 3.2 機能別UX優先順位

| 優先度 | 機能                       | 理由                             |
| ------ | -------------------------- | -------------------------------- |
| 最高   | 日本人選手への最短アクセス | 毎朝1分チェックのメインフロー    |
| 最高   | 選手比較ページのURLシェア  | ファンタジー勢のSNS共有ニーズ    |
| 高     | スタッツのソート・フィルタ | ファンタジーのロスター検討で必須 |
| 高     | ダークモード               | 深夜観戦中のながら見に直結       |
| 中     | 指標のツールチップ説明     | セイバー系を全レベルに開く橋渡し |
| 中     | OGP・SNSプレビュー         | 比較URLシェア時の体験向上        |

### 3.3 Do / Don't

**Do — やること**

- 数字は `font-variant-numeric: tabular-nums` で縦揃え
- 主要スタッツを大きく、補助スタッツを小さく階層化
- Skeleton UIで遷移の体感速度を高める
- 日本人選手に🇯🇵アイコン＋ハイライト
- 比較ページはURLクエリパラメータで状態管理しシェア可能に
- 指標名ホバーでツールチップ（wRC+とは？）
- ダークモードをシステム設定に自動追従
- スマホ：主要5項目をファーストビューに収める

**Don't — やらないこと**

- スタッツを省略・簡略化しすぎる
- モバイルでの横スクロール多用
- ページ遷移のたびにフル再ロード感を与える
- チーム選択が深い階層に埋まる
- グラフを装飾目的で多用（3D円グラフ等）
- 比較URLが共有できないステート管理
- ライトモードのみでリリース

### 3.4 デザインリファレンス

| 参考サイト                    | 参考にする点                                                    |
| ----------------------------- | --------------------------------------------------------------- |
| The Athletic                  | 情報密度とグラフのバランス・データが多くても読みやすい余白設計  |
| Sleeper（ファンタジーアプリ） | 選手カードのビジュアル強度・写真・数字・バッジの組み合わせ      |
| Baseball Savant               | パーセンタイル表示で「良い/悪い」が色で一目でわかる数字の見せ方 |

---

## 4. 技術スタック

| レイヤー         | 採用技術                                             |
| ---------------- | ---------------------------------------------------- |
| フレームワーク   | Next.js 15（App Router）                             |
| 言語             | TypeScript                                           |
| スタイリング     | Tailwind CSS                                         |
| グラフ           | Recharts または Chart.js                             |
| データフェッチ   | MLB Stats API（公式・無料）+ Next.js ISR fetch cache |
| クライアント状態 | SWR（検索・比較の Client Component 部分）            |
| モノレポ         | Turborepo + pnpm workspaces                          |
| ホスティング     | Vercel（想定）                                       |
| 日本語マッピング | 独自 JSON ファイル（`japanese-names.json`）          |

---

## 5. ページ構成（MVP）

### 3.1 ページ一覧

| ページ名   | パス                  | SC/CC | 概要                                                          |
| ---------- | --------------------- | ----- | ------------------------------------------------------------- |
| チーム一覧 | `/teams`              | SC    | 30球団をア・リーグ/ナ・リーグ・地区別にカード表示             |
| チーム詳細 | `/teams/[teamId]`     | SC    | 40人ロスター・地区順位・チームスタッツ                        |
| 選手検索   | `/players`            | CC    | 日本語名でもインクリメンタルサーチ、ポジション/チームフィルタ |
| 選手詳細   | `/players/[playerId]` | SC    | プロフィール・スタッツカード・グラフ表示                      |
| 選手比較   | `/compare`            | CC    | 2名を並べてスタッツ比較（URLで状態共有可）                    |

> SC = Server Component（ISRキャッシュ）、CC = Client Component（インタラクティブ）

### 3.2 ルーティング補足

- `/teams/[teamId]` と `/players/[playerId]` は `generateStaticParams` でビルド時静的生成
- `/compare?p1={playerId}&p2={playerId}` のクエリパラメータで比較状態を管理し、URLシェア対応
- 選手検索は内部 Route Handler（`/api/players/search`）経由でMLB Stats APIを叩く

---

## 6. 機能要件

### 4.1 選手・チーム検索

- 日本語名（例：「大谷翔平」）での検索 → `japanese-names.json` でplayerIdに変換して検索
- 英語名でのインクリメンタルサーチ（debounce 300ms）
- ポジションフィルター（SP / RP / C / 1B / 2B / 3B / SS / OF）
- チームフィルター（30球団）

### 4.2 選手詳細

- プロフィール：氏名（日本語・英語）、生年月日、出身国、身長/体重（cm/kg換算表示）、ポジション、背番号、在籍チーム、MLB初出場日
- 打撃成績：打率・HR・打点・安打・OBP・SLG・OPS・三振・四球・盗塁
- 投手成績：ERA・WHIP・勝敗・セーブ・奪三振・与四球・投球回
- **大谷翔平など二刀流選手：打者/投手タブ切り替えで両方のスタッツを表示**
- グラフ：年度別成績推移（折れ線グラフ）

### 4.3 選手比較

- 2名を選んで主要スタッツを並べて表示
- 打撃・投手・WAR（フェーズ2）など軸を切り替えて比較
- 二刀流選手は比較ページでも特別ケースとして処理

### 4.4 チーム詳細

- 40人ロスター一覧（背番号・名前・ポジション・選手詳細リンク）
- 日本人選手はロスター内でハイライト表示
- 地区順位表（勝敗・勝率・ゲーム差・連勝連敗）
- チームロゴ：`https://www.mlbstatic.com/team-logos/{teamId}.svg` を使用

---

## 7. 表示スタッツ詳細

### 5.1 MLB Stats APIで取得可能なスタッツ（MVP対象）

**打撃**

| スタッツ | フィールド名  |
| -------- | ------------- |
| 打率     | `avg`         |
| 本塁打   | `homeRuns`    |
| 打点     | `rbi`         |
| 安打     | `hits`        |
| 出塁率   | `obp`         |
| 長打率   | `slg`         |
| OPS      | `ops`         |
| 三振     | `strikeOuts`  |
| 四球     | `baseOnBalls` |
| 盗塁     | `stolenBases` |

**投手**

| スタッツ  | フィールド名      |
| --------- | ----------------- |
| 防御率    | `era`             |
| WHIP      | `whip`            |
| 勝利/敗北 | `wins` / `losses` |
| セーブ    | `saves`           |
| 奪三振    | `strikeOuts`      |
| 与四球    | `baseOnBalls`     |
| 投球回    | `inningsPitched`  |

### 5.2 フェーズ2以降で追加するスタッツ（要別途データソース）

| スタッツ           | 取得元                         | 備考                        |
| ------------------ | ------------------------------ | --------------------------- |
| wRC+ / wOBA        | FanGraphs                      | 有料APIまたはデータ手動管理 |
| FIP / xFIP         | FanGraphs                      | 同上                        |
| WAR（fWAR / bWAR） | FanGraphs / Baseball Reference | 各サイト独自計算            |
| OAA / DRS          | Statcast / FanGraphs           | 守備指標                    |
| 年俸・契約情報     | Spotrac等                      | 有料サービス検討            |

---

## 8. データソース

### 6.1 MLB Stats API（公式・無料）

ベースURL：`https://statsapi.mlb.com/api/v1`  
APIキー不要。HTTPS、CORS対応。

| エンドポイント                                                           | 用途             |
| ------------------------------------------------------------------------ | ---------------- |
| `GET /teams?sportId=1`                                                   | 全30球団一覧     |
| `GET /teams/{teamId}/roster?rosterType=40Man`                            | チームロスター   |
| `GET /standings?leagueId=103,104&season={year}`                          | リーグ順位表     |
| `GET /people/{playerId}`                                                 | 選手プロフィール |
| `GET /people/search?names={query}&sportIds=1`                            | 選手名検索       |
| `GET /people/{playerId}/stats?stats=season&group=hitting&season={year}`  | 打撃成績         |
| `GET /people/{playerId}/stats?stats=season&group=pitching&season={year}` | 投手成績         |

### 6.2 日本語名マスターデータ（独自管理）

```json
{
  "660271": { "ja": "大谷翔平", "en": "Shohei Ohtani", "highlight": true },
  "673540": { "ja": "山本由伸", "en": "Yoshinobu Yamamoto", "highlight": true },
  "681911": { "ja": "今永昇太", "en": "Shota Imanaga", "highlight": true }
}
```

- MLB Stats APIのplayerIdをキーに管理
- 日本語検索時はこのJSONでIDに変換してからAPI検索
- 新選手追加はJSONに1行追記するだけ

---

## 9. プロジェクト構成

```
mlb-stats-jp/                        # Turborepo root
├── package.json
├── turbo.json
├── pnpm-workspace.yaml
├── .env.example
│
├── apps/
│   └── web/                         # Next.js本体
│       ├── next.config.ts
│       ├── tailwind.config.ts
│       ├── app/                     # App Router
│       │   ├── layout.tsx
│       │   ├── page.tsx
│       │   ├── teams/
│       │   │   ├── page.tsx         # SC: チーム一覧
│       │   │   └── [teamId]/
│       │   │       ├── page.tsx     # SC: チーム詳細
│       │   │       └── loading.tsx
│       │   ├── players/
│       │   │   ├── page.tsx         # CC: 選手検索
│       │   │   └── [playerId]/
│       │   │       ├── page.tsx     # SC: 選手詳細
│       │   │       └── loading.tsx
│       │   ├── compare/
│       │   │   └── page.tsx         # CC: 選手比較
│       │   └── api/
│       │       └── players/search/
│       │           └── route.ts     # Route Handler: 検索API
│       ├── components/
│       │   ├── layout/              # Header, Footer
│       │   ├── teams/               # TeamCard, TeamGrid, RosterTable
│       │   ├── players/             # PlayerCard, PlayerSearchBox, StatsTable, StatsRadarChart
│       │   ├── compare/             # CompareSelector, CompareTable
│       │   └── ui/                  # Badge, Skeleton, StatPill
│       ├── lib/
│       │   ├── mlb/                 # APIコール関数（teams.ts, players.ts, standings.ts）
│       │   ├── constants/           # teams.ts（30球団マスター）, japanese-players.ts
│       │   └── utils/               # stats.ts（フォーマット・単位変換）, search.ts
│       └── data/
│           ├── japanese-names.json  # 日本語名マスター
│           └── team-meta.json       # チームカラー等
│
├── packages/
│   ├── mlb-api/                     # MLB Stats APIクライアント（共有パッケージ）
│   ├── types/                       # 共有型定義
│   └── ui/                          # 共有コンポーネント（将来用）
│
└── tooling/
    ├── eslint-config/
    └── typescript-config/
```

---

## 10. データフェッチ戦略

| 場所                   | 戦略                                         | 用途                                     |
| ---------------------- | -------------------------------------------- | ---------------------------------------- |
| Server Component       | `fetch(url, { next: { revalidate: 3600 } })` | チーム一覧・チーム詳細・選手詳細         |
| `generateStaticParams` | ビルド時静的生成                             | `/teams/[teamId]`・`/players/[playerId]` |
| Client Component + SWR | `/api/players/search` 内部Route Handler      | 選手検索・比較                           |

---

## 11. 注意事項・設計上の制約

### 9.1 二刀流選手への対応（最重要）

大谷翔平など打者・投手両方のスタッツを持つ選手は、`hitting` と `pitching` を別々にフェッチして合成する。`packages/mlb-api/players.ts` に最初から `isDualThreat` フラグを組み込んで設計する。

### 9.2 MLB Stats APIの制約

- レート制限は公式に明記なし。ISRキャッシュで本番リクエスト数を最小化する
- `season` パラメータは常に明示的に指定（省略時の挙動がオフシーズン中に不安定）
- 身長・体重はフィート/ポンド表記 → `utils/stats.ts` でcm/kg変換を行う
- チームロゴはAPIに含まれない → `https://www.mlbstatic.com/team-logos/{teamId}.svg` を使用

### 11.3 フェーズ分け

**フェーズ1（MVP）**：MLB Stats APIで取得できる標準スタッツに絞って実装。日本語名マスターはDB管理。

**フェーズ2**：pybaseball + GitHub Actions でwRC+・FIP・WAR・wOBAをDB追加。SNSシェア・OGP対応。

**フェーズ3**：年俸・契約情報（Spotrac等）、PWA化、管理画面（apps/admin）。

---

## 12. 決定済み事項（旧・検討事項）

すべての検討事項について意思決定済み。

| 項目                             | 決定内容                                         | 備考                                                 |
| -------------------------------- | ------------------------------------------------ | ---------------------------------------------------- |
| 日本語名マスターデータ管理       | **DBで管理**（将来的に管理画面を作る）           | Turborepo の `apps/admin` で対応予定                 |
| セイバーメトリクス系スタッツ調達 | **pybaseball + GitHub Actions + DB**（Option A） | 下記参照                                             |
| 年俸データ                       | **フェーズ2以降に検討**（Spotrac等）             | MVP対象外                                            |
| モバイル対応                     | **レスポンシブのみ**（PWAなし）                  | PWAはフェーズ2以降の候補                             |
| SNSシェア機能・OGP               | **フェーズ2以降に追加**                          | 比較URLシェア + `generateMetadata` によるOGP動的生成 |

### セイバーメトリクス系スタッツ 調達アーキテクチャ

FanGraphsに公式APIは存在しない。PythonのOSSライブラリ `pybaseball` がFanGraphsをスクレイピングし、wRC+・FIP・WAR・wOBAなど300以上の指標をシーズン単位で一括取得できる。

```
pybaseball（Python）
  └─ batting_stats(2025)   → wRC+, wOBA, WAR, BABIP ...
  └─ pitching_stats(2025)  → FIP, xFIP, WAR ...
       ↓ GitHub Actions（年1回・開幕後に手動トリガー）
       ↓ DB（日本語名マスターと同一DB・テーブルを追加）
       ↓ Next.js API Route で配信
```

**注意事項**

- スクレイピングベースのため FanGraphs のサイト構造変更で壊れる可能性がある
- pybaseball は活発にメンテされているOSSで、過去の破壊的変更も迅速に修正されている実績あり
- 有料API（SportsData.io等）はwRC+・WARを含まないプランが多く、コストをかけても取得できない可能性があるため採用しない

### フェーズ計画

| フェーズ         | 内容                                         | データソース        |
| ---------------- | -------------------------------------------- | ------------------- |
| フェーズ1（MVP） | 標準スタッツ（打率・HR・OPS・ERA・WHIPなど） | MLB Stats API       |
| フェーズ2        | wRC+・FIP・WAR・wOBA追加、SNSシェア・OGP対応 | pybaseball + DB     |
| フェーズ3        | 年俸・契約情報、PWA化、管理画面              | Spotrac等・別途検討 |

---

## 13. DBスキーマ設計

### 13.1 基本方針

- DBが担うのは **MLB Stats APIで取得できないデータのみ**
- 標準スタッツ（打率・HR・ERA等）はMLB Stats APIからISRキャッシュで配信し、DBには持たない
- DB: **PostgreSQL**（Neon / Supabase）、ORM: **Drizzle ORM**
- スキーマファイルの配置: `packages/db/src/schema.ts`

### 13.2 テーブル一覧

| テーブル名              | 用途                                       |
| ----------------------- | ------------------------------------------ |
| `japanese_players`      | 日本人選手の日本語名・メタ情報（マスター） |
| `batting_sabermetrics`  | FanGraphs由来の打撃高度指標（年次）        |
| `pitching_sabermetrics` | FanGraphs由来の投手高度指標（年次）        |
| `import_logs`           | pybaseball バッチ実行履歴                  |

### 13.3 `japanese_players`

日本語名マスター。MLB Stats APIのplayerIdをPKとして管理。

| カラム名         | 型           | 制約         | 説明                                    |
| ---------------- | ------------ | ------------ | --------------------------------------- |
| `mlb_player_id`  | integer      | PK           | MLB Stats API の playerId（例: 660271） |
| `name_ja`        | varchar(50)  | NOT NULL     | 日本語氏名（例: 大谷翔平）              |
| `name_ja_kana`   | varchar(100) | nullable     | カナ表記（検索用）                      |
| `name_en`        | varchar(100) | NOT NULL     | 英語氏名（例: Shohei Ohtani）           |
| `is_highlighted` | boolean      | default true | チーム詳細・検索でハイライト表示するか  |
| `is_active`      | boolean      | default true | 現役フラグ（引退後も履歴として残す）    |
| `fg_player_id`   | varchar(20)  | nullable     | FanGraphs player ID（セイバー系JOIN用） |
| `notes`          | text         | nullable     | 管理メモ（二刀流フラグなど自由記述）    |
| `created_at`     | timestamptz  | NOT NULL     | 登録日時                                |
| `updated_at`     | timestamptz  | NOT NULL     | 更新日時                                |

### 13.4 `batting_sabermetrics`

FanGraphs由来の打撃高度指標。pybaseballバッチで年次インポート。

| カラム名            | 型           | 制約     | 説明                         |
| ------------------- | ------------ | -------- | ---------------------------- |
| `id`                | serial       | PK       | サロゲートキー               |
| `mlb_player_id`     | integer      | NOT NULL | MLB Stats API の playerId    |
| `fg_player_id`      | varchar(20)  | NOT NULL | FanGraphs player ID          |
| `season`            | smallint     | NOT NULL | シーズン年（例: 2025）       |
| `wrc_plus`          | numeric(6,1) | nullable | wRC+（リーグ平均100）        |
| `woba`              | numeric(5,3) | nullable | wOBA                         |
| `babip`             | numeric(5,3) | nullable | BABIP                        |
| `war`               | numeric(5,1) | nullable | fWAR（FanGraphs版）          |
| `bb_pct`            | numeric(5,3) | nullable | 四球率（BB%）                |
| `k_pct`             | numeric(5,3) | nullable | 三振率（K%）                 |
| `iso`               | numeric(5,3) | nullable | ISO（長打力）                |
| `plate_appearances` | integer      | nullable | 打席数（最小基準フィルタ用） |
| `imported_at`       | timestamptz  | NOT NULL | バッチ実行日時               |

**制約・インデックス**

- UNIQUE: `(mlb_player_id, season)` — 重複INSERT防止・upsertの冪等性保証
- INDEX: `season` — シーズン単位の絞り込み高速化

### 13.5 `pitching_sabermetrics`

FanGraphs由来の投手高度指標。打撃と同構造。

| カラム名          | 型           | 制約     | 説明                         |
| ----------------- | ------------ | -------- | ---------------------------- |
| `id`              | serial       | PK       | サロゲートキー               |
| `mlb_player_id`   | integer      | NOT NULL | MLB Stats API の playerId    |
| `fg_player_id`    | varchar(20)  | NOT NULL | FanGraphs player ID          |
| `season`          | smallint     | NOT NULL | シーズン年                   |
| `fip`             | numeric(5,2) | nullable | FIP（守備無関係防御率）      |
| `xfip`            | numeric(5,2) | nullable | xFIP（HR正規化FIP）          |
| `war`             | numeric(5,1) | nullable | fWAR（FanGraphs版）          |
| `k_per_9`         | numeric(5,2) | nullable | K/9（9回あたり奪三振）       |
| `bb_per_9`        | numeric(5,2) | nullable | BB/9（9回あたり与四球）      |
| `k_bb_pct`        | numeric(5,3) | nullable | K-BB%（制球力指標）          |
| `hr_per_9`        | numeric(5,2) | nullable | HR/9                         |
| `lob_pct`         | numeric(5,3) | nullable | LOB%（残塁率）               |
| `innings_pitched` | numeric(6,1) | nullable | 投球回（最小基準フィルタ用） |
| `imported_at`     | timestamptz  | NOT NULL | バッチ実行日時               |

**制約・インデックス**

- UNIQUE: `(mlb_player_id, season)` — 重複INSERT防止
- INDEX: `season` — 絞り込み高速化

### 13.6 `import_logs`

pybaseballバッチの実行履歴管理テーブル。

| カラム名        | 型          | 制約     | 説明                       |
| --------------- | ----------- | -------- | -------------------------- |
| `id`            | serial      | PK       | —                          |
| `season`        | smallint    | NOT NULL | 対象シーズン年             |
| `target`        | varchar(30) | NOT NULL | batting / pitching         |
| `status`        | varchar(20) | NOT NULL | success / failed / partial |
| `rows_inserted` | integer     | nullable | 挿入件数                   |
| `error_message` | text        | nullable | 失敗時のエラー内容         |
| `executed_at`   | timestamptz | NOT NULL | 実行日時                   |

### 13.7 IDマッピングの注意点

MLB Stats APIのplayerIdとFanGraphsのIDfgは**別物**。`japanese_players.fg_player_id` を橋渡しとして使い、日本人選手のMLB Stats APIデータとセイバー系データをJOINする。日本人選手以外はpybaseballの `playerid_lookup()` でMLBAM IDと相互変換できる。

### 13.8 バッチ実行設計

```
# .github/workflows/import-sabermetrics.yml
on:
  workflow_dispatch:          # 手動トリガー（season引数あり）
  schedule:
    - cron: "0 3 1 11 *"     # 毎年11月1日 03:00 UTC（シーズン終了後）
```

- バッチスクリプト: `scripts/import_sabermetrics.py`（Python + pybaseball + psycopg2）
- 書き込みは `INSERT ... ON CONFLICT DO UPDATE`（upsert）で冪等に実行
- 実行結果は `import_logs` テーブルに記録
- `DATABASE_URL` は GitHub Actions の Secrets で管理

### 13.9 Drizzleスキーマ配置

```
packages/
└── db/
    ├── package.json
    └── src/
        ├── schema.ts      # テーブル定義（全テーブル）
        ├── client.ts      # DB接続クライアント
        └── index.ts       # エクスポート
```

`apps/web` と `apps/admin`（将来）の両方から `@mlb-stats-jp/db` として参照できるようにTurborepoの共有パッケージとして配置する。
