/**
 * 142. Linked List Cycle II (LeetCode Medium)
 * Pattern: Floyd Cycle Detection (Finding Cycle Entry)
 * Time Complexity: O(n), Space Complexity: O(1)
 */

interface ListNode {
  val: number;
  next: ListNode | null;
}

var detectCycle = function (head: ListNode | null): ListNode | null {
  if (!head || !head.next) return null;
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next!;
    fast = fast.next!.next!;

    if (slow === fast) {
      let entry = head;
      while (entry !== slow) {
        entry = entry.next!;
        slow = slow.next!;
      }
      return entry;
    }
  }
  return null;
};

export default detectCycle;
