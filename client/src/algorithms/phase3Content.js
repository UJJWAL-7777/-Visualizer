export const SEARCHING_CONTENT = {
  'linear-search': {
    definition: 'Sequentially checks every element in a list from start to finish until the target value is found or the end is reached.',
    useCases: ['Searching small or unsorted datasets', 'Finding the first occurrence in a stream'],
    prerequisites: ['Arrays', 'Loops'],
    advantages: ['Works on unsorted arrays', 'Zero extra memory required'],
    disadvantages: ['Slow O(n) scan for large datasets'],
    commonMistakes: ['Forgetting to return -1 when target is absent', 'Using <= instead of < in loop bounds'],
    related: ['binary-search', 'two-pointers'],
    code: {
      pseudocode: `function linearSearch(arr, target):
  for i from 0 to n - 1:
    if arr[i] == target:
      return i
  return -1`,
      cpp: `int linearSearch(const vector<int>& arr, int target) {
  for (int i = 0; i < (int)arr.size(); i++) {
    if (arr[i] == target) return i;
  }
  return -1;
}`,
      java: `int linearSearch(int[] arr, int target) {
  for (int i = 0; i < arr.length; i++) {
    if (arr[i] == target) return i;
  }
  return -1;
}`,
      python: `def linear_search(arr, target):
  for i, val in enumerate(arr):
    if val == target:
      return i
  return -1`,
      javascript: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}`,
    },
  },
  'binary-search': {
    definition: 'Halves a sorted search interval repeatedly by comparing the middle element with the target.',
    useCases: ['Dictionary/database index lookups', 'Finding lower/upper bounds in sorted data'],
    prerequisites: ['Arrays', 'Sorting'],
    advantages: ['Very fast O(log n) lookup', 'O(1) iterative space'],
    disadvantages: ['Requires sorted input'],
    commonMistakes: ['Integer overflow in (low + high) / 2', 'Infinite loop from wrong mid +/- 1 update'],
    related: ['linear-search', 'binary-search-on-answer'],
    code: {
      pseudocode: `function binarySearch(arr, target):
  low = 0, high = n - 1
  while low <= high:
    mid = low + (high - low) / 2
    if arr[mid] == target: return mid
    else if arr[mid] < target: low = mid + 1
    else: high = mid - 1
  return -1`,
      cpp: `int binarySearch(const vector<int>& arr, int target) {
  int low = 0, high = (int)arr.size() - 1;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
      java: `int binarySearch(int[] arr, int target) {
  int low = 0, high = arr.length - 1;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
      python: `def binary_search(arr, target):
  low, high = 0, len(arr) - 1
  while low <= high:
    mid = low + (high - low) // 2
    if arr[mid] == target: return mid
    elif arr[mid] < target: low = mid + 1
    else: high = mid - 1
  return -1`,
      javascript: `function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
    },
  },
  'two-pointers': {
    definition: 'Maintains two indices that move inward or in the same direction to solve pair/subarray problems in O(n).',
    useCases: ['Two Sum on sorted arrays', 'Removing duplicates in-place', 'Container With Most Water'],
    prerequisites: ['Arrays', 'Sorting'],
    advantages: ['Reduces O(n²) brute force to O(n)', 'O(1) auxiliary space'],
    disadvantages: ['Often requires sorted input'],
    commonMistakes: ['Using left <= right when distinct indices are required'],
    related: ['sliding-window', 'binary-search'],
    code: {
      pseudocode: `function twoSumSorted(arr, target):
  left = 0, right = n - 1
  while left < right:
    sum = arr[left] + arr[right]
    if sum == target: return [left, right]
    if sum < target: left++
    else: right--
  return [-1, -1]`,
      cpp: `pair<int,int> twoSumSorted(const vector<int>& arr, int target) {
  int left = 0, right = (int)arr.size() - 1;
  while (left < right) {
    int sum = arr[left] + arr[right];
    if (sum == target) return {left, right};
    if (sum < target) left++;
    else right--;
  }
  return {-1, -1};
}`,
      java: `int[] twoSumSorted(int[] arr, int target) {
  int left = 0, right = arr.length - 1;
  while (left < right) {
    int sum = arr[left] + arr[right];
    if (sum == target) return new int[]{left, right};
    if (sum < target) left++;
    else right--;
  }
  return new int[]{-1, -1};
}`,
      python: `def two_sum_sorted(arr, target):
  left, right = 0, len(arr) - 1
  while left < right:
    s = arr[left] + arr[right]
    if s == target: return (left, right)
    if s < target: left += 1
    else: right -= 1
  return (-1, -1)`,
      javascript: `function twoSumSorted(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return [-1, -1];
}`,
    },
  },
  'sliding-window': {
    definition: 'Maintains a moving subarray window, adding the entering element and subtracting the leaving element in O(1) per step.',
    useCases: ['Fixed-size max sum subarray', 'Network rate limiting', 'Longest substring without repeats'],
    prerequisites: ['Arrays'],
    advantages: ['Eliminates redundant O(n*k) recomputation'],
    disadvantages: ['Requires contiguous subarray property'],
    commonMistakes: ['Off-by-one when subtracting arr[i - k]'],
    related: ['two-pointers', 'prefix-sum'],
    code: {
      pseudocode: `function maxWindowSum(arr, k):
  sum = sum(arr[0..k-1])
  maxSum = sum
  for i from k to n - 1:
    sum += arr[i] - arr[i - k]
    maxSum = max(maxSum, sum)
  return maxSum`,
      cpp: `int maxWindowSum(const vector<int>& arr, int k) {
  int sum = 0;
  for (int i = 0; i < k; i++) sum += arr[i];
  int maxSum = sum;
  for (int i = k; i < (int)arr.size(); i++) {
    sum += arr[i] - arr[i - k];
    maxSum = max(maxSum, sum);
  }
  return maxSum;
}`,
      java: `int maxWindowSum(int[] arr, int k) {
  int sum = 0;
  for (int i = 0; i < k; i++) sum += arr[i];
  int maxSum = sum;
  for (int i = k; i < arr.length; i++) {
    sum += arr[i] - arr[i - k];
    maxSum = Math.max(maxSum, sum);
  }
  return maxSum;
}`,
      python: `def max_window_sum(arr, k):
  window_sum = sum(arr[:k])
  max_sum = window_sum
  for i in range(k, len(arr)):
    window_sum += arr[i] - arr[i - k]
    max_sum = max(max_sum, window_sum)
  return max_sum`,
      javascript: `function maxWindowSum(arr, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += arr[i];
  let maxSum = sum;
  for (let i = k; i < arr.length; i++) {
    sum += arr[i] - arr[i - k];
    maxSum = Math.max(maxSum, sum);
  }
  return maxSum;
}`,
    },
  },
  'prefix-sum': {
    definition: 'Precomputes cumulative sums so any subarray range sum [L..R] can be answered in O(1) time.',
    useCases: ['Range sum queries', 'Subarray sum equals K', '2D image integral matrices'],
    prerequisites: ['Arrays'],
    advantages: ['O(1) range sum queries after O(n) build'],
    disadvantages: ['Point updates require O(n) rebuild (use Fenwick/Segment Tree for updates)'],
    commonMistakes: ['Forgetting L == 0 edge case when computing prefix[R] - prefix[L - 1]'],
    related: ['difference-array', 'kadane-algorithm'],
    code: {
      pseudocode: `function buildPrefix(arr):
  for i from 1 to n - 1:
    arr[i] = arr[i - 1] + arr[i]
  return arr`,
      cpp: `vector<int> buildPrefix(vector<int> arr) {
  for (int i = 1; i < (int)arr.size(); i++) {
    arr[i] += arr[i - 1];
  }
  return arr;
}`,
      java: `int[] buildPrefix(int[] arr) {
  for (int i = 1; i < arr.length; i++) {
    arr[i] += arr[i - 1];
  }
  return arr;
}`,
      python: `def build_prefix(arr):
  for i in range(1, len(arr)):
    arr[i] += arr[i - 1]
  return arr`,
      javascript: `function buildPrefix(arr) {
  for (let i = 1; i < arr.length; i++) {
    arr[i] += arr[i - 1];
  }
  return arr;
}`,
    },
  },
  'difference-array': {
    definition: 'Stores adjacent differences so range increment updates [L..R] take O(1) time before final prefix reconstruction.',
    useCases: ['Batch calendar booking updates', 'Corporate flight bookings', 'Sweep-line intervals'],
    prerequisites: ['Prefix Sum'],
    advantages: ['O(1) per range update'],
    disadvantages: ['Requires O(n) prefix pass to read final values'],
    commonMistakes: ['Forgetting bounds check on r + 1 < n'],
    related: ['prefix-sum'],
    code: {
      pseudocode: `diff[l] += val
if r + 1 < n: diff[r + 1] -= val
reconstruct via prefix sum`,
      cpp: `void rangeAdd(vector<int>& diff, int l, int r, int val) {
  diff[l] += val;
  if (r + 1 < (int)diff.size()) diff[r + 1] -= val;
}`,
      java: `void rangeAdd(int[] diff, int l, int r, int val) {
  diff[l] += val;
  if (r + 1 < diff.length) diff[r + 1] -= val;
}`,
      python: `def range_add(diff, l, r, val):
  diff[l] += val
  if r + 1 < len(diff): diff[r + 1] -= val`,
      javascript: `function rangeAdd(diff, l, r, val) {
  diff[l] += val;
  if (r + 1 < diff.length) diff[r + 1] -= val;
}`,
    },
  },
  'kadane-algorithm': {
    definition: 'Finds the contiguous subarray with the largest sum in O(n) by deciding at each element whether to extend or restart.',
    useCases: ['Maximum profit window', 'Signal peak detection', '2D maximum sum rectangle'],
    prerequisites: ['Arrays'],
    advantages: ['Optimal O(n) time and O(1) space'],
    disadvantages: ['Only applies to contiguous subarrays'],
    commonMistakes: ['Initializing maxSum to 0 when all numbers can be negative'],
    related: ['prefix-sum', 'sliding-window'],
    code: {
      pseudocode: `currSum = arr[0], maxSum = arr[0]
for i from 1 to n - 1:
  currSum = max(arr[i], currSum + arr[i])
  maxSum = max(maxSum, currSum)
return maxSum`,
      cpp: `int maxSubArray(const vector<int>& arr) {
  int currSum = arr[0], maxSum = arr[0];
  for (int i = 1; i < (int)arr.size(); i++) {
    currSum = max(arr[i], currSum + arr[i]);
    maxSum = max(maxSum, currSum);
  }
  return maxSum;
}`,
      java: `int maxSubArray(int[] arr) {
  int currSum = arr[0], maxSum = arr[0];
  for (int i = 1; i < arr.length; i++) {
    currSum = Math.max(arr[i], currSum + arr[i]);
    maxSum = Math.max(maxSum, currSum);
  }
  return maxSum;
}`,
      python: `def max_sub_array(arr):
  curr_sum = max_sum = arr[0]
  for x in arr[1:]:
    curr_sum = max(x, curr_sum + x)
    max_sum = max(max_sum, curr_sum)
  return max_sum`,
      javascript: `function maxSubArray(arr) {
  let currSum = arr[0], maxSum = arr[0];
  for (let i = 1; i < arr.length; i++) {
    currSum = Math.max(arr[i], currSum + arr[i]);
    maxSum = Math.max(maxSum, currSum);
  }
  return maxSum;
}`,
    },
  },
  'binary-search-on-answer': {
    definition: 'Binary searches over a monotonic answer range [low..high] using a feasibility predicate.',
    useCases: ['Capacity to ship packages within D days', 'Koko eating bananas', 'Aggressive cows'],
    prerequisites: ['Binary Search'],
    advantages: ['Solves optimization problems in O(n log(Range))'],
    disadvantages: ['Requires monotonic feasibility condition'],
    commonMistakes: ['Choosing wrong initial low/high bounds'],
    related: ['binary-search'],
    code: {
      pseudocode: `low = max(weights), high = sum(weights)
while low <= high:
  mid = (low + high) / 2
  if canShip(weights, days, mid):
    ans = mid; high = mid - 1
  else: low = mid + 1`,
      cpp: `int shipWithinDays(const vector<int>& w, int days) {
  int low = *max_element(w.begin(), w.end());
  int high = accumulate(w.begin(), w.end(), 0), ans = high;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (canShip(w, days, mid)) { ans = mid; high = mid - 1; }
    else low = mid + 1;
  }
  return ans;
}`,
      java: `int shipWithinDays(int[] w, int days) {
  int low = 0, high = 0;
  for (int x : w) { low = Math.max(low, x); high += x; }
  int ans = high;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (canShip(w, days, mid)) { ans = mid; high = mid - 1; }
    else low = mid + 1;
  }
  return ans;
}`,
      python: `def ship_within_days(weights, days):
  low, high = max(weights), sum(weights)
  ans = high
  while low <= high:
    mid = (low + high) // 2
    if can_ship(weights, days, mid):
      ans = mid; high = mid - 1
    else: low = mid + 1
  return ans`,
      javascript: `function shipWithinDays(weights, days) {
  let low = Math.max(...weights);
  let high = weights.reduce((a, b) => a + b, 0), ans = high;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (canShip(weights, days, mid)) { ans = mid; high = mid - 1; }
    else low = mid + 1;
  }
  return ans;
}`,
    },
  },
};

export const SORTING_CONTENT = {
  'bubble-sort': {
    definition: 'Repeatedly compares adjacent pairs and swaps them if out of order, bubbling larger values to the end.',
    useCases: ['Teaching sorting basics', 'Detecting nearly-sorted arrays in O(n)'],
    prerequisites: ['Arrays', 'Nested Loops'],
    advantages: ['Simple, stable, in-place O(1) space'],
    disadvantages: ['O(n²) average/worst time'],
    commonMistakes: ['Not stopping early when a pass performs zero swaps'],
    related: ['selection-sort', 'insertion-sort'],
    code: {
      pseudocode: `for i from 0 to n - 2:
  for j from 0 to n - i - 2:
    if arr[j] > arr[j + 1]:
      swap(arr[j], arr[j + 1])`,
      cpp: `void bubbleSort(vector<int>& arr) {
  int n = arr.size();
  for (int i = 0; i < n - 1; i++) {
    for (int j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) swap(arr[j], arr[j + 1]);
    }
  }
}`,
      java: `void bubbleSort(int[] arr) {
  for (int i = 0; i < arr.length - 1; i++) {
    for (int j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;
      }
    }
  }
}`,
      python: `def bubble_sort(arr):
  n = len(arr)
  for i in range(n - 1):
    for j in range(n - i - 1):
      if arr[j] > arr[j + 1]:
        arr[j], arr[j + 1] = arr[j + 1], arr[j]`,
      javascript: `function bubbleSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
    }
  }
}`,
    },
  },
  'selection-sort': {
    definition: 'Selects the minimum element from the unsorted suffix and swaps it into the next sorted position.',
    useCases: ['When write/swap cost is expensive (at most n-1 swaps)'],
    prerequisites: ['Arrays'],
    advantages: ['Minimal number of swaps (O(n))', 'In-place'],
    disadvantages: ['Always O(n²) comparisons', 'Not stable by default'],
    commonMistakes: ['Swapping inside the inner loop instead of tracking minIdx'],
    related: ['bubble-sort', 'insertion-sort'],
    code: {
      pseudocode: `for i from 0 to n - 2:
  minIdx = i
  for j from i + 1 to n - 1:
    if arr[j] < arr[minIdx]: minIdx = j
  swap(arr[i], arr[minIdx])`,
      cpp: `void selectionSort(vector<int>& arr) {
  int n = arr.size();
  for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++)
      if (arr[j] < arr[minIdx]) minIdx = j;
    swap(arr[i], arr[minIdx]);
  }
}`,
      java: `void selectionSort(int[] arr) {
  for (int i = 0; i < arr.length - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < arr.length; j++)
      if (arr[j] < arr[minIdx]) minIdx = j;
    int t = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = t;
  }
}`,
      python: `def selection_sort(arr):
  for i in range(len(arr) - 1):
    min_idx = min(range(i, len(arr)), key=arr.__getitem__)
    arr[i], arr[min_idx] = arr[min_idx], arr[i]`,
      javascript: `function selectionSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < arr.length; j++)
      if (arr[j] < arr[minIdx]) minIdx = j;
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
}`,
    },
  },
  'insertion-sort': {
    definition: 'Builds the sorted prefix one element at a time by shifting larger elements right and inserting the key.',
    useCases: ['Small arrays (used inside Timsort/Introsort)', 'Nearly sorted data'],
    prerequisites: ['Arrays'],
    advantages: ['O(n) best case on nearly sorted arrays', 'Stable and in-place'],
    disadvantages: ['O(n²) worst case on reverse-sorted arrays'],
    commonMistakes: ['Overwriting arr[i] before saving key'],
    related: ['shell-sort', 'bubble-sort'],
    code: {
      pseudocode: `for i from 1 to n - 1:
  key = arr[i], j = i - 1
  while j >= 0 and arr[j] > key:
    arr[j + 1] = arr[j]; j--
  arr[j + 1] = key`,
      cpp: `void insertionSort(vector<int>& arr) {
  for (int i = 1; i < (int)arr.size(); i++) {
    int key = arr[i], j = i - 1;
    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
    arr[j + 1] = key;
  }
}`,
      java: `void insertionSort(int[] arr) {
  for (int i = 1; i < arr.length; i++) {
    int key = arr[i], j = i - 1;
    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
    arr[j + 1] = key;
  }
}`,
      python: `def insertion_sort(arr):
  for i in range(1, len(arr)):
    key, j = arr[i], i - 1
    while j >= 0 and arr[j] > key:
      arr[j + 1] = arr[j]; j -= 1
    arr[j + 1] = key`,
      javascript: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i], j = i - 1;
    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
    arr[j + 1] = key;
  }
}`,
    },
  },
  'merge-sort': {
    definition: 'Divides the array into halves recursively and merges sorted halves in linear time.',
    useCases: ['External sorting', 'Linked list sorting', 'Counting inversions'],
    prerequisites: ['Recursion', 'Arrays'],
    advantages: ['Guaranteed O(n log n) worst case', 'Stable'],
    disadvantages: ['Requires O(n) extra buffer space'],
    commonMistakes: ['Forgetting to copy remaining elements from left/right halves'],
    related: ['quick-sort', 'heap-sort'],
    code: {
      pseudocode: `function mergeSort(arr, l, r):
  if l >= r: return
  m = (l + r) / 2
  mergeSort(arr, l, m)
  mergeSort(arr, m + 1, r)
  merge(arr, l, m, r)`,
      cpp: `void mergeSort(vector<int>& arr, int l, int r) {
  if (l >= r) return;
  int m = l + (r - l) / 2;
  mergeSort(arr, l, m);
  mergeSort(arr, m + 1, r);
  merge(arr, l, m, r);
}`,
      java: `void mergeSort(int[] arr, int l, int r) {
  if (l >= r) return;
  int m = l + (r - l) / 2;
  mergeSort(arr, l, m);
  mergeSort(arr, m + 1, r);
  merge(arr, l, m, r);
}`,
      python: `def merge_sort(arr):
  if len(arr) <= 1: return arr
  m = len(arr) // 2
  return merge(merge_sort(arr[:m]), merge_sort(arr[m:]))`,
      javascript: `function mergeSort(arr, l = 0, r = arr.length - 1) {
  if (l >= r) return;
  const m = Math.floor((l + r) / 2);
  mergeSort(arr, l, m);
  mergeSort(arr, m + 1, r);
  merge(arr, l, m, r);
}`,
    },
  },
  'quick-sort': {
    definition: 'Partitions the array around a pivot so smaller elements go left and larger go right, then sorts both sides.',
    useCases: ['General-purpose in-memory sorting (C++ std::sort)'],
    prerequisites: ['Recursion', 'Partitioning'],
    advantages: ['Fast in-place O(n log n) average with great cache locality'],
    disadvantages: ['O(n²) worst case on poor pivots', 'Not stable'],
    commonMistakes: ['Infinite recursion if pivot index is not excluded or partition fails'],
    related: ['merge-sort', 'heap-sort'],
    code: {
      pseudocode: `function quickSort(arr, low, high):
  if low < high:
    pi = partition(arr, low, high)
    quickSort(arr, low, pi - 1)
    quickSort(arr, pi + 1, high)`,
      cpp: `void quickSort(vector<int>& arr, int low, int high) {
  if (low < high) {
    int pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}`,
      java: `void quickSort(int[] arr, int low, int high) {
  if (low < high) {
    int pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}`,
      python: `def quick_sort(arr, low, high):
  if low < high:
    pi = partition(arr, low, high)
    quick_sort(arr, low, pi - 1)
    quick_sort(arr, pi + 1, high)`,
      javascript: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}`,
    },
  },
  'heap-sort': {
    definition: 'Builds a max-heap from the array and repeatedly extracts the maximum element to the end.',
    useCases: ['Guaranteed O(n log n) in-place sorting', 'Top-K selection'],
    prerequisites: ['Binary Heap', 'Arrays'],
    advantages: ['O(n log n) worst case and O(1) extra space'],
    disadvantages: ['Not stable', 'Poorer cache locality than Quick Sort'],
    commonMistakes: ['Heapifying with full length n instead of shrinking heap size i'],
    related: ['quick-sort', 'merge-sort'],
    code: {
      pseudocode: `buildMaxHeap(arr)
for i from n - 1 down to 1:
  swap(arr[0], arr[i])
  heapify(arr, i, 0)`,
      cpp: `void heapSort(vector<int>& arr) {
  int n = arr.size();
  for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
  for (int i = n - 1; i > 0; i--) {
    swap(arr[0], arr[i]);
    heapify(arr, i, 0);
  }
}`,
      java: `void heapSort(int[] arr) {
  int n = arr.length;
  for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
  for (int i = n - 1; i > 0; i--) {
    int t = arr[0]; arr[0] = arr[i]; arr[i] = t;
    heapify(arr, i, 0);
  }
}`,
      python: `def heap_sort(arr):
  n = len(arr)
  for i in range(n // 2 - 1, -1, -1): heapify(arr, n, i)
  for i in range(n - 1, 0, -1):
    arr[0], arr[i] = arr[i], arr[0]
    heapify(arr, i, 0)`,
      javascript: `function heapSort(arr) {
  const n = arr.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(arr, n, i);
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
}`,
    },
  },
  'counting-sort': {
    definition: 'Counts frequencies of non-negative integer keys in a bounded range to sort in linear O(n + k) time.',
    useCases: ['Sorting small integer ranges', 'Subroutine for Radix Sort'],
    prerequisites: ['Arrays', 'Hashing / Indexing'],
    advantages: ['Linear O(n + k) time without comparisons'],
    disadvantages: ['Requires O(k) extra space; impractical when max value k is huge'],
    commonMistakes: ['Passing negative numbers without shifting by min value'],
    related: ['radix-sort', 'bucket-sort'],
    code: {
      pseudocode: `count = array of size max + 1
for x in arr: count[x]++
write each value v count[v] times`,
      cpp: `void countingSort(vector<int>& arr) {
  int mx = *max_element(arr.begin(), arr.end());
  vector<int> count(mx + 1, 0);
  for (int x : arr) count[x]++;
  int idx = 0;
  for (int v = 0; v <= mx; v++)
    while (count[v]--) arr[idx++] = v;
}`,
      java: `void countingSort(int[] arr) {
  int mx = Arrays.stream(arr).max().orElse(0);
  int[] count = new int[mx + 1];
  for (int x : arr) count[x]++;
  int idx = 0;
  for (int v = 0; v <= mx; v++)
    while (count[v]-- > 0) arr[idx++] = v;
}`,
      python: `def counting_sort(arr):
  mx = max(arr, default=0)
  count = [0] * (mx + 1)
  for x in arr: count[x] += 1
  idx = 0
  for v, c in enumerate(count):
    for _ in range(c):
      arr[idx] = v; idx += 1`,
      javascript: `function countingSort(arr) {
  const mx = Math.max(0, ...arr);
  const count = new Array(mx + 1).fill(0);
  for (const x of arr) count[x]++;
  let idx = 0;
  for (let v = 0; v <= mx; v++)
    while (count[v]-- > 0) arr[idx++] = v;
}`,
    },
  },
  'radix-sort': {
    definition: 'Sorts integers digit by digit from least significant to most significant using stable counting sort.',
    useCases: ['Sorting fixed-length IDs, phone numbers, or strings'],
    prerequisites: ['Counting Sort'],
    advantages: ['O(d * (n + b)) linear time for bounded digits'],
    disadvantages: ['Extra space O(n + b)'],
    commonMistakes: ['Iterating forward instead of backward during stable placement'],
    related: ['counting-sort', 'bucket-sort'],
    code: {
      pseudocode: `for exp = 1; max / exp > 0; exp *= 10:
  countingSortByDigit(arr, exp)`,
      cpp: `void radixSort(vector<int>& arr) {
  int mx = *max_element(arr.begin(), arr.end());
  for (int exp = 1; mx / exp > 0; exp *= 10)
    countSortDigit(arr, exp);
}`,
      java: `void radixSort(int[] arr) {
  int mx = Arrays.stream(arr).max().orElse(0);
  for (int exp = 1; mx / exp > 0; exp *= 10)
    countSortDigit(arr, exp);
}`,
      python: `def radix_sort(arr):
  mx = max(arr, default=0)
  exp = 1
  while mx // exp > 0:
    count_sort_digit(arr, exp)
    exp *= 10`,
      javascript: `function radixSort(arr) {
  const mx = Math.max(0, ...arr);
  for (let exp = 1; Math.floor(mx / exp) > 0; exp *= 10)
    countSortDigit(arr, exp);
}`,
    },
  },
  'bucket-sort': {
    definition: 'Distributes elements into buckets, sorts each bucket individually, and concatenates them.',
    useCases: ['Uniformly distributed floating-point or range data'],
    prerequisites: ['Arrays', 'Insertion Sort'],
    advantages: ['O(n + k) average time on uniform distributions'],
    disadvantages: ['Degrades to O(n²) if all items fall into one bucket'],
    commonMistakes: ['Bucket index out of bounds for the maximum element'],
    related: ['counting-sort', 'radix-sort'],
    code: {
      pseudocode: `create k empty buckets
for x in arr: place x in bucket[index(x)]
sort each bucket and concatenate`,
      cpp: `void bucketSort(vector<int>& arr) {
  // Distribute into k buckets, sort each, concatenate
}`,
      java: `void bucketSort(int[] arr) {
  // Distribute into k buckets, sort each, concatenate
}`,
      python: `def bucket_sort(arr):
  # Distribute into k buckets, sort each, concatenate
  pass`,
      javascript: `function bucketSort(arr) {
  // Distribute into k buckets, sort each, concatenate
}`,
    },
  },
  'shell-sort': {
    definition: 'Generalizes insertion sort by comparing and shifting elements separated by a decreasing gap sequence.',
    useCases: ['Embedded systems with strict O(1) memory limits'],
    prerequisites: ['Insertion Sort'],
    advantages: ['Much faster than insertion sort in practice, O(1) space'],
    disadvantages: ['Not stable', 'Worst-case complexity depends on gap sequence'],
    commonMistakes: ['Not ending with gap = 1'],
    related: ['insertion-sort'],
    code: {
      pseudocode: `for gap = n/2; gap > 0; gap /= 2:
  for i from gap to n - 1:
    insertion-shift arr[i] by gap`,
      cpp: `void shellSort(vector<int>& arr) {
  int n = arr.size();
  for (int gap = n / 2; gap > 0; gap /= 2) {
    for (int i = gap; i < n; i++) {
      int temp = arr[i], j = i;
      while (j >= gap && arr[j - gap] > temp) { arr[j] = arr[j - gap]; j -= gap; }
      arr[j] = temp;
    }
  }
}`,
      java: `void shellSort(int[] arr) {
  int n = arr.length;
  for (int gap = n / 2; gap > 0; gap /= 2) {
    for (int i = gap; i < n; i++) {
      int temp = arr[i], j = i;
      while (j >= gap && arr[j - gap] > temp) { arr[j] = arr[j - gap]; j -= gap; }
      arr[j] = temp;
    }
  }
}`,
      python: `def shell_sort(arr):
  gap = len(arr) // 2
  while gap > 0:
    for i in range(gap, len(arr)):
      temp, j = arr[i], i
      while j >= gap and arr[j - gap] > temp:
        arr[j] = arr[j - gap]; j -= gap
      arr[j] = temp
    gap //= 2`,
      javascript: `function shellSort(arr) {
  for (let gap = Math.floor(arr.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < arr.length; i++) {
      let temp = arr[i], j = i;
      while (j >= gap && arr[j - gap] > temp) { arr[j] = arr[j - gap]; j -= gap; }
      arr[j] = temp;
    }
  }
}`,
    },
  },
};
