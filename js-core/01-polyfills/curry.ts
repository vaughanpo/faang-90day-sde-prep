/**
 * Polyfill: curry & curryWithPlaceholder
 * Handles: Currying functions based on fn.length and handling placeholder tokens (_).
 */

function curry(fn: (...args: any[]) => any) {
  return function curried(this: any, ...args: any[]) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }

    return function (this: any, ...nextArgs: any[]) {
      return curried.apply(this, [...args, ...nextArgs]);
    };
  };
}

export default curry;
