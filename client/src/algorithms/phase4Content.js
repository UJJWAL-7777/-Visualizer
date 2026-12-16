export const PHASE4_CONTENT = {
  'singly-linked-list': {
    definition: 'A linear chain of nodes where each node holds a value and a pointer to the next node.',
    useCases: ['Dynamic memory allocation', 'Implementing stacks and queues', 'Adjacency lists in graphs'],
    prerequisites: ['Pointers / References'],
    advantages: ['O(1) head insertion/deletion', 'Dynamic size without contiguous reallocation'],
    disadvantages: ['O(n) random access', 'Extra pointer memory per node'],
    commonMistakes: ['Losing reference to head during insertion', 'Dereferencing null next pointers'],
    related: ['doubly-linked-list', 'linked-list-reversal'],
    code: {
      pseudocode: `node = new Node(val)
traverse curr to position - 1
node.next = curr.next
curr.next = node`,
      cpp: `void insertAt(Node* head, int pos, int val) {
  Node* curr = head;
  for (int i = 0; i < pos - 1 && curr; i++) curr = curr->next;
  Node* node = new Node(val);
  node->next = curr->next;
  curr->next = node;
}`,
      java: `void insertAt(Node head, int pos, int val) {
  Node curr = head;
  for (int i = 0; i < pos - 1 && curr != null; i++) curr = curr.next;
  Node node = new Node(val);
  node.next = curr.next;
  curr.next = node;
}`,
      python: `def insert_at(head, pos, val):
  curr = head
  for _ in range(pos - 1):
    if curr: curr = curr.next
  node = Node(val)
  node.next = curr.next
  curr.next = node`,
      javascript: `function insertAt(head, pos, val) {
  let curr = head;
  for (let i = 0; i < pos - 1 && curr; i++) curr = curr.next;
  const node = { val, next: curr.next };
  curr.next = node;
}`,
    },
  },
  'doubly-linked-list': {
    definition: 'A linked list where each node maintains both next and prev pointers for bidirectional traversal.',
    useCases: ['LRU Cache implementation', 'Browser forward/back history', 'Undo/Redo stacks'],
    prerequisites: ['Singly Linked List'],
    advantages: ['O(1) deletion given node reference', 'Bidirectional traversal'],
    disadvantages: ['Extra prev pointer overhead per node'],
    commonMistakes: ['Forgetting to update both prev and next pointers'],
    related: ['singly-linked-list', 'deque'],
    code: {
      pseudocode: `node.next = head
if head != null: head.prev = node
head = node`,
      cpp: `void pushFront(DNode*& head, int val) {
  DNode* node = new DNode(val);
  node->next = head;
  if (head) head->prev = node;
  head = node;
}`,
      java: `DNode pushFront(DNode head, int val) {
  DNode node = new DNode(val);
  node.next = head;
  if (head != null) head.prev = node;
  return node;
}`,
      python: `def push_front(head, val):
  node = DNode(val)
  node.next = head
  if head: head.prev = node
  return node`,
      javascript: `function pushFront(head, val) {
  const node = { val, prev: null, next: head };
  if (head) head.prev = node;
  return node;
}`,
    },
  },
  'circular-linked-list': {
    definition: 'A linked list in which the tail node points back to the head node, forming a closed ring.',
    useCases: ['Round-robin CPU scheduling', 'Multiplayer turn rotation', 'Circular buffers'],
    prerequisites: ['Singly Linked List'],
    advantages: ['Can traverse entire list starting from any node'],
    disadvantages: ['Infinite loop risk if termination condition != head is missed'],
    commonMistakes: ['Checking curr != null instead of curr != head'],
    related: ['circular-queue', 'cycle-detection'],
    code: {
      pseudocode: `curr = head
do:
  visit(curr)
  curr = curr.next
while curr != head`,
      cpp: `void traverse(Node* head) {
  if (!head) return;
  Node* curr = head;
  do { curr = curr->next; } while (curr != head);
}`,
      java: `void traverse(Node head) {
  if (head == null) return;
  Node curr = head;
  do { curr = curr.next; } while (curr != head);
}`,
      python: `def traverse(head):
  if not head: return
  curr = head
  while True:
    curr = curr.next
    if curr == head: break`,
      javascript: `function traverse(head) {
  if (!head) return;
  let curr = head;
  do { curr = curr.next; } while (curr !== head);
}`,
    },
  },
  'linked-list-reversal': {
    definition: 'Reverses a singly linked list in-place by flipping each node’s next pointer using prev, curr, and next.',
    useCases: ['Palindrome linked list check', 'Reversing k-groups'],
    prerequisites: ['Singly Linked List'],
    advantages: ['O(n) time and O(1) extra space'],
    disadvantages: ['Mutates original list structure'],
    commonMistakes: ['Not saving curr.next before overwriting curr.next = prev'],
    related: ['singly-linked-list', 'middle-node'],
    code: {
      pseudocode: `prev = null, curr = head
while curr != null:
  nextTemp = curr.next
  curr.next = prev
  prev = curr; curr = nextTemp
return prev`,
      cpp: `Node* reverseList(Node* head) {
  Node *prev = nullptr, *curr = head;
  while (curr) {
    Node* nxt = curr->next;
    curr->next = prev;
    prev = curr;
    curr = nxt;
  }
  return prev;
}`,
      java: `Node reverseList(Node head) {
  Node prev = null, curr = head;
  while (curr != null) {
    Node nxt = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nxt;
  }
  return prev;
}`,
      python: `def reverse_list(head):
  prev, curr = None, head
  while curr:
    nxt = curr.next
    curr.next = prev
    prev, curr = curr, nxt
  return prev`,
      javascript: `function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const nxt = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nxt;
  }
  return prev;
}`,
    },
  },
  'cycle-detection': {
    definition: "Floyd's Tortoise and Hare algorithm uses slow (+1) and fast (+2) pointers to detect a cycle in O(1) space.",
    useCases: ['Detecting memory/reference cycles', 'Linked list loop verification'],
    prerequisites: ['Singly Linked List', 'Two Pointers'],
    advantages: ['O(n) time and O(1) space (no visited hash set)'],
    disadvantages: ['Finds meeting point; requires extra pass for cycle entry'],
    commonMistakes: ['Not checking fast != null && fast.next != null'],
    related: ['middle-node', 'circular-linked-list'],
    code: {
      pseudocode: `slow = head, fast = head
while fast != null and fast.next != null:
  slow = slow.next
  fast = fast.next.next
  if slow == fast: return true
return false`,
      cpp: `bool hasCycle(Node* head) {
  Node *slow = head, *fast = head;
  while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) return true;
  }
  return false;
}`,
      java: `boolean hasCycle(Node head) {
  Node slow = head, fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
  }
  return false;
}`,
      python: `def has_cycle(head):
  slow = fast = head
  while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    if slow == fast: return True
  return False`,
      javascript: `function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
    },
  },
  'middle-node': {
    definition: 'Finds the middle node of a linked list in one pass using slow (+1) and fast (+2) pointers.',
    useCases: ['Merge Sort on linked lists', 'Palindrome linked list'],
    prerequisites: ['Singly Linked List', 'Two Pointers'],
    advantages: ['Single pass O(n) time and O(1) space'],
    disadvantages: ['None'],
    commonMistakes: ['Off-by-one between first and second middle on even-length lists'],
    related: ['cycle-detection', 'merge-two-sorted-lists'],
    code: {
      pseudocode: `slow = head, fast = head
while fast != null and fast.next != null:
  slow = slow.next
  fast = fast.next.next
return slow`,
      cpp: `Node* middleNode(Node* head) {
  Node *slow = head, *fast = head;
  while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
  }
  return slow;
}`,
      java: `Node middleNode(Node head) {
  Node slow = head, fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}`,
      python: `def middle_node(head):
  slow = fast = head
  while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
  return slow`,
      javascript: `function middleNode(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}`,
    },
  },
  'merge-two-sorted-lists': {
    definition: 'Combines two sorted linked lists into one sorted list by comparing head nodes iteratively.',
    useCases: ['Merge Sort on linked lists', 'Merging sorted streams'],
    prerequisites: ['Singly Linked List'],
    advantages: ['O(n + m) time and O(1) auxiliary space'],
    disadvantages: ['Requires both input lists to be sorted'],
    commonMistakes: ['Forgetting to attach remaining tail of non-empty list'],
    related: ['merge-sort', 'middle-node'],
    code: {
      pseudocode: `dummy = Node(0), tail = dummy
while l1 and l2:
  if l1.val <= l2.val: tail.next = l1; l1 = l1.next
  else: tail.next = l2; l2 = l2.next
  tail = tail.next
tail.next = l1 or l2`,
      cpp: `Node* mergeTwoLists(Node* l1, Node* l2) {
  Node dummy(0), *tail = &dummy;
  while (l1 && l2) {
    if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }
    else { tail->next = l2; l2 = l2->next; }
    tail = tail->next;
  }
  tail->next = l1 ? l1 : l2;
  return dummy.next;
}`,
      java: `Node mergeTwoLists(Node l1, Node l2) {
  Node dummy = new Node(0), tail = dummy;
  while (l1 != null && l2 != null) {
    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }
    else { tail.next = l2; l2 = l2.next; }
    tail = tail.next;
  }
  tail.next = (l1 != null) ? l1 : l2;
  return dummy.next;
}`,
      python: `def merge_two_lists(l1, l2):
  dummy = tail = Node(0)
  while l1 and l2:
    if l1.val <= l2.val: tail.next, l1 = l1, l1.next
    else: tail.next, l2 = l2, l2.next
    tail = tail.next
  tail.next = l1 or l2
  return dummy.next`,
      javascript: `function mergeTwoLists(l1, l2) {
  const dummy = { val: 0, next: null };
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }
    else { tail.next = l2; l2 = l2.next; }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}`,
    },
  },
  stack: {
    definition: 'A Last-In, First-Out (LIFO) linear data structure supporting O(1) push, pop, and peek at the top.',
    useCases: ['Function call stack', 'Parenthesis matching', 'Expression evaluation'],
    prerequisites: ['Arrays or Linked Lists'],
    advantages: ['O(1) push/pop/peek'],
    disadvantages: ['No random access to middle elements'],
    commonMistakes: ['Popping from an empty stack (underflow)'],
    related: ['monotonic-stack', 'queue'],
    code: {
      pseudocode: `push(x): arr.append(x)
pop(): return arr.removeLast()`,
      cpp: `stack<int> st;
st.push(10);
int top = st.top();
st.pop();`,
      java: `Deque<Integer> st = new ArrayDeque<>();
st.push(10);
int top = st.pop();`,
      python: `st = []
st.append(10)
top = st.pop()`,
      javascript: `const st = [];
st.push(10);
const top = st.pop();`,
    },
  },
  queue: {
    definition: 'A First-In, First-Out (FIFO) linear data structure where elements enter at rear and leave from front.',
    useCases: ['BFS graph traversal', 'Task scheduling', 'Print spoolers'],
    prerequisites: ['Arrays or Linked Lists'],
    advantages: ['O(1) enqueue and dequeue with linked list or circular buffer'],
    disadvantages: ['Array shift() is O(n) without circular indexing'],
    commonMistakes: ['Dequeueing from an empty queue'],
    related: ['circular-queue', 'deque', 'bfs'],
    code: {
      pseudocode: `enqueue(x): add to rear
dequeue(): remove from front`,
      cpp: `queue<int> q;
q.push(10);
int front = q.front();
q.pop();`,
      java: `Queue<Integer> q = new ArrayDeque<>();
q.offer(10);
int front = q.poll();`,
      python: `from collections import deque
q = deque()
q.append(10)
front = q.popleft()`,
      javascript: `const q = [];
q.push(10);
const front = q.shift();`,
    },
  },
  'circular-queue': {
    definition: 'A fixed-size ring buffer queue that wraps front and rear indices modulo capacity.',
    useCases: ['Audio/video streaming buffers', 'OS process scheduling'],
    prerequisites: ['Queue', 'Modulo Arithmetic'],
    advantages: ['O(1) enqueue/dequeue with zero wasted array space'],
    disadvantages: ['Fixed maximum capacity'],
    commonMistakes: ['Confusing full vs empty conditions when front == rear'],
    related: ['queue', 'deque'],
    code: {
      pseudocode: `rear = (rear + 1) % cap
ring[rear] = val
front = (front + 1) % cap`,
      cpp: `rear = (rear + 1) % cap;
ring[rear] = val;
front = (front + 1) % cap;`,
      java: `rear = (rear + 1) % cap;
ring[rear] = val;
front = (front + 1) % cap;`,
      python: `rear = (rear + 1) % cap
ring[rear] = val
front = (front + 1) % cap`,
      javascript: `rear = (rear + 1) % cap;
ring[rear] = val;
front = (front + 1) % cap;`,
    },
  },
  deque: {
    definition: 'Double-Ended Queue supporting O(1) insertion and deletion at both front and rear.',
    useCases: ['Sliding Window Maximum', 'Work-stealing schedulers', 'Palindrome checks'],
    prerequisites: ['Queue', 'Doubly Linked List'],
    advantages: ['Combines Stack and Queue capabilities in O(1)'],
    disadvantages: ['Slightly more complex pointer/index management'],
    commonMistakes: ['Not checking empty before popFront/popBack'],
    related: ['monotonic-queue', 'queue'],
    code: {
      pseudocode: `pushFront(x), pushBack(x)
popFront(), popBack()`,
      cpp: `deque<int> dq;
dq.push_front(10);
dq.pop_back();`,
      java: `Deque<Integer> dq = new ArrayDeque<>();
dq.addFirst(10);
dq.removeLast();`,
      python: `from collections import deque
dq = deque()
dq.appendleft(10)
dq.pop()`,
      javascript: `const dq = [];
dq.unshift(10);
dq.pop();`,
    },
  },
  'monotonic-stack': {
    definition: 'A stack that maintains elements in strictly increasing or decreasing order by popping violating items.',
    useCases: ['Next Greater Element', 'Daily Temperatures', 'Largest Rectangle in Histogram'],
    prerequisites: ['Stack'],
    advantages: ['Solves Next Greater/Smaller problems in O(n)'],
    disadvantages: ['Only retains relevant monotonic candidates'],
    commonMistakes: ['Storing values instead of indices when distances are needed'],
    related: ['stack', 'monotonic-queue'],
    code: {
      pseudocode: `for x in arr:
  while stack not empty and stack.top() < x:
    popped = stack.pop()
    nextGreater[popped] = x
  stack.push(x)`,
      cpp: `stack<int> st;
for (int x : arr) {
  while (!st.empty() && st.top() < x) st.pop();
  st.push(x);
}`,
      java: `Deque<Integer> st = new ArrayDeque<>();
for (int x : arr) {
  while (!st.isEmpty() && st.peek() < x) st.pop();
  st.push(x);
}`,
      python: `st = []
for x in arr:
  while st and st[-1] < x: st.pop()
  st.append(x)`,
      javascript: `const st = [];
for (const x of arr) {
  while (st.length && st[st.length - 1] < x) st.pop();
  st.push(x);
}`,
    },
  },
  'monotonic-queue': {
    definition: 'A deque maintaining elements in monotonic order to query sliding window min/max in O(1) amortized time.',
    useCases: ['Sliding Window Maximum', 'Bounded DP optimization'],
    prerequisites: ['Deque', 'Sliding Window'],
    advantages: ['O(n) total time across all windows'],
    disadvantages: ['Requires storing indices to evict expired window elements'],
    commonMistakes: ['Forgetting to pop expired indices from front'],
    related: ['sliding-window', 'monotonic-stack'],
    code: {
      pseudocode: `for i from 0 to n - 1:
  if dq.front() <= i - k: dq.popFront()
  while dq not empty and arr[dq.back()] <= arr[i]: dq.popBack()
  dq.pushBack(i)`,
      cpp: `deque<int> dq;
for (int i = 0; i < n; i++) {
  if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
  while (!dq.empty() && arr[dq.back()] <= arr[i]) dq.pop_back();
  dq.push_back(i);
}`,
      java: `Deque<Integer> dq = new ArrayDeque<>();
for (int i = 0; i < n; i++) {
  if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
  while (!dq.isEmpty() && arr[dq.peekLast()] <= arr[i]) dq.pollLast();
  dq.offerLast(i);
}`,
      python: `dq = deque()
for i, x in enumerate(arr):
  if dq and dq[0] <= i - k: dq.popleft()
  while dq and arr[dq[-1]] <= x: dq.pop()
  dq.append(i)`,
      javascript: `const dq = [];
for (let i = 0; i < arr.length; i++) {
  if (dq.length && dq[0] <= i - k) dq.shift();
  while (dq.length && arr[dq[dq.length - 1]] <= arr[i]) dq.pop();
  dq.push(i);
}`,
    },
  },
  'priority-queue': {
    definition: 'An abstract queue backed by a binary heap where the highest-priority (min or max) element is always extracted first.',
    useCases: ["Dijkstra's algorithm", 'Task scheduling', 'Top-K elements'],
    prerequisites: ['Binary Heap'],
    advantages: ['O(log n) insert/extract, O(1) peek'],
    disadvantages: ['O(n) search for arbitrary elements'],
    commonMistakes: ['Using 1-based vs 0-based child index formulas incorrectly'],
    related: ['heap', 'dijkstra'],
    code: {
      pseudocode: `push(x): append and siftUp
popMin(): swap root with last, pop, siftDown`,
      cpp: `priority_queue<int, vector<int>, greater<int>> pq;
pq.push(10);
int mn = pq.top();
pq.pop();`,
      java: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.offer(10);
int mn = pq.poll();`,
      python: `import heapq
pq = []
heapq.heappush(pq, 10)
mn = heapq.heappop(pq)`,
      javascript: `// Min-heap push & pop in O(log n)`,
    },
  },
  'binary-tree': {
    definition: 'A hierarchical tree where each node has at most two children (left and right).',
    useCases: ['Expression trees', 'Hierarchical data', 'Tree traversals (Inorder, Preorder, Postorder)'],
    prerequisites: ['Recursion'],
    advantages: ['Natural recursive structure'],
    disadvantages: ['Can become skewed (O(n) height) without balancing'],
    commonMistakes: ['Missing base case if (node == null) return'],
    related: ['binary-search-tree', 'heap'],
    code: {
      pseudocode: `function inorder(node):
  if node == null: return
  inorder(node.left)
  visit(node)
  inorder(node.right)`,
      cpp: `void inorder(TreeNode* root) {
  if (!root) return;
  inorder(root->left);
  visit(root->val);
  inorder(root->right);
}`,
      java: `void inorder(TreeNode root) {
  if (root == null) return;
  inorder(root.left);
  visit(root.val);
  inorder(root.right);
}`,
      python: `def inorder(root):
  if not root: return
  inorder(root.left)
  visit(root.val)
  inorder(root.right)`,
      javascript: `function inorder(root) {
  if (!root) return;
  inorder(root.left);
  visit(root.val);
  inorder(root.right);
}`,
    },
  },
  'binary-search-tree': {
    definition: 'A binary tree maintaining the invariant: all left descendants < node < all right descendants.',
    useCases: ['Dynamic sorted sets/maps', 'Range queries', 'Inorder sorted iteration'],
    prerequisites: ['Binary Tree', 'Binary Search'],
    advantages: ['O(log n) average search, insert, and delete'],
    disadvantages: ['Degrades to O(n) on sorted insertions without balancing'],
    commonMistakes: ['Handling two-child deletion without finding inorder successor'],
    related: ['avl-tree', 'red-black-tree'],
    code: {
      pseudocode: `function search(node, target):
  if node == null or node.val == target: return node
  if target < node.val: return search(node.left, target)
  return search(node.right, target)`,
      cpp: `TreeNode* searchBST(TreeNode* root, int val) {
  if (!root || root->val == val) return root;
  return val < root->val ? searchBST(root->left, val) : searchBST(root->right, val);
}`,
      java: `TreeNode searchBST(TreeNode root, int val) {
  if (root == null || root.val == val) return root;
  return val < root.val ? searchBST(root.left, val) : searchBST(root.right, val);
}`,
      python: `def search_bst(root, val):
  if not root or root.val == val: return root
  return search_bst(root.left, val) if val < root.val else search_bst(root.right, val)`,
      javascript: `function searchBST(root, val) {
  if (!root || root.val === val) return root;
  return val < root.val ? searchBST(root.left, val) : searchBST(root.right, val);
}`,
    },
  },
  'avl-tree': {
    definition: 'A strictly height-balanced BST where every node maintains |height(left) - height(right)| ≤ 1 via rotations.',
    useCases: ['Read-heavy in-memory indexes', 'Databases requiring guaranteed O(log n) lookup'],
    prerequisites: ['Binary Search Tree'],
    advantages: ['Strict O(log n) worst-case height'],
    disadvantages: ['More rotations on insert/delete than Red-Black trees'],
    commonMistakes: ['Forgetting to update heights before computing balance factor'],
    related: ['binary-search-tree', 'red-black-tree'],
    code: {
      pseudocode: `insert in BST, update height
balance = height(left) - height(right)
if balance > 1 or < -1: perform LL/RR/LR/RL rotation`,
      cpp: `Node* insertAVL(Node* node, int key) {
  // BST insert + updateHeight + LL/RR/LR/RL rotation
}`,
      java: `Node insertAVL(Node node, int key) {
  // BST insert + updateHeight + LL/RR/LR/RL rotation
}`,
      python: `def insert_avl(node, key):
  # BST insert + update_height + LL/RR/LR/RL rotation
  pass`,
      javascript: `function insertAVL(node, key) {
  // BST insert + updateHeight + LL/RR/LR/RL rotation
}`,
    },
  },
  'red-black-tree': {
    definition: 'A self-balancing BST coloring nodes Red or Black to guarantee no path is more than twice as long as another.',
    useCases: ['C++ std::map / std::set', 'Java TreeMap', 'Linux CFS scheduler'],
    prerequisites: ['Binary Search Tree', 'AVL Tree'],
    advantages: ['At most 2 rotations per insert, fast O(log n) updates'],
    disadvantages: ['Slightly taller than AVL trees on average'],
    commonMistakes: ['Violating "no two consecutive Red nodes" invariant'],
    related: ['avl-tree', 'binary-search-tree'],
    code: {
      pseudocode: `insert new node as RED
fix double-red violations via recoloring or rotations
ensure root is BLACK`,
      cpp: `// Red-Black Tree insert + fixup`,
      java: `// Red-Black Tree insert + fixup`,
      python: `# Red-Black Tree insert + fixup`,
      javascript: `// Red-Black Tree insert + fixup`,
    },
  },
  heap: {
    definition: 'A complete binary tree satisfying the heap property (parent ≥ children for max-heap, or ≤ for min-heap).',
    useCases: ['Priority Queues', 'Heap Sort', 'Median maintenance'],
    prerequisites: ['Binary Tree', 'Arrays'],
    advantages: ['Compact array storage with O(1) root peek and O(log n) updates'],
    disadvantages: ['O(n) arbitrary search'],
    commonMistakes: ['Using 0-based parent = (i - 1) / 2 incorrectly'],
    related: ['priority-queue', 'heap-sort'],
    code: {
      pseudocode: `heap.push(val)
while idx > 0 and heap[parent] < heap[idx]:
  swap(heap[parent], heap[idx])`,
      cpp: `void pushHeap(vector<int>& h, int val) {
  h.push_back(val);
  int i = h.size() - 1;
  while (i > 0 && h[(i - 1) / 2] < h[i]) {
    swap(h[(i - 1) / 2], h[i]);
    i = (i - 1) / 2;
  }
}`,
      java: `// Max-heap siftUp in O(log n)`,
      python: `# Max-heap sift_up in O(log n)`,
      javascript: `// Max-heap siftUp in O(log n)`,
    },
  },
  trie: {
    definition: 'A prefix tree storing strings character-by-character so shared prefixes share common paths.',
    useCases: ['Autocomplete & spellcheck', 'IP routing tables', 'Word Search II'],
    prerequisites: ['Trees', 'Strings'],
    advantages: ['O(L) lookup independent of dictionary size'],
    disadvantages: ['High memory footprint for sparse alphabets'],
    commonMistakes: ['Forgetting isEndOfWord flag on terminal nodes'],
    related: ['binary-tree', 'kmp-algorithm'],
    code: {
      pseudocode: `curr = root
for ch in word:
  if ch not in curr.children: return false
  curr = curr.children[ch]
return curr.isEnd`,
      cpp: `bool search(TrieNode* root, string word) {
  TrieNode* curr = root;
  for (char c : word) {
    if (!curr->next[c - 'a']) return false;
    curr = curr->next[c - 'a'];
  }
  return curr->isEnd;
}`,
      java: `boolean search(TrieNode root, String word) {
  TrieNode curr = root;
  for (char c : word.toCharArray()) {
    if (curr.next[c - 'a'] == null) return false;
    curr = curr.next[c - 'a'];
  }
  return curr.isEnd;
}`,
      python: `def search(root, word):
  curr = root
  for c in word:
    if c not in curr.children: return False
    curr = curr.children[c]
  return curr.is_end`,
      javascript: `function search(root, word) {
  let curr = root;
  for (const c of word) {
    if (!curr.children[c]) return false;
    curr = curr.children[c];
  }
  return curr.isEnd;
}`,
    },
  },
  'segment-tree': {
    definition: 'A binary tree over array intervals supporting O(log n) range queries (sum/min/max) and point/range updates.',
    useCases: ['Dynamic range sum/min queries', 'Competitive programming interval problems'],
    prerequisites: ['Binary Tree', 'Recursion'],
    advantages: ['Handles both range queries and updates in O(log n)'],
    disadvantages: ['Uses 4n array memory'],
    commonMistakes: ['Allocating size 2n instead of 4n for non-power-of-2 arrays'],
    related: ['fenwick-tree', 'prefix-sum'],
    code: {
      pseudocode: `query(node, l, r, ql, qr):
  if qr < l or r < ql: return 0
  if ql <= l and r <= qr: return tree[node]
  mid = (l + r) / 2
  return query(2*node, l, mid, ql, qr) + query(2*node+1, mid+1, r, ql, qr)`,
      cpp: `int query(int node, int l, int r, int ql, int qr) {
  if (qr < l || r < ql) return 0;
  if (ql <= l && r <= qr) return tree[node];
  int m = (l + r) / 2;
  return query(2 * node, l, m, ql, qr) + query(2 * node + 1, m + 1, r, ql, qr);
}`,
      java: `// Segment Tree query in O(log n)`,
      python: `# Segment Tree query in O(log n)`,
      javascript: `// Segment Tree query in O(log n)`,
    },
  },
  'fenwick-tree': {
    definition: 'Binary Indexed Tree (BIT) using bit-isolation (idx & -idx) for compact O(log n) prefix sum & point updates.',
    useCases: ['Dynamic prefix sums', 'Inversion count', 'Order statistics'],
    prerequisites: ['Prefix Sum', 'Bitwise Operations'],
    advantages: ['Only n+1 array space and small constant factor'],
    disadvantages: ['Not suited for arbitrary non-invertible range max/min'],
    commonMistakes: ['Using 0-based indexing instead of 1-based indexing'],
    related: ['segment-tree', 'prefix-sum'],
    code: {
      pseudocode: `add(idx, val):
  while idx <= n:
    bit[idx] += val
    idx += idx & -idx`,
      cpp: `void add(int idx, int val) {
  for (; idx <= n; idx += idx & -idx) bit[idx] += val;
}`,
      java: `void add(int idx, int val) {
  for (; idx <= n; idx += idx & -idx) bit[idx] += val;
}`,
      python: `def add(idx, val):
  while idx <= n:
    bit[idx] += val
    idx += idx & -idx`,
      javascript: `function add(idx, val) {
  for (; idx <= n; idx += idx & -idx) bit[idx] += val;
}`,
    },
  },
};
