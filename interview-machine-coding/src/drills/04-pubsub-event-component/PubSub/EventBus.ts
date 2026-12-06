type Listener = (payload?: unknown) => void;

// 1. Custom EventEmitter Singleton
class EventEmitter {
  private events = new Map<string, Set<Listener>>();

  on(event: string, fn: Listener): () => void {
    if (!this.events.has(event)) this.events.set(event, new Set());
    this.events.get(event)!.add(fn);
    return () => this.off(event, fn);
  }

  off(event: string, fn: Listener): void {
    this.events.get(event)?.delete(fn);
  }

  once(event: string, fn: Listener): () => void {
    const wrapper: Listener = (payload) => {
      this.off(event, wrapper);
      fn(payload);
    };
    return this.on(event, wrapper);
  }

  emit(event: string, payload?: unknown): void {
    const listeners = this.events.get(event);
    if (!listeners) return;
    for (const fn of [...listeners]) fn(payload);
  }
}

export const bus = new EventEmitter();
