import { clearInterval } from "node:timers";

export type CacheEntry<T> = {
    createdAt: number;
    val: T;
};
export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;
  constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
  }
  add<T>(name: string, val: T): void {
    this.#cache.set(name, {createdAt: Date.now(), val: val});
  }
  get<T>(name: string): T | undefined {
    const item = this.#cache.get(name);
    return item ? item.val : undefined;
  }
  #reap(): void {
    const now = Date.now();
    for (let [key, item] of this.#cache.entries()) {
        if (item.createdAt as number <= now - this.#interval) {
            this.#cache.delete(key);
        }
    }
  }
  #startReapLoop(): void {
    this.#reapIntervalId = setInterval(() => {this.#reap();}, this.#interval);
  }
  stopReapLoop(): void {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}