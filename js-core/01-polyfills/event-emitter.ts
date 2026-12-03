/**
 * Polyfill: EventEmitter (Pub/Sub)
 * Handles: on(event, listener), off(event, listener), emit(event, ...args), once(event, listener).
 */

class EventEmitter {
  private events: Map<string, Function[]>;

  constructor() {
    this.events = new Map();
  }

  on(eventName: string, callback: Function) {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }
    this.events.get(eventName)!.push(callback);
    return this;
  }

  off(eventName: string, callback: Function) {
    if (!this.events.has(eventName)) return this;

    const listeners = this.events.get(eventName);
    if (!listeners) return this;

    const index = listeners.findIndex((cb) => {
      return (
        cb === callback ||
        (cb as Function & { original?: Function }).original === callback
      );
    });

    if (index !== -1) {
      listeners.splice(index, 1);
    }
    if (listeners.length === 0) {
      this.events.delete(eventName);
    }
    return this;
  }

  once(eventName: string, callback: Function) {
    const wrapper = (...args: any[]) => {
      this.off(eventName, wrapper);
      callback.apply(this, args);
    };
    wrapper.original = callback;
    return this.on(eventName, wrapper);
  }

  emit(eventName: string, ...args: any[]) {
    if (!this.events.has(eventName)) return false;

    const listeners = [...this.events.get(eventName)!];
    for (const listener of listeners) {
      listener.apply(this, args);
    }
    return true;
  }
}

// BFE.dev #16 Solution (subscribe, emit, release)
// class EventEmitter {
//   private subscriptions: Map<
//     string,
//     Set<{ callback: (...args: any[]) => void }>
//   >;

//   constructor() {
//     this.subscriptions = new Map();
//   }

//   subscribe(eventName: string, callback: (...args: any[]) => void) {
//     if (!this.subscriptions.get(eventName)) {
//       this.subscriptions.set(eventName, new Set());
//     }

//     const wrapper = { callback };
//     const eventSubs = this.subscriptions.get(eventName)!;
//     eventSubs.add(wrapper);

//     return {
//       release: () => {
//         eventSubs.delete(wrapper);
//         if (eventSubs.size === 0) {
//           this.subscriptions.delete(eventName);
//         }
//       },
//     };
//   }

//   emit(eventName: string, ...args: any[]) {
//     const eventSubs = this.subscriptions.get(eventName);
//     if (!eventSubs) return;

//     [...eventSubs].forEach(({ callback }) => {
//       callback(...args);
//     });
//   }
// }

export default EventEmitter;
