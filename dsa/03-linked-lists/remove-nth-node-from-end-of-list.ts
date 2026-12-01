/**
 * 19. Remove Nth Node From End of List (LeetCode Medium)
 * Pattern: Two Pointers (Fixed Gap / Fast & Slow)
 * Time Complexity: O(n), Space Complexity: O(1)
 */

class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val: number = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

var removeNthFromEnd = function (
  head: ListNode | null,
  n: number,
): ListNode | null {
  let dummy: ListNode = new ListNode(0, head);
  let fast: ListNode | null = dummy;
  let slow: ListNode = dummy;

  for (let i = 0; i <= n; i++) {
    if (fast) {
      fast = fast.next;
    }
  }

  while (fast != null) {
    fast = fast.next;
    if (slow.next) {
      slow = slow.next;
    }
  }

  if (slow.next) {
    slow.next = slow.next.next;
  }

  return dummy.next;
};

export default removeNthFromEnd;
