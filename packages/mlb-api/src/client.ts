export const MLB_API_BASE_URL = "https://statsapi.mlb.com/api/v1";

export async function fetchJson<T>(path: string, revalidate = 3600): Promise<T> {
  const res = await fetch(`${MLB_API_BASE_URL}${path}`, {
    next: { revalidate },
  } as RequestInit);
  if (!res.ok) {
    throw new Error(`MLB API error: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}
