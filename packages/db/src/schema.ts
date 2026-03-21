import {
  pgTable,
  integer,
  text,
  boolean,
  real,
  serial,
  timestamp,
} from "drizzle-orm/pg-core";

// 日本人選手マッピング
export const japanesePlayers = pgTable("japanese_players", {
  mlbPlayerId: integer("mlb_player_id").primaryKey(),
  nameJa: text("name_ja").notNull(),
  nameEn: text("name_en").notNull(),
  nameKana: text("name_kana"),
  highlight: boolean("highlight").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

// 打撃セイバーメトリクス
export const battingSabermetrics = pgTable("batting_sabermetrics", {
  id: serial("id").primaryKey(),
  mlbPlayerId: integer("mlb_player_id").notNull(),
  season: integer("season").notNull(),
  wrcPlus: real("wrc_plus"),
  woba: real("woba"),
  war: real("war"),
  babip: real("babip"),
  iso: real("iso"),
  hardHitPct: real("hard_hit_pct"),
  barrelPct: real("barrel_pct"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// 投球セイバーメトリクス
export const pitchingSabermetrics = pgTable("pitching_sabermetrics", {
  id: serial("id").primaryKey(),
  mlbPlayerId: integer("mlb_player_id").notNull(),
  season: integer("season").notNull(),
  fip: real("fip"),
  xFip: real("x_fip"),
  war: real("war"),
  kPct: real("k_pct"),
  bbPct: real("bb_pct"),
  cswPct: real("csw_pct"),
  hardHitPct: real("hard_hit_pct"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// APIキャッシュ
export const apiCache = pgTable("api_cache", {
  key: text("key").primaryKey(),
  data: text("data").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// バッチ実行履歴
export const importLogs = pgTable("import_logs", {
  id: serial("id").primaryKey(),
  importType: text("import_type").notNull(),
  season: integer("season").notNull(),
  recordsCount: integer("records_count").notNull().default(0),
  status: text("status").notNull(),
  errorMessage: text("error_message"),
  startedAt: timestamp("started_at").notNull().defaultNow(),
  finishedAt: timestamp("finished_at"),
});
