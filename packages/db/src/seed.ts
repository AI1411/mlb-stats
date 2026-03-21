import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { japanesePlayers } from "./schema";

const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString);
const db = drizzle(client);

const japanesePlayersData = [
  { mlbPlayerId: 660271, nameJa: "大谷翔平", nameEn: "Shohei Ohtani", nameKana: "オオタニショウヘイ", highlight: true },
  { mlbPlayerId: 673540, nameJa: "山本由伸", nameEn: "Yoshinobu Yamamoto", nameKana: "ヤマモトヨシノブ", highlight: true },
  { mlbPlayerId: 681911, nameJa: "今永昇太", nameEn: "Shota Imanaga", nameKana: "イマナガショウタ", highlight: true },
  { mlbPlayerId: 622491, nameJa: "菊池雄星", nameEn: "Yusei Kikuchi", nameKana: "キクチユウセイ", highlight: true },
  { mlbPlayerId: 547943, nameJa: "前田健太", nameEn: "Kenta Maeda", nameKana: "マエダケンタ", highlight: true },
  { mlbPlayerId: 624413, nameJa: "鈴木誠也", nameEn: "Seiya Suzuki", nameKana: "スズキセイヤ", highlight: true },
  { mlbPlayerId: 660261, nameJa: "吉田正尚", nameEn: "Masataka Yoshida", nameKana: "ヨシダマサタカ", highlight: true },
  { mlbPlayerId: 807799, nameJa: "松井裕樹", nameEn: "Yuki Matsui", nameKana: "マツイユウキ", highlight: true },
  { mlbPlayerId: 673548, nameJa: "藤浪晋太郎", nameEn: "Shintaro Fujinami", nameKana: "フジナミシンタロウ", highlight: true },
  { mlbPlayerId: 493157, nameJa: "ダルビッシュ有", nameEn: "Yu Darvish", nameKana: "ダルビッシュユウ", highlight: true },
];

async function seed() {
  console.log("Seeding japanese_players...");

  for (const player of japanesePlayersData) {
    await db
      .insert(japanesePlayers)
      .values(player)
      .onConflictDoUpdate({
        target: japanesePlayers.mlbPlayerId,
        set: {
          nameJa: player.nameJa,
          nameEn: player.nameEn,
          nameKana: player.nameKana,
          highlight: player.highlight,
        },
      });
  }

  console.log(`Seeded ${japanesePlayersData.length} japanese players.`);
  await client.end();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
