import { db, apiCache, eq, gt } from "@mlb-stats/db";

export const MLB_API_BASE_URL = "https://statsapi.mlb.com/api/v1";

export async function fetchJson<T>(path: string, revalidate = 3600): Promise<T> {
  // 1. DBキャッシュをチェック
  try {
    const cached = await db
      .select()
      .from(apiCache)
      .where(eq(apiCache.key, path))
      .limit(1);

    if (cached.length > 0 && cached[0].expiresAt > new Date()) {
      return JSON.parse(cached[0].data) as T;
    }
  } catch {
    // DB接続エラー時はフォールバック（キャッシュなしで続行）
  }

  // 2. MLB APIを呼び出し
  const res = await fetch(`${MLB_API_BASE_URL}${path}`, {
    next: { revalidate },
  } as RequestInit);
  if (!res.ok) {
    throw new Error(`MLB API error: ${res.status} ${res.statusText}`);
  }
  const data = (await res.json()) as T;

  // 3. レスポンスをDBにupsert
  try {
    const expiresAt = new Date(Date.now() + revalidate * 1000);
    await db
      .insert(apiCache)
      .values({
        key: path,
        data: JSON.stringify(data),
        expiresAt,
      })
      .onConflictDoUpdate({
        target: apiCache.key,
        set: {
          data: JSON.stringify(data),
          expiresAt,
          createdAt: new Date(),
        },
      });
  } catch {
    // DB書き込みエラー時もフォールバック
  }

  return data;
}
