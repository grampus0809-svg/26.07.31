type CacheValue = string | number | boolean | null | Record<string, unknown> | Array<unknown>;

export type AppStorage = {
  getCache<T extends CacheValue>(key: string): Promise<T | null>;
  setCache(key: string, value: CacheValue, ttlSeconds: number): Promise<void>;
};

export function createMockStorage(): AppStorage {
  const cache = new Map<string, { value: CacheValue; expiresAt: number }>();

  return {
    async getCache<T extends CacheValue>(key: string) {
      const item = cache.get(key);
      if (!item || item.expiresAt < Date.now()) return null;
      return item.value as T;
    },
    async setCache(key, value, ttlSeconds) {
      cache.set(key, {
        value,
        expiresAt: Date.now() + ttlSeconds * 1000
      });
    }
  };
}

export const storage = createMockStorage();
