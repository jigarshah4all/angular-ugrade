import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CacheService {

  private cache = new Map<string, any>();

  set(key: string, value: any): void {
    this.cache.set(key, value);
  }

  get<T>(key: string): T | null {
    return this.cache.has(key) ? this.cache.get(key) : null;
  }

  remove(key: string): void {
    this.cache.delete(key);
  }

  // ADD THIS (for compatibility with old code)
  removeAll(): void {
    this.cache.clear();
  }

  clear(): void {
    this.cache.clear();
  }
}