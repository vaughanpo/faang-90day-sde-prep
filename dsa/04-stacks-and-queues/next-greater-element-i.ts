/**
 * 496. Next Greater Element I (LeetCode Easy)
 * Pattern: Monotonic Stack + Hash Map
 * Time Complexity: O(n + m), Space Complexity: O(n)
 */

var nextGreaterElement = function (nums1: number[], nums2: number[]): number[] {
  const nextGreatMap = new Map<number, number>();
  const stack: number[] = [];

  for (const num of nums2) {
    while (stack.length > 0 && stack[stack.length - 1] < num) {
      const previous = stack.pop();
      if (previous !== undefined) {
        nextGreatMap.set(previous, num);
      }
    }
    stack.push(num);
  }
  return nums1.map((num) => nextGreatMap.get(num) ?? -1);
};

export default nextGreaterElement;
