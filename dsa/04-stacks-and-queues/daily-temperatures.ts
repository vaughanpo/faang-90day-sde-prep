/**
 * 739. Daily Temperatures (LeetCode Medium)
 * Pattern: Monotonic Decreasing Stack
 * Time Complexity: O(n), Space Complexity: O(n)
 */

var dailyTemperatures = function (temperatures: number[]): number[] {
  const n = temperatures.length;
  const answer: number[] = new Array(n).fill(0);
  const stack: number[] = [];

  for (let i = 0; i < n; i++) {
    while (
      stack.length > 0 &&
      temperatures[i] > temperatures[stack[stack.length - 1]]
    ) {
      const prevIndex = stack.pop()!;
      answer[prevIndex] = i - prevIndex;
    }
    stack.push(i);
  }
  return answer;
};

export default dailyTemperatures;
