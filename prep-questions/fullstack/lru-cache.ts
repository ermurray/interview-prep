// 5.5 LRU cache. Implement get/put in O(1) with a Map (or hash map + doubly linked list).
//  - new LRUCache(capacity); get(key) returns the value or -1 if missing; put(key, value) inserts/updates.
//  - Both get and put count as a "use". When over capacity, evict the least recently used key.
// example input:  const c = new LRUCache(2); c.put(1, 1); c.put(2, 2); c.get(1); c.put(3, 3); c.get(2);
// example output: get(1) -> 1, get(2) -> -1 (2 was evicted)

class LRUCache<K = unknown, V = unknown> {
  constructor(capacity: number) {
    // your solution here
  }

  get(key: K): V | -1 {
    // your solution here
    throw new Error('Not implemented');
  }

  put(key: K, value: V): void {
    // your solution here
    throw new Error('Not implemented');
  }
}

export { LRUCache };
