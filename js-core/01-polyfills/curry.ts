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
interface CurryWithPlaceholder {
  (fn: (...args: any[]) => any): (...args: any[]) => any;
  placeholder: symbol;
}

const curryWithPlaceholder: CurryWithPlaceholder = function (
  fn: (...args: any[]) => any,
) {
  return function curried(this: any, ...args: any[]): any {
    const isComplete =
      args.length >= fn.length &&
      args
        .slice(0, fn.length)
        .every((arg) => arg !== curryWithPlaceholder.placeholder);

    if (isComplete) {
      return fn.apply(this, args);
    }

    return function (this: any, ...nextArgs: any[]): any {
      const mergedArgs = mergeArgs(args, nextArgs);
      return curried.apply(this, mergedArgs);
    };
  };
};

function mergeArgs(args: any[], nextArgs: any[]): any[] {
  const result: any[] = [];
  let nextIdx = 0;

  for (let i = 0; i < args.length; i++) {
    if (
      args[i] === curryWithPlaceholder.placeholder &&
      nextIdx < nextArgs.length
    ) {
      result.push(nextArgs[nextIdx++]);
    } else {
      result.push(args[i]);
    }
  }

  while (nextIdx < nextArgs.length) {
    result.push(nextArgs[nextIdx++]);
  }

  return result;
}

curryWithPlaceholder.placeholder = Symbol();

export { curryWithPlaceholder, curry };
