/**
 * 141. Linked List Cycle (LeetCode Easy)
 * Pattern: Floyd Cycle Detection (Fast & Slow Pointers)
 * Time Complexity: O(n), Space Complexity: O(1)
 */

interface CycleNode {
  next: CycleNode | null;
}

var hasCycle = function (head: CycleNode | null): boolean {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null && slow !== null) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }
  return false;
};

export default hasCycle;
