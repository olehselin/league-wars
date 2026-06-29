import type { StatsResponse, TmPlayerSearchResponse, TmClubProfile } from '../types';

const STATS_URL = 'https://26worldcup.github.io/data/stats.json';
const TM_BASE = 'https://transfermarkt-api.fly.dev';
const CACHE_PREFIX = 'lw_cache_';
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

function getCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const entry: CacheEntry<T> = JSON.parse(raw);
    if (Date.now() - entry.timestamp > CACHE_TTL) {
      localStorage.removeItem(CACHE_PREFIX + key);
      return null;
    }
    return entry.data;
  } catch {
    return null;
  }
}

function setCache<T>(key: string, data: T): void {
  try {
    const entry: CacheEntry<T> = { data, timestamp: Date.now() };
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry));
  } catch {
    // localStorage full — silently ignore
  }
}

async function fetchWithTimeout(url: string, timeoutMs: number = 10000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    return response;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchWithRetry<T>(
  url: string,
  retries: number = 2,
  timeoutMs: number = 10000
): Promise<T | null> {
  for (let i = 0; i <= retries; i++) {
    try {
      const response = await fetchWithTimeout(url, timeoutMs);
      if (!response.ok) {
        if (i === retries) return null;
        await delay(1000 * (i + 1));
        continue;
      }
      return (await response.json()) as T;
    } catch {
      if (i === retries) return null;
      await delay(1000 * (i + 1));
    }
  }
  return null;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchStats(): Promise<StatsResponse | null> {
  const cached = getCache<StatsResponse>('stats');
  if (cached) return cached;

  const data = await fetchWithRetry<StatsResponse>(STATS_URL);
  if (data) {
    setCache('stats', data);
  }
  return data;
}

export async function searchPlayer(name: string): Promise<TmPlayerSearchResponse | null> {
  const cacheKey = `player_${name.toLowerCase().replace(/\s+/g, '_')}`;
  const cached = getCache<TmPlayerSearchResponse>(cacheKey);
  if (cached) return cached;

  const encodedName = encodeURIComponent(name);
  const data = await fetchWithRetry<TmPlayerSearchResponse>(
    `${TM_BASE}/players/search/${encodedName}`,
    1,
    12000
  );

  if (data) {
    setCache(cacheKey, data);
  }
  return data;
}

export async function getClubProfile(clubId: string): Promise<TmClubProfile | null> {
  const cacheKey = `club_${clubId}`;
  const cached = getCache<TmClubProfile>(cacheKey);
  if (cached) return cached;

  const data = await fetchWithRetry<TmClubProfile>(
    `${TM_BASE}/clubs/${clubId}/profile`,
    1,
    12000
  );

  if (data) {
    setCache(cacheKey, data);
  }
  return data;
}

export { delay };
