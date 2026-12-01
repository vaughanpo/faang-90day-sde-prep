/**
 * 143. Reorder List (LeetCode Medium)
 * Pattern: Fast/Slow Pointers + Reverse + Merge
 * Time Complexity: O(n), Space Complexity: O(1)
 */

interface ReorderListNode {
  val: number;
  next: ReorderListNode | null;
}

var reorderList = function (head: ReorderListNode | null): void {
  if (!head || !head.next) {
    return;
  }

  let slow = head;
  let fast = head;

  while (fast.next && fast.next.next) {
    slow = slow.next!;
    fast = fast.next.next;
  }

  let second = slow.next;
  slow.next = null;
  let prev = null;
  while (second) {
    let temp = second.next;
    second.next = prev;
    prev = second;
    second = temp;
  }

  let first = head;
  second = prev;
  while (second) {
    let temp1 = first.next;
    let temp2 = second.next;

    if (!temp1) {
      break;
    }

    first.next = second;
    second.next = temp1;

    first = temp1;
    second = temp2;
  }
};

export default reorderList;
