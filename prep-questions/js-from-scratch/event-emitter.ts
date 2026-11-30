// 2.8 EventEmitter. Implement on, off, once, emit. Removing a listener during emit must not skip others.
//  A listener added during emit is not called until the next emit.
// example input:
//   const e = new EventEmitter();
//   e.on('greet', name => console.log('hi', name));
//   e.once('greet', name => console.log('first time', name));
//   e.emit('greet', 'ada'); e.emit('greet', 'bob');
// example output: 'hi ada', 'first time ada', 'hi bob'

type Listener = (...args: any[]) => void;

class EventEmitter {
  on(name: string, fn: Listener): void {
    // your solution here
    throw new Error('Not implemented');
  }

  off(name: string, fn: Listener): void {
    // your solution here
    throw new Error('Not implemented');
  }

  once(name: string, fn: Listener): void {
    // your solution here
    throw new Error('Not implemented');
  }

  emit(name: string, ...args: unknown[]): void {
    // your solution here
    throw new Error('Not implemented');
  }
}

export { EventEmitter };
