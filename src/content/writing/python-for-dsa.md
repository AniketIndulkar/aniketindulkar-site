---
title: "Python for DSA: The Ultimate Syntax Refresher and Coding Interview Handbook"
description: "63 Python topics, reusable algorithm templates, complexity cheat sheets and interactive visualisations for coding interviews."
publishedDate: 2026-12-02
topics:
  - Python
  - DSA
  - Algorithms
  - Coding Interviews
tocDepths: [1, 2]
draft: false
---

Python is one of the most convenient languages for solving Data Structures and Algorithms (DSA) problems. Its concise syntax, powerful built-in data structures and extensive standard library allow you to spend more time thinking about the problem and less time writing boilerplate code.

Knowing Python and knowing Python for DSA are two different things. You do not need web development, asynchronous programming or advanced object-oriented design to solve a binary search problem. You do need to know how to manipulate arrays, count frequencies, implement heaps, traverse graphs and recognise the cost of every operation.

This guide is for developers who already know how to program, particularly those coming from Kotlin, Java or another language. The objective is simple: **never get stuck on Python syntax when your attention should be on solving the problem.**

Examples target Python 3.10+. Complexity uses the conventional interview model of constant-cost arithmetic and hashing for small values; hash-table operations are average-case. Some snippets are independent syntax examples and assume variables introduced by the surrounding problem. Algorithm templates specify their usual constraints.

<!-- BLOG IMPLEMENTATION NOTES (not reader-facing)
This is standard Markdown, with framework-neutral component specifications embedded in HTML comments at their intended positions. Preserve these comments in the source and replace each slot with a real frontend component during integration. If using MDX, import components and render them at these positions; otherwise use your site's shortcode, custom renderer or client-side mount mechanism. Do not render the specifications as prose. The static text and tables must remain readable without JavaScript. See the final implementation appendix for acceptance criteria and component inventory.
-->

## Table of contents

- [Part 1: Python syntax refresher](#part-1-python-syntax-refresher) — topics 1–8
- [Part 2: Essential data structures](#part-2-essential-data-structures) — topics 9–20
- [Part 3: Python's DSA toolkit](#part-3-pythons-dsa-toolkit) — topics 21–33
- [Part 4: Essential DSA algorithm templates](#part-4-essential-dsa-algorithm-templates) — topics 34–50
- [Part 5: Python-specific interview essentials](#part-5-python-specific-interview-essentials) — topics 51–58
- [Part 6: Quick revision cheat sheets](#part-6-quick-revision-cheat-sheets) — topics 59–63
- [Appendix A: Practice problems](#appendix-a-practice-problems)
- [Appendix B: Seven-day refresher plan](#appendix-b-seven-day-refresher-plan)
- [Appendix C: Syntax challenge](#appendix-c-syntax-challenge)
- [Appendix D: Before submitting](#appendix-d-before-submitting)

---

# Part 1: Python syntax refresher

## 1. Variables and data types

A Python variable is a name bound to an object, not a box permanently restricted to a type. There are no `val` or `var` keywords.

```python
number = 10
price = 9.99
name = "Python"
is_valid = True
result = None
number = "hello"  # Valid: rebind the name
```

| Python | Kotlin equivalent |
|---|---|
| `int` | `Int` / `Long` (but Python integers have arbitrary precision) |
| `float` | `Double` |
| `str` | `String` |
| `bool` | `Boolean` |
| `None` | `null` |
| `list` | `MutableList` |
| `dict` | `MutableMap` |
| `set` | `MutableSet` |

Python integers do not overflow at 32 or 64 bits. Their size is limited by available memory.

### Conversion and type hints

```python
int("123")      # 123
str(123)        # "123"
float("3.14")   # 3.14
int(3.99)       # 3
bool(1)         # True
bool(0)         # False
list("abc")     # ['a', 'b', 'c']
set([1, 1, 2])  # {1, 2}

number: int = 10

def two_sum(nums: list[int], target: int) -> list[int]:
    return []
```

Type hints are not normally enforced by the interpreter. Older code may use `from typing import List, Optional` and annotations such as `List[int]` or `Optional[int]`. Python 3.10+ also supports `int | None`.

**Remember:** assignment binds a name; it does not declare a fixed type or copy an object.

## 2. Operators

| Operator | Example | Result |
|---|---|---|
| `+` | `7 + 3` | 10 |
| `-` | `7 - 3` | 4 |
| `*` | `7 * 3` | 21 |
| `/` | `7 / 3` | 2.333… |
| `//` | `7 // 3` | 2 |
| `%` | `7 % 3` | 1 |
| `**` | `2 ** 3` | 8 |

```python
mid = (left + right) // 2
last_digit = number % 10  # non-negative integer
number //= 10

-7 // 3       # -3: floor division
int(-7 / 3)  # -2: truncation, but uses float
-7 % 3       # 2

a == b
a != b
a > b
a >= b
a < b
a <= b
a > 0 and b > 0
a > 0 or b > 0
not is_valid

if 0 <= index < len(nums):
    print(nums[index])

3 in [1, 2, 3]       # True
4 not in {1, 2, 3}   # True
"a" in "apple"       # True

a = [1, 2]
b = [1, 2]
a == b  # True: equal values
a is b  # False: distinct objects

i += 1
i -= 1
```

Python has no `++` or `--`. Use `==` for value equality and `is None` for absence. Floor division rounds toward negative infinity, unlike Kotlin integer division which truncates toward zero.

## 3. Conditions and truthiness

```python
if number > 0:
    print("Positive")
elif number == 0:
    print("Zero")
else:
    print("Negative")

result = "even" if n % 2 == 0 else "odd"
```

False-like values include `False`, `None`, `0`, `0.0`, `""`, `[]`, `{}`, `set()` and `()`.

```python
if not nums:
    return 0
if stack:
    top = stack[-1]
while queue:
    process(queue.popleft())

# Zero can be a valid result:
if result is not None:
    print(result)
```

**Remember:** `if not result` checks truthiness, not just whether the result is missing.

## 4. Loops

```python
for num in nums:
    print(num)
for i in range(len(nums)):
    print(i, nums[i])

list(range(5))          # [0, 1, 2, 3, 4]
list(range(2, 5))       # [2, 3, 4]
list(range(0, 10, 2))   # [0, 2, 4, 6, 8]
list(range(5, 0, -1))   # [5, 4, 3, 2, 1]

for i in range(len(nums) - 1, -1, -1):
    print(nums[i])
for num in reversed(nums):
    print(num)

left, right = 0, len(nums) - 1
while left < right:
    left += 1
    right -= 1

for num in nums:
    if num < 0:
        continue
    if num == target:
        break
else:
    print("No break occurred")
```

`range(start, stop, step)` excludes `stop`, even with negative steps. It does not allocate a list of all numbers. The loop `else` executes only if the loop finishes without `break`.

## 5. Functions

```python
def add(a, b):
    return a + b

def search(nums, target, start=0):
    for i in range(start, len(nums)):
        if nums[i] == target:
            return i
    return -1

def boundaries(nums):
    return min(nums), max(nums)

minimum, maximum = boundaries([3, 1, 5])

def sum_array(nums):
    def dfs(i):
        if i == len(nums):
            return 0
        return nums[i] + dfs(i + 1)
    return dfs(0)
```

LeetCode often provides a class wrapper. `self` refers to the current instance.

```python
class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        return len(nums) != len(set(nums))

    def solve(self, nums):
        return self.helper(nums)

    def helper(self, nums):
        return sum(nums)
```

## 6. Assignment and unpacking tricks

```python
a, b = b, a
nums[i], nums[j] = nums[j], nums[i]
left, right = 0, len(nums) - 1
count = total = 0
x, y = (3, 5)
first, *middle, last = [1, 2, 3, 4, 5]
# first=1, middle=[2,3,4], last=5

for _ in range(5):
    print("Repeat")

a, b = 0, 1
for _ in range(n):
    a, b = b, a + b

# Warning: shared mutable object
a = b = []
a.append(10)
print(b)  # [10]
```

All right-hand expressions in simultaneous assignment are evaluated before the assignments.

## 7. Comprehensions

```python
squares = [x * x for x in range(5)]
evens = [x for x in nums if x % 2 == 0]
values = [x if x > 0 else 0 for x in nums]
remainders = {x % 3 for x in nums}
squares = {x: x * x for x in range(5)}
index_map = {value: i for i, value in enumerate(nums)}
matrix = [[0] * cols for _ in range(rows)]
flat = [value for row in matrix for value in row]
total = sum(x * x for x in nums)
```

**Remember:** comprehensions construct collections; generator expressions produce values lazily, avoiding an intermediate collection.

## 8. Lambda functions

A lambda is an anonymous function containing a single expression. Its most important DSA application is custom sorting.

```python
square = lambda x: x * x
square(5)  # 25

intervals.sort(key=lambda x: x[1])
items.sort(key=lambda x: (x[0], x[1]))
items.sort(key=lambda x: (x[0], -x[1]))
```

The last example sorts by the first value ascending and the numeric second value descending. A sorting key tells Python what to compare, not how to sort.

---

# Part 2: Essential data structures

Choosing the correct data structure is often more important than choosing the correct algorithm.

<!-- COMPONENT: DataStructureOverview
Type: responsive static SVG/CSS illustration.
Render: list [10,20,30,40,50] with indices 0–4; dictionary apple→3, banana→2, orange→1; set {10,30,20,50} with no indices; vertical stack top→bottom 30,20,10 with push/pop arrows; horizontal queue 10,20,30 with removal at front and insertion at rear. Label LIFO and FIFO. On mobile stack panels vertically. Provide accessible textual equivalents.
-->

## 9. Lists (dynamic arrays)

A list is an ordered, mutable, dynamically sized array-like collection.

```python
nums = []
nums = [1, 2, 3, 4, 5]
zeros = [0] * 5
nums = list(range(5))
nums[0]       # first
nums[-1]      # last
nums[-2]      # second-last
nums[0] = 100
```

| Operation | Syntax | Time |
|---|---|---|
| Access/update | `nums[i]`, `nums[i] = x` | O(1) |
| Append | `nums.append(x)` | O(1) amortised |
| Extend | `nums.extend(other)` | O(k) amortised |
| Insert | `nums.insert(i, x)` | O(n) |
| Remove value | `nums.remove(x)` | O(n) |
| Pop last | `nums.pop()` | O(1) amortised |
| Pop first | `nums.pop(0)` | O(n) |
| Delete | `del nums[i]` | O(n) worst case |
| Membership | `x in nums` | O(n) |
| Find index | `nums.index(x)` | O(n) |
| Count | `nums.count(x)` | O(n) |
| Reverse | `nums.reverse()` | O(n) |
| Sort | `nums.sort()` | O(n log n) worst case |
| Length | `len(nums)` | O(1) |

```python
a = [1, 2]
a.append([3, 4])  # [1, 2, [3, 4]]
b = [1, 2]
b.extend([3, 4])  # [1, 2, 3, 4]
```

### Slicing

`nums[start:stop:step]` selects a range, excluding `stop`. A list slice creates a new list in O(k) time and space.

<!-- COMPONENT: SlicePlayground
Type: interactive.
Data: [10,20,30,40,50,60]. State defaults start=1, stop=5, step=1. Start/stop controls accept omitted (null), integers -6 through 6; step accepts -3,-2,-1,1,2,3 (never zero). Display each cell with positive and negative indices. Compute selected indices using Python slice semantics, including negative steps, negative indices, clipping and the special omitted stop for reverse slices. Highlight selected cells and show the expression and ordered output. Button “Try reversing the array” sets start=null, stop=null, step=-1. Reset optional.
Acceptance: [1:5:1] -> [20,30,40,50]; [::-1] -> [60,50,40,30,20,10]; [:-1:-1] -> []; [-3:] -> [40,50,60]; [::2] -> [10,30,50]. Do not use JavaScript Array.slice alone for negative-step handling. See implementation appendix for pseudocode.
-->

```python
nums = [10, 20, 30, 40, 50, 60]
nums[1:4]    # [20, 30, 40]
nums[:3]     # [10, 20, 30]
nums[3:]     # [40, 50, 60]
nums[::2]    # [10, 30, 50]
nums[::-1]   # [60, 50, 40, 30, 20, 10]
nums[-3:]    # [40, 50, 60]

copy = nums.copy()
copy = nums[:]
copy = list(nums)
combined = [1, 2] + [3, 4]

nums = [3, 1, 2]
result = nums.sort()
print(result)  # None
print(nums)    # [1, 2, 3]
```

`append`, `reverse` and `sort` mutate the list and return `None`. The three copy methods above are shallow copies.

**Remember:** lists excel at indexed access and end operations, but inserting or removing near the beginning is expensive.

## 10. Strings

A string is an immutable sequence of Unicode characters. A character is simply a string of length one.

```python
s = "hello"
s[0]     # 'h'
s[-1]    # 'o'
s[1:4]   # 'ell'
s[::-1]  # 'olleh'
# s[0] = "H"  # TypeError
chars = list(s)
chars[0] = "H"
s = "".join(chars)  # Hello
```

| Method | Example | Result |
|---|---|---|
| `lower()` | `"ABC".lower()` | `"abc"` |
| `upper()` | `"abc".upper()` | `"ABC"` |
| `strip()` | `" hi ".strip()` | `"hi"` |
| `split()` | `"a b c".split()` | `["a","b","c"]` |
| `join()` | `"-".join(["a","b"])` | `"a-b"` |
| `replace()` | `"abc".replace("a","x")` | `"xbc"` |
| `find()` | `"hello".find("l")` | 2 |
| `count()` | `"hello".count("l")` | 2 |
| `startswith()` | `"abc".startswith("a")` | True |
| `endswith()` | `"abc".endswith("c")` | True |
| `isalpha()` | `"abc".isalpha()` | True |
| `isdigit()` | `"123".isdigit()` | True |
| `isalnum()` | `"abc123".isalnum()` | True |
| `isspace()` | `" ".isspace()` | True |

```python
"a,b,c".split(",")        # ['a','b','c']
"  hello   world  ".split()  # ['hello','world']
"a,,b".split(",")         # ['a','','b']

parts = []
for char in s:
    parts.append(char.upper())
result = "".join(parts)

def is_palindrome(s):
    return s == s[::-1]

cleaned = "".join(c.lower() for c in s if c.isalnum())
sorted("listen") == sorted("silent")  # True

from collections import Counter
Counter("listen") == Counter("silent")
```

Repeated string concatenation can incur quadratic copying. Collect parts and use `join` for predictable linear construction in the output length.

## 11. Tuples

Tuples are immutable, ordered sequences. A single-element tuple requires a comma.

```python
point = (3, 5)
x, y = point
(5)    # int
(5,)   # tuple
visited = {(2, 3)}
distance = {(0, 0): 0, (0, 1): 1}
(1, 5) < (2, 1)  # True
(1, 3) < (1, 4)  # True
hash((1, 2))     # valid
# hash((1, []))  # TypeError
```

Tuple comparison is lexicographic. A tuple is hashable only if its members are hashable. Use tuples for coordinates, graph edges, heap entries and compound keys.

## 12. Dictionaries (HashMaps)

Dictionaries map hashable keys to values, with average O(1) lookup, insertion and deletion.

```python
freq = {"apple": 3, "banana": 2}
freq["orange"] = 1
count = freq["apple"]
freq["apple"] += 1
del freq["banana"]
freq.get("missing", 0)  # 0
freq.pop("missing", 0)  # 0

for key in freq:
    print(key)
for value in freq.values():
    print(value)
for key, value in freq.items():
    print(key, value)

freq = {}
for num in nums:
    freq[num] = freq.get(num, 0) + 1

groups = {}
for word in words:
    groups.setdefault(len(word), []).append(word)
```

Missing keys accessed with `d[key]` raise `KeyError`. Dictionaries preserve insertion order, not sorted key order. Full traversal takes O(n).

### Two Sum

```python
def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []
```

Time O(n) average; space O(n). **Remember:** if you repeatedly scan a list for a value, consider a dictionary.

## 13. Sets (HashSets)

Sets store unique, hashable elements. `{}` is an empty dictionary; use `set()` for an empty set.

```python
seen = set()
seen = {1, 2, 3}
unique = set([1, 1, 2, 3])
seen.add(4)
seen.remove(2)
seen.discard(10)  # no error if absent

A = {1, 2, 3}
B = {3, 4, 5}
A | B  # {1,2,3,4,5}: union
A & B  # {3}: intersection
A - B  # {1,2}: difference
A ^ B  # {1,2,4,5}: symmetric difference
A <= B # subset?
A >= B # superset?
```

<!-- COMPONENT: SetOperationsDiagram
Type: static Venn diagram with optional interactive operation selector.
A-only region 1,2; overlap 3; B-only region 4,5. Display union, intersection, A minus B and symmetric difference with results. If selector is implemented, highlight corresponding regions and announce result. No reliance on set iteration order.
-->

Add, remove and membership are average O(1); construction and full traversal are O(n). Sets do not support indexing or guarantee a particular iteration order.

```python
def contains_duplicate(nums):
    return len(nums) != len(set(nums))
```

A dictionary answers “What value belongs to this key?” A set answers “Have I seen this before?”

## 14. Stacks

LIFO: last in, first out. Use a list.

```python
stack = []
stack.append(10)
stack.append(20)
stack.append(30)
stack[-1]    # peek: 30
stack.pop()  # remove: 30
```

Push/pop are amortised O(1); peek is O(1).

```python
def is_valid(s):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for char in s:
        if char in pairs:
            if not stack or stack.pop() != pairs[char]:
                return False
        else:
            stack.append(char)
    return not stack
```

Assumes input consists only of bracket characters. Time O(n), space O(n). Applications: parsing, DFS, undo, bracket matching and next greater elements.

## 15. Queues

FIFO: first in, first out. Use `deque`, not repeated `list.pop(0)`.

```python
from collections import deque
queue = deque([10, 20, 30])
queue.popleft()    # 10
queue[0]           # 20
queue.append(40)
queue.appendleft(5)
queue.pop()
queue.popleft()
queue[-1]
```

All end operations take O(1); middle indexing may take O(n). Useful for BFS, level-order traversal and scheduling.

## 16. Priority queues (heaps)

A heap exposes the smallest or largest element without fully sorting the collection. The traditional `heapq` interface is a min-heap.

<!-- COMPONENT: HeapDiagram
Type: static tree and array representation.
Array [1,3,2,7,5,8,4]. Draw root 1, children 3 and 2, grandchildren 7,5,8,4. Label parent index i, children 2*i+1 and 2*i+2 where present. Highlight root. Explain heap property, not total ordering.
-->

```python
import heapq
heap = []
heapq.heappush(heap, 5)
heapq.heappush(heap, 2)
heapq.heappush(heap, 8)
heap[0]             # 2
heapq.heappop(heap) # 2
nums = [5, 2, 8, 1, 4]
heapq.heapify(nums)
```

| Operation | Time |
|---|---|
| Heapify | O(n) |
| Push/pop | O(log n) |
| Peek minimum | O(1) |

### Max-heap, custom priorities and ties

```python
heap = []
for num in nums:
    heapq.heappush(heap, -num)
maximum = -heapq.heappop(heap)

heap = []
heapq.heappush(heap, (3, "Task A"))
heapq.heappush(heap, (1, "Task B"))
priority, task = heapq.heappop(heap)

from itertools import count
counter = count()
# When payloads cannot be compared:
heapq.heappush(heap, (priority, next(counter), payload))
```

Use consistent tuple shapes within the same heap; the final line illustrates a separate heap design. Negated numeric priorities work on older Python versions as well. Tuples break priority ties lexicographically, so use a unique counter for incomparable payloads.

## 17. Linked lists

<!-- COMPONENT: LinkedListDiagram
Type: static SVG. Head points to node 10 → 20 → 30 → None. Each node has value and next fields. Optional reversal animation is not required.
-->

```python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

head = ListNode(10)
head.next = ListNode(20)
head.next.next = ListNode(30)

current = head
while current:
    print(current.val)
    current = current.next

head = ListNode(5, head)  # insert at front

dummy = ListNode()
tail = dummy
for num in nums:
    tail.next = ListNode(num)
    tail = tail.next
head = dummy.next
```

### Reverse and find middle

```python
def reverse_list(head):
    prev = None
    current = head
    while current:
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node
    return prev

def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow
```

Both take O(n) time and O(1) auxiliary space. **Remember:** save a reference before overwriting a link if you still need the rest of the list.

## 18. Trees

```python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

root = TreeNode(1, TreeNode(2), TreeNode(3))
```

<!-- COMPONENT: TreeTraversalDiagram
Type: static tree with traversal table, optionally highlight nodes sequentially.
Tree: 1 root; left 2, right 3; 2 has children 4,5. Preorder [1,2,4,5,3]; inorder [4,2,5,1,3]; postorder [4,5,2,3,1]; level order [1,2,3,4,5].
-->

```python
def preorder(node):
    if not node:
        return
    print(node.val)
    preorder(node.left)
    preorder(node.right)

def inorder(node):
    if not node:
        return
    inorder(node.left)
    print(node.val)
    inorder(node.right)

def postorder(node):
    if not node:
        return
    postorder(node.left)
    postorder(node.right)
    print(node.val)

class Node:
    def __init__(self, val=0, children=None):
        self.val = val
        self.children = [] if children is None else children

def max_depth(root):
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
```

Time O(n), recursive space O(h) where h is tree height. Solve left, solve right, combine.

## 19. Graphs

<!-- COMPONENT: GraphRepresentationDiagram
Type: static undirected diamond graph. Vertices 0,1,2,3; edges 0-1,0-2,1-3,2-3. Show adjacency list 0:[1,2],1:[0,3],2:[0,3],3:[1,2] alongside the graph.
-->

```python
from collections import defaultdict
graph = defaultdict(list)
edges = [(0,1), (0,2), (1,3), (2,3)]
for u, v in edges:
    graph[u].append(v)
    graph[v].append(u)  # omit for directed graph

# Weighted graph
weighted = defaultdict(list)
for u, v, weight in weighted_edges:
    weighted[u].append((v, weight))
    weighted[v].append((u, weight))

# Adjacency matrix
matrix = [[0] * n for _ in range(n)]
for u, v in edges:
    matrix[u][v] = matrix[v][u] = 1
```

| Property | Adjacency list | Adjacency matrix |
|---|---|---|
| Space | O(V + E) | O(V²) |
| Iterate neighbours | O(degree) | O(V) |
| Edge lookup | O(degree) with lists | O(1) |
| Best for | Sparse graphs | Dense graphs |

Set-backed neighbours give average O(1) edge lookup. Default to adjacency lists unless the problem suggests otherwise.

## 20. Matrices (2D arrays)

```python
rows, cols = 3, 4
matrix = [[0] * cols for _ in range(rows)]
# Wrong: matrix = [[0] * cols] * rows

rows = len(matrix)
cols = len(matrix[0]) if matrix else 0
for r in range(rows):
    for c in range(cols):
        print(matrix[r][c])
```

### Neighbours

<!-- COMPONENT: MatrixNeighboursDiagram
Type: static 3×3 grid, highlight centre and four orthogonal neighbours. Arrows labelled (-1,0), (1,0), (0,-1), (0,1). Optional toggle to eight directions adds diagonals. Row increases downwards; column increases rightwards.
-->

```python
directions = [(-1,0), (1,0), (0,-1), (0,1)]
for dr, dc in directions:
    nr, nc = r + dr, c + dc
    if 0 <= nr < rows and 0 <= nc < cols:
        print(matrix[nr][nc])

# Eight directions
directions = [(dr, dc) for dr in [-1,0,1]
              for dc in [-1,0,1] if (dr,dc) != (0,0)]

# Transpose and rotate 90 degrees clockwise
transposed = [list(row) for row in zip(*matrix)]
rotated = [list(row) for row in zip(*matrix[::-1])]
```

**Remember:** a grid is often a graph disguised as a matrix. Initialise each mutable row independently.

---

# Part 3: Python's DSA toolkit

The standard library eliminates a great deal of boilerplate. Know when to use each tool as well as its syntax.

## 21. `collections.Counter`

```python
from collections import Counter
freq = Counter([1, 1, 1, 2, 2, 3])
freq[1]             # 3
freq[999]           # 0
freq.most_common()  # [(1,3),(2,2),(3,1)]
freq.most_common(2) # [(1,3),(2,2)]
freq[1] += 1
freq[2] -= 1
Counter("banana")  # {'a':3,'n':2,'b':1}

a = Counter("aabbc")
b = Counter("ab")
a - b  # {'a':1,'b':1,'c':1}
a + b  # {'a':3,'b':3,'c':1}

def top_k_frequent(nums, k):
    return [num for num, frequency in Counter(nums).most_common(k)]
```

Counter returns zero for missing keys. Subtraction with `-` drops non-positive counts, whereas `subtract()` retains them. Building a counter takes average O(n) time and O(u) space for u unique values. Top-k retrieval commonly uses a heap, O(u log k) for 1 < k < u.

**Remember:** occurrences, duplicates, anagrams and frequency rankings suggest Counter.

## 22. `collections.defaultdict`

```python
from collections import defaultdict
freq = defaultdict(int)
freq['apple'] += 1

defaultdict(int)   # default 0
defaultdict(list)  # default []
defaultdict(set)   # default set()
defaultdict(dict)  # default {}
defaultdict(bool)  # default False

def group_anagrams(words):
    groups = defaultdict(list)
    for word in words:
        groups[''.join(sorted(word))].append(word)
    return list(groups.values())

graph = defaultdict(list)
for u, v in edges:
    graph[u].append(v)

distance = defaultdict(lambda: float('inf'))
```

Accessing a missing key with square brackets inserts its default. `get()` does not invoke the default factory. Counter counts; defaultdict initialises.

## 23. `collections.deque`

```python
from collections import deque
q = deque([1,2,3])
q.append(4)
q.appendleft(0)
q.pop()
q.popleft()

q = deque(maxlen=3)
for x in [1,2,3,4]:
    q.append(x)
# deque([2,3,4])

q = deque([1,2,3,4])
q.rotate(1)   # deque([4,1,2,3])
q.rotate(-1)  # deque([1,2,3,4])
```

A bounded deque discards items from the opposite end when full. Rotation cost depends on the distance. Use list for random access or a stack, deque for efficient end operations and heapq for priority-based removal.

## 24. `heapq`

```python
import heapq
nums = [5,1,9,3,7]
heapq.nlargest(3, nums)  # [9,7,5]
heapq.nsmallest(3, nums) # [1,3,5]

heapq.heappushpop(heap, value) # push then remove smallest
heapq.heapreplace(heap, value) # remove old smallest then push; nonempty heap

list(heapq.merge([1,3,5], [2,4,6])) # [1,2,3,4,5,6]
```

`merge` returns a lazy iterator. `heappushpop` and `heapreplace` are not interchangeable.

### Kth largest element

```python
def find_kth_largest(nums, k):
    heap = []
    for num in nums:
        heapq.heappush(heap, num)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]
```

For valid k, the heap retains the k largest values, so its minimum is the kth largest. Time O(n log(k+1)); space O(k).

## 25. `bisect`

Binary search for insertion boundaries in sorted sequences.

```python
from bisect import bisect_left, bisect_right, insort
nums = [1,2,2,2,4,5]
bisect_left(nums, 2)  # 1
bisect_right(nums, 2) # 4

i = bisect_left(nums, target)
exists = i < len(nums) and nums[i] == target
count = bisect_right(nums, target) - bisect_left(nums, target)

nums = [1,3,5]
insort(nums, 4) # [1,3,4,5]
```

<!-- COMPONENT: BisectBoundaryExplorer
Type: interactive slider (integer target 0–6, default 2).
Array [1,2,2,2,4,5]. Draw cell indices and boundary gaps including gap after last element. Blue marker at number of elements < target (left); teal marker at number <= target (right). Highlight equal cells; show both insertion indices and right-left count. If both boundaries coincide, offset labels vertically. Recompute on slider change.
Acceptance: target 2 -> left 1/right 4/count 3; 3 -> 4/4/0; 0 -> 0/0/0; 6 -> 6/6/0.
-->

`bisect_left` locates the first position before equal values; `bisect_right` locates the position after them. Both are O(log n). `insort` is O(n) due to list shifting. Bisect finds a boundary, not necessarily a match.

## 26. `itertools`

```python
from itertools import (
    permutations, combinations, combinations_with_replacement,
    product, accumulate, chain, count, repeat, pairwise
)
list(permutations([1,2,3], 2))
# [(1,2),(1,3),(2,1),(2,3),(3,1),(3,2)]
list(combinations([1,2,3], 2))
# [(1,2),(1,3),(2,3)]
list(combinations_with_replacement([1,2], 2))
# [(1,1),(1,2),(2,2)]
list(product([1,2], ['a','b']))
# [(1,'a'),(1,'b'),(2,'a'),(2,'b')]
list(product([0,1], repeat=3))  # all 8 binary sequences
list(accumulate([1,2,3,4]))   # [1,3,6,10]
list(accumulate([1,2,3,4], initial=0)) # [0,1,3,6,10]
list(chain([1,2], [3,4]))     # [1,2,3,4]
counter = count(10)
next(counter) # 10
next(counter) # 11
list(repeat(0,5)) # [0,0,0,0,0]
list(pairwise([1,2,3])) # [(1,2),(2,3)]
```

Permutations care about order; combinations do not. Most itertools results are lazy iterators; never materialise an infinite iterator. These tools cannot eliminate the exponential or factorial cost of generating every possible result.

## 27. `functools`

```python
from functools import cache, lru_cache, reduce
from operator import xor

@cache
def fib(n):
    if n <= 1:
        return n
    return fib(n-1) + fib(n-2)

@lru_cache(maxsize=None)
def state_sum(state):
    return sum(state)

state_sum((1,2,3)) # valid; a list is unhashable
reduce(lambda a,b: a*b, [1,2,3,4], 1) # 24
reduce(xor, nums, 0)
```

`cache` and unbounded `lru_cache` memoise results for hashable arguments. Cached Fibonacci takes O(n) arithmetic operations and O(n) cached states. Prefer defining cached helpers inside a solution method so results do not leak between test cases. If recursive calls solve the same state repeatedly, cache them.

## 28. `math`

```python
import math
math.gcd(12,18)     # 6
math.lcm(12,18)     # 36
math.ceil(3.2)      # 4
math.floor(3.8)     # 3
math.sqrt(16)      # 4.0
math.isqrt(17)      # 4
math.factorial(5)   # 120
math.comb(5,2)      # 10
math.perm(5,2)      # 20
math.prod([2,3,4]) # 24
math.log2(8)       # 3.0
minimum = float('inf')
maximum = float('-inf')

# Ceiling division (b > 0)
answer = (a + b - 1) // b
# General nonzero integer b
answer = -(-a // b)

root = math.isqrt(n)
is_square = root * root == n
MOD = 10**9 + 7
answer = pow(base, exponent, MOD)
```

`isqrt` avoids floating-point precision problems. Three-argument `pow` is efficient for modular exponentiation with non-negative integer exponents.

```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, math.isqrt(n)+1):
        if n % i == 0:
            return False
    return True
```

Trial division takes O(√n) arithmetic operations.

## 29. Essential built-in functions

| Function | Example | Result |
|---|---|---|
| `len` | `len([1,2,3])` | 3 |
| `sum` | `sum([1,2,3])` | 6 |
| `min` | `min([3,1,2])` | 1 |
| `max` | `max([3,1,2])` | 3 |
| `abs` | `abs(-5)` | 5 |
| `round` | `round(3.14,1)` | 3.1 |
| `divmod` | `divmod(17,5)` | `(3,2)` |
| `any` | `any([False,True])` | True |
| `all` | `all([True,False])` | False |
| `pow` | `pow(2,3)` | 8 |
| `sorted` | `sorted([3,1,2])` | `[1,2,3]` |

```python
any(x < 0 for x in nums)
all(x > 0 for x in nums)
any([]) # False
all([]) # True
max(freq, key=freq.get) # key with maximum value
max(range(len(nums)), key=lambda i: nums[i]) # index of maximum, nonempty
min([], default=0) # 0
max([], default=-1) # -1
```

`any` and `all` short-circuit. Empty `min`/`max` without a default raise ValueError. Python `round` uses ties-to-even for exact halfway values.

## 30. Iteration utilities

```python
for i, num in enumerate(nums):
    print(i, num)
for i, num in enumerate(nums, start=1):
    print(i, num)
for name, value in zip(names, values):
    print(name, value)
mapping = dict(zip(names, values))
list(zip([1,2,3], [4,5])) # [(1,4),(2,5)]

from itertools import pairwise
for a, b in pairwise(nums):
    print(a,b)
for i in range(1,len(nums)):
    a,b = nums[i-1],nums[i]
for num in reversed(nums):
    print(num)
list(map(int, ['1','2','3']))
list(filter(lambda x: x > 0, nums))
[int(x) for x in strings]
[x for x in nums if x > 0]
```

`zip` stops at the shortest iterable by default (`strict=True` can enforce equal length). `reversed` returns an iterator. If you need both index and value, use enumerate.

## 31. Sorting

```python
nums = [3,1,2]
result = sorted(nums) # new list
nums.sort()          # modifies list, returns None
nums.sort(reverse=True)
words.sort(key=len)
nums.sort(key=abs)
intervals.sort(key=lambda x: x[1])
people = [('John',25),('Alice',30),('Bob',25)]
people.sort(key=lambda x: (x[1],x[0]))
# [('Bob',25),('John',25),('Alice',30)]
sorted(freq.items(), key=lambda x: x[1], reverse=True)
```

`sorted` accepts an iterable, `.sort()` only a list. Python sorting is stable and adaptive; worst-case time O(n log n), best case O(n). In-place sort may still use O(n) temporary memory.

### Custom comparator

```python
from functools import cmp_to_key

def compare(a,b):
    if a+b > b+a:
        return -1
    if a+b < b+a:
        return 1
    return 0

nums = ['3','30','34','5','9']
nums.sort(key=cmp_to_key(compare))
result = ''.join(nums) # '9534330'
```

Negative means a precedes b, positive means b precedes a, zero means equivalent ordering. Stability preserves original order among equal keys.

## 32. Character manipulation

```python
ord('a') # 97
ord('A') # 65
ord('0') # 48
chr(97)  # 'a'
ord('c') - ord('a') # 2
chr(ord('a')+2)   # 'c'
freq = [0]*26
for char in s:
    freq[ord(char)-ord('a')] += 1

def shift(char,k):
    return chr(ord('a') + (ord(char)-ord('a')+k)%26)
shift('z',1) # 'a'
ord('7') - ord('0') # 7
int('7') # 7
```

<!-- COMPONENT: AlphabetIndexDiagram
Type: static responsive grid, a–z paired with indices 0–25. Label as lowercase English alphabet only, not general Unicode.
-->

`ord` and `chr` operate on Unicode code points. The 26-element frequency array assumes only lowercase English letters.

## 33. Bitwise operations

| Operator | Meaning | Example |
|---|---|---|
| `&` | AND | `5 & 3 = 1` |
| `\|` | OR | `5 \| 3 = 7` |
| `^` | XOR | `5 ^ 3 = 6` |
| `~` | NOT | `~5 = -6` |
| `<<` | Left shift | `5 << 1 = 10` |
| `>>` | Right shift | `5 >> 1 = 2` |

<!-- COMPONENT: BitwiseCalculator
Type: interactive. Two integer sliders 0–15 defaults A=5, B=3; segmented AND/OR/XOR selector defaults AND. Render rows A, B, Result as exactly four bits, most significant first, with decimal values. Highlight set bits and compute result immediately. Include operation expression. Acceptance: 5&3=1 (0001), 5|3=7 (0111), 5^3=6 (0110); zero and 15 endpoints work. Use small bounded integers so JavaScript 32-bit operators are safe.
-->

```python
n & 1              # odd?
(n >> i) & 1       # check ith bit
n | (1 << i)       # set bit
n & ~(1 << i)      # clear bit
n ^ (1 << i)       # toggle bit
n & (n - 1)        # remove lowest set bit
n & -n             # isolate lowest set bit
n > 0 and (n & (n-1)) == 0 # power of two
(13).bit_count()   # 3
bin(13)            # '0b1101'

def single_number(nums):
    result = 0
    for num in nums:
        result ^= num
    return result
```

XOR cancels identical pairs (`x ^ x == 0`, `x ^ 0 == x`). The single-number solution assumes all other values occur exactly twice.

```python
def subsets_bitmask(nums):
    result = []
    n = len(nums)
    for mask in range(1 << n):
        result.append([nums[i] for i in range(n) if mask & (1 << i)])
    return result
```

Time and output space O(n × 2ⁿ). Python integers have no fixed bit width; simulate unsigned 32-bit operations with `MASK = (1 << 32) - 1` and `(~n) & MASK` when required.

---

# Part 4: Essential DSA algorithm templates

Memorise the structure, not the exact answer. Adapt invariants, boundaries and state transitions to each problem.

## 34. Two pointers

<!-- COMPONENT: TwoPointersWalkthrough
Type: stepper with Previous/Next, step count and explanation.
Array [1,2,4,7,10,12], target 12. States (left,right,sum): (0,5,13) too large, move right; (0,4,11) too small, move left; (1,4,12) found. Mark L/R separately with labels. Disable Previous/Next at respective boundaries. Keep array fixed. Reset optional.
-->

```python
def two_sum_sorted(nums, target):
    left, right = 0, len(nums)-1
    while left < right:
        total = nums[left]+nums[right]
        if total == target:
            return [left,right]
        if total < target:
            left += 1
        else:
            right -= 1
    return []

def remove_duplicates(nums):
    if not nums:
        return 0
    slow = 1
    for fast in range(1,len(nums)):
        if nums[fast] != nums[slow-1]:
            nums[slow] = nums[fast]
            slow += 1
    return slow
```

Both examples assume sorted arrays, take O(n) time and O(1) auxiliary space. Opposite-direction pointers search pairs; same-direction pointers compact arrays in place.

**Recognition:** sorted arrays, palindromes, pairs, in-place rearrangement.

## 35. Sliding window

A window maintains a contiguous region while reusing computations from overlapping regions.

<!-- COMPONENT: SlidingWindowExplorer
Type: interactive slider for start index 0–3, default 0.
Array [2,1,5,1,3,2], k=3. Highlight current 3 cells. Window sums [8,7,9,6]; running maximum [8,8,9,9]. At step 0 explain initial sum; otherwise show removed value at start-1 and added value at start+2. Show start index, current sum, best so far. Acceptance at start=2: sum 9, best 9; start=3: sum 6, best 9. Compute sums from input rather than duplicating state if convenient.
-->

### Fixed-size window

```python
def max_window_sum(nums,k):
    if k <= 0 or k > len(nums):
        raise ValueError('Invalid window size')
    window = sum(nums[i] for i in range(k))
    best = window
    for right in range(k,len(nums)):
        window += nums[right] - nums[right-k]
        best = max(best,window)
    return best
```

Time O(n), auxiliary space O(1). Using `sum(nums[:k])` instead would allocate an O(k) slice.

### Variable-size window

```python
def longest_unique_substring(s):
    seen = set()
    left = best = 0
    for right,char in enumerate(s):
        while char in seen:
            seen.remove(s[left])
            left += 1
        seen.add(char)
        best = max(best,right-left+1)
    return best
```

Average O(n) time, O(u) space for maximum distinct characters in a window. Generic pattern: expand right, shrink left while invalid, update answer. Requires a suitable window invariant; not every subarray problem supports sliding windows (negative numbers can break sum monotonicity).

## 36. Prefix sums

<!-- COMPONENT: PrefixSumDiagram
Type: static diagram, optional range controls.
Array [3,1,4,2,5], prefix [0,3,4,8,10,15]. Highlight inclusive original indices 1..3 and prefix endpoints 1,4. Show 1+4+2=7 and prefix[4]-prefix[1]=10-3=7. Optional left/right sliders enforce 0<=left<=right<5.
-->

```python
from itertools import accumulate
prefix = [0]
for num in nums:
    prefix.append(prefix[-1]+num)
prefix = list(accumulate(nums,initial=0))
# Inclusive [left,right]
total = prefix[right+1]-prefix[left]
```

O(n) preprocessing and space, O(1) query.

### Count subarrays with sum k

```python
def subarray_sum(nums,k):
    freq = {0:1}
    prefix = answer = 0
    for num in nums:
        prefix += num
        answer += freq.get(prefix-k,0)
        freq[prefix] = freq.get(prefix,0)+1
    return answer
```

An earlier prefix of `prefix-k` means the intervening subarray sums to k. Average O(n) time and O(n) space, including negative numbers.

### 2D prefix sums

```python
def build_prefix(matrix):
    rows = len(matrix)
    cols = len(matrix[0]) if rows else 0
    prefix = [[0]*(cols+1) for _ in range(rows+1)]
    for r in range(rows):
        for c in range(cols):
            prefix[r+1][c+1] = (matrix[r][c] + prefix[r][c+1]
                                + prefix[r+1][c] - prefix[r][c])
    return prefix

def region_sum(prefix,r1,c1,r2,c2):
    return (prefix[r2+1][c2+1] - prefix[r1][c2+1]
            - prefix[r2+1][c1] + prefix[r1][c1])
```

The final addition restores the doubly subtracted region. O(rows × cols) construction, O(1) rectangular query.

## 37. Binary search

<!-- COMPONENT: BinarySearchWalkthrough
Type: stepper. Array [1,3,5,7,9,11,13,15], target 13. States (left,right,mid): (0,7,3) value 7 too small; (4,7,5) value 11 too small; (6,7,6) value 13 found. Show bounds and mid, fade discarded cells, distinct pointer labels, previous/next buttons and step counter. Disable buttons at ends.
-->

```python
def binary_search(nums,target):
    left,right = 0,len(nums)-1
    while left <= right:
        mid = (left+right)//2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid+1
        else:
            right = mid-1
    return -1

def lower_bound(nums,target):
    left,right = 0,len(nums)
    while left < right:
        mid = (left+right)//2
        if nums[mid] < target:
            left = mid+1
        else:
            right = mid
    return left

def upper_bound(nums,target):
    left,right = 0,len(nums)
    while left < right:
        mid = (left+right)//2
        if nums[mid] <= target:
            left = mid+1
        else:
            right = mid
    return left
```

O(log n) time and O(1) space. Lower bound finds first >= target, upper bound first > target.

### Binary search on the answer

<!-- COMPONENT: MonotonicFeasibilityDiagram
Type: static row of candidate values 1–8 with false for 1–4, true for 5–8. Label first feasible value 5. Use explicit true/false text or symbols in addition to colour.
-->

```python
def minimum_feasible(low, high, feasible):
    # high must be feasible; false values precede true values
    while low < high:
        mid = (low+high)//2
        if feasible(mid):
            high = mid
        else:
            low = mid+1
    return low

def min_eating_speed(piles,hours):
    def feasible(speed):
        return sum((pile+speed-1)//speed for pile in piles) <= hours
    return minimum_feasible(1,max(piles),feasible)
```

Assumes nonempty positive piles and enough hours. O(n log(M+1)) for largest pile M. Binary search needs monotonic feasibility, not necessarily a literal sorted array.

## 38. Recursion

```python
def factorial(n):
    if n <= 1:
        return 1
    return n*factorial(n-1)
```

<!-- COMPONENT: RecursionStackDiagram
Type: static two-column diagram or optional stepper. Calls descend factorial(4), factorial(3), factorial(2), factorial(1). Base 1; unwind 2×1=2, 3×2=6, 4×6=24. Show call and return directions; do not confuse pending expression with evaluated value.
-->

```python
def traverse(nums,i=0):
    if i == len(nums):
        return
    print(nums[i])
    traverse(nums,i+1)

def sum_array(nums,i=0):
    if i == len(nums):
        return 0
    return nums[i]+sum_array(nums,i+1)

def divide_and_conquer(left,right):
    # structural template for nonempty ranges
    if left == right:
        return process(left)
    mid = (left+right)//2
    a = divide_and_conquer(left,mid)
    b = divide_and_conquer(mid+1,right)
    return combine(a,b)
```

Every recursive function needs a base case and progress toward it. Solve a small piece and trust the recursive calls to solve the rest. Factorial assumes n is a non-negative integer.

## 39. Backtracking

Choose, explore, undo.

<!-- COMPONENT: BacktrackingDecisionTree
Type: static decision tree, optional step highlighting. Root []; level 1 include 1 -> [1], skip 1 -> []; level 2 include/skip 2 yields [1,2], [1], [2], []. Label decision edges and complete subsets. Explain returning to previous state.
-->

```python
def subsets(nums):
    result,path = [],[]
    def backtrack(start):
        result.append(path.copy())
        for i in range(start,len(nums)):
            path.append(nums[i])
            backtrack(i+1)
            path.pop()
    backtrack(0)
    return result

def permute(nums):
    result,path = [],[]
    used = [False]*len(nums)
    def backtrack():
        if len(path) == len(nums):
            result.append(path.copy())
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False
    backtrack()
    return result

def combine(n,k):
    result,path = [],[]
    def backtrack(start):
        if len(path) == k:
            result.append(path.copy())
            return
        needed = k-len(path)
        for num in range(start,n-needed+2):
            path.append(num)
            backtrack(num+1)
            path.pop()
    backtrack(1)
    return result
```

Permutations assume distinct values; combinations assume 0 <= k <= n. Subsets take O(n × 2ⁿ) time and output space; permutations O(n × n!) time and output space. Working state is O(n).

For duplicate subset/combination choices, sort and skip equal values at the same recursion level:

```python
nums.sort()
for i in range(start,len(nums)):
    if i > start and nums[i] == nums[i-1]:
        continue
    # explore choice
```

Always store `path.copy()` rather than the mutable `path` itself. Recognition: generate all possibilities, arrangements and constrained choices.

## 40. Depth-first search (DFS)

```python
def dfs(graph,start):
    visited,order = set(),[]
    def visit(node):
        visited.add(node)
        order.append(node)
        for neighbour in graph.get(node,[]):
            if neighbour not in visited:
                visit(neighbour)
    visit(start)
    return order

def dfs_iterative(graph,start):
    stack,visited,order = [start],{start},[]
    while stack:
        node = stack.pop()
        order.append(node)
        for neighbour in graph.get(node,[]):
            if neighbour not in visited:
                visited.add(neighbour)
                stack.append(neighbour)
    return order
```

Traversal order depends on neighbour ordering and stack insertion order. O(V+E) time and O(V) auxiliary space on adjacency-list graphs.

### Grid DFS

```python
def num_islands(grid):
    if not grid:
        return 0
    rows,cols = len(grid),len(grid[0])
    count = 0
    def dfs(r,c):
        if not (0 <= r < rows and 0 <= c < cols and grid[r][c]=='1'):
            return
        grid[r][c] = '0'
        dfs(r+1,c)
        dfs(r-1,c)
        dfs(r,c+1)
        dfs(r,c-1)
    for r in range(rows):
        for c in range(cols):
            if grid[r][c]=='1':
                count += 1
                dfs(r,c)
    return count
```

Mutates the grid; use a visited set if this is not allowed. Recursive depth can become O(rows × cols), so use iterative DFS for large grids. Recognition: connected components, islands, reachability, cycles and trees.

## 41. Breadth-first search (BFS)

<!-- COMPONENT: TraversalExplorer
Type: interactive mode selector BFS/DFS plus integer step slider 1–7. Tree: root 1, children 2,3, grandchildren 4,5,6,7. BFS order [1,2,3,4,5,6,7]; DFS preorder [1,2,4,5,3,6,7]. Highlight visited prefix and current node separately; show visited sequence as chips. Default BFS step 3; changing mode resets step to 1. Caption explains queue vs stack. Acceptance: DFS step 4 displays 1,2,4,5; BFS step 4 displays 1,2,3,4. Ensure explicit left-first traversal.
-->

```python
from collections import deque

def bfs(graph,start):
    queue,visited,order = deque([start]),{start},[]
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbour in graph.get(node,[]):
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append(neighbour)
    return order

def shortest_path(graph,start,target):
    queue,visited = deque([(start,0)]),{start}
    while queue:
        node,distance = queue.popleft()
        if node == target:
            return distance
        for neighbour in graph.get(node,[]):
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append((neighbour,distance+1))
    return -1

def level_order(root):
    if not root:
        return []
    queue,result = deque([root]),[]
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)
    return result
```

Mark visited when enqueueing, not dequeueing. The queue length at the start of each level is fixed for the inner loop.

### Multi-source BFS

```python
queue = deque(sources)
visited = set(sources)
distance = {node:0 for node in sources}
while queue:
    node = queue.popleft()
    for neighbour in graph.get(node,[]):
        if neighbour not in visited:
            visited.add(neighbour)
            distance[neighbour] = distance[node]+1
            queue.append(neighbour)
```

O(V+E) time and O(V) auxiliary space. Recognition: shortest unweighted paths, minimum moves, levels and spreading processes.

## 42. Dynamic programming (DP)

Dynamic programming avoids recomputing overlapping subproblems. Define the state, transition, base cases, evaluation order and final answer.

### Climbing stairs: three implementations

```python
from functools import cache

def climb_stairs_top_down(n):
    @cache
    def dp(i):
        if i <= 1:
            return 1
        return dp(i-1)+dp(i-2)
    return dp(n)

def climb_stairs_bottom_up(n):
    dp = [0]*(n+1)
    dp[0] = 1
    if n >= 1:
        dp[1] = 1
    for i in range(2,n+1):
        dp[i] = dp[i-1]+dp[i-2]
    return dp[n]

def climb_stairs(n):
    prev,current = 1,1
    for _ in range(2,n+1):
        prev,current = current,prev+current
    return current
```

<!-- COMPONENT: DynamicProgrammingDiagram
Type: static DP array with optional stepper. States indices 0–6, values [1,1,2,3,5,8,13]. Show previous=5, current=8, next=13 and the addition. Optional stepper computes next from the prior two states and illustrates rolling variables. State n=0 and n=1 are both 1.
-->

All take O(n) arithmetic operations. Auxiliary space O(n), O(n) and O(1) integer variables respectively, ignoring growth of integer bit-length.

### Coin change (unbounded)

```python
def coin_change(coins,amount):
    dp = [float('inf')]*(amount+1)
    dp[0] = 0
    for value in range(1,amount+1):
        for coin in coins:
            if coin <= value:
                dp[value] = min(dp[value],dp[value-coin]+1)
    return -1 if dp[amount] == float('inf') else dp[amount]
```

Positive denominations assumed. Time O(amount × number of coins), space O(amount).

### Longest common subsequence (2D DP)

```python
def longest_common_subsequence(a,b):
    m,n = len(a),len(b)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(1,m+1):
        for j in range(1,n+1):
            if a[i-1] == b[j-1]:
                dp[i][j] = dp[i-1][j-1]+1
            else:
                dp[i][j] = max(dp[i-1][j],dp[i][j-1])
    return dp[m][n]
```

Time and space O(mn).

### 0/1 knapsack

```python
def knapsack(weights,values,capacity):
    dp = [0]*(capacity+1)
    for weight,value in zip(weights,values):
        for c in range(capacity,weight-1,-1):
            dp[c] = max(dp[c],dp[c-weight]+value)
    return dp[capacity]
```

Assumes matching weight/value lengths, positive weights and nonnegative capacity. Reverse iteration prevents reusing the current item. For unbounded knapsack with positive weights, iterate capacities forwards. Time O(number of items × capacity); space O(capacity).

| Question | Meaning |
|---|---|
| What does `dp[i]` represent? | State |
| How does it depend on smaller states? | Transition |
| Which states are already known? | Base cases |
| In what order are states computed? | Evaluation order |
| Which state contains the answer? | Final result |

Recognition: count ways, minimum cost, maximum profit, repeated decisions and overlapping subproblems.

## 43. Monotonic stack

Maintain candidates in increasing or decreasing order. Pop when the current element resolves a previously unanswered candidate.

```python
def next_greater(nums):
    result = [-1]*len(nums)
    stack = []
    for i,num in enumerate(nums):
        while stack and nums[stack[-1]] < num:
            result[stack.pop()] = num
        stack.append(i)
    return result
```

<!-- COMPONENT: MonotonicStackWalkthrough
Type: interactive previous/next stepper. Array [2,1,5,3,4]. Show processed/current cells, stack top first (values for display; actual algorithm stores indices), and output array. States after processing 0..5 elements:
0: stack=[], result=[-1,-1,-1,-1,-1], start empty.
1: stack=[2], result=[-1,-1,-1,-1,-1], push 2.
2: stack=[2,1], result=[-1,-1,-1,-1,-1], push 1.
3: stack=[5], result=[5,5,-1,-1,-1], 5 resolves 1 and 2.
4: stack=[5,3], result=[5,5,-1,-1,-1], push 3.
5: stack=[5,4], result=[5,5,-1,4,-1], 4 resolves 3; remaining have no greater element to right.
Stack arrays above are bottom-to-top; reverse for top-first visual. Distinguish pending -1 from final no-match -1 if desired. Disable navigation at boundaries.
-->

```python
def daily_temperatures(temperatures):
    result = [0]*len(temperatures)
    stack = []
    for i,temp in enumerate(temperatures):
        while stack and temperatures[stack[-1]] < temp:
            previous = stack.pop()
            result[previous] = i-previous
        stack.append(i)
    return result
```

Each index is pushed and popped at most once. Time O(n), space O(n).

| Requirement (left-to-right traversal) | Pop condition |
|---|---|
| Next strictly greater | `nums[stack[-1]] < num` |
| Next greater or equal | `nums[stack[-1]] <= num` |
| Next strictly smaller | `nums[stack[-1]] > num` |
| Next smaller or equal | `nums[stack[-1]] >= num` |

Recognition: next greater/smaller, daily temperatures, stock span, histogram boundaries.

## 44. Monotonic queue

Maintain useful candidates for a moving window, dropping expired indices at the front and inferior candidates at the back.

```python
from collections import deque

def max_sliding_window(nums,k):
    if not nums or k <= 0 or k > len(nums):
        return []
    queue,result = deque(),[]
    for i,num in enumerate(nums):
        while queue and queue[0] <= i-k:
            queue.popleft()
        while queue and nums[queue[-1]] <= num:
            queue.pop()
        queue.append(i)
        if i >= k-1:
            result.append(nums[queue[0]])
    return result

max_sliding_window([1,3,-1,-3,5,3,6,7],3)
# [3,3,5,5,6,7]
```

Time O(n), auxiliary space O(k), excluding output. A newer larger value makes smaller earlier values irrelevant to any future window that contains it. Store indices so you can identify expiry.

## 45. Union-Find (Disjoint Set Union)

Find returns a group's representative; union merges two groups.

<!-- COMPONENT: UnionFindDiagram
Type: static illustration. Group A root 0 with children 1,2; group B root 3 with child 4. Label union(2,4) and illustrate merging groups (attach root 3 under root 0 by size). Optional toggle before/after. Distinguish logical connectivity from original graph edges.
-->

```python
class UnionFind:
    def __init__(self,n):
        self.parent = list(range(n))
        self.size = [1]*n
        self.components = n

    def find(self,x):
        while x != self.parent[x]:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self,a,b):
        root_a,root_b = self.find(a),self.find(b)
        if root_a == root_b:
            return False
        if self.size[root_a] < self.size[root_b]:
            root_a,root_b = root_b,root_a
        self.parent[root_b] = root_a
        self.size[root_a] += self.size[root_b]
        self.components -= 1
        return True

    def connected(self,a,b):
        return self.find(a) == self.find(b)

uf = UnionFind(5)
uf.union(0,1)
uf.union(1,2)
uf.connected(0,2) # True
uf.connected(0,4) # False
uf.components # 3
```

### Detect a redundant undirected edge

```python
def find_redundant_connection(edges):
    if not edges:
        return []
    n = max(max(u,v) for u,v in edges)
    uf = UnionFind(n+1)
    for u,v in edges:
        if not uf.union(u,v):
            return [u,v]
    return []
```

Assumes nonnegative integer labels and the usual single-redundant-edge problem. Path compression by halving plus union by size gives amortised O(α(n)) per operation; effectively constant in practice. Space O(n).

Recognition: connected components, dynamic connectivity, redundant connections, accounts merge, minimum spanning trees.

## 46. Topological sorting

Order vertices of a directed acyclic graph so that every prerequisite comes before its dependants.

<!-- COMPONENT: TopologicalSortDiagram
Type: static directed graph A→B, B→C, B→D, C→E, D→E. Show two valid orders A,B,C,D,E and A,B,D,C,E. Arrowheads must be visible; distinguish prerequisites from undirected edges.
-->

### Kahn's algorithm (BFS)

```python
from collections import deque

def topological_sort(n,edges):
    graph = [[] for _ in range(n)]
    indegree = [0]*n
    for u,v in edges:
        graph[u].append(v)
        indegree[v] += 1
    queue = deque(i for i in range(n) if indegree[i]==0)
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbour in graph[node]:
            indegree[neighbour] -= 1
            if indegree[neighbour]==0:
                queue.append(neighbour)
    return order if len(order)==n else []
```

### DFS approach

```python
def topological_sort_dfs(n,graph):
    state = [0]*n # 0 unvisited, 1 visiting, 2 processed
    order = []
    def dfs(node):
        if state[node]==1:
            return False
        if state[node]==2:
            return True
        state[node] = 1
        for neighbour in graph[node]:
            if not dfs(neighbour):
                return False
        state[node] = 2
        order.append(node)
        return True
    for node in range(n):
        if not dfs(node):
            return []
    return order[::-1]
```

Both take O(V+E) time and O(V) auxiliary space excluding graph storage. A cycle prevents a valid topological ordering. Recognition: prerequisites, build order, course schedules and directed dependencies.

## 47. Shortest path: Dijkstra's algorithm

Process the vertex with the smallest known tentative distance using a min-heap. Requires nonnegative edge weights.

<!-- COMPONENT: DijkstraPathDiagram
Type: static weighted graph: A-B weight 2, B-D weight 8, A-C weight 3, C-D weight 2. Highlight A-C-D (cost 5) vs A-B-D (cost 10). Show costs explicitly. No requirement to animate; optional stepper must follow distance relaxation and stale-entry logic.
-->

```python
import heapq

def dijkstra(graph,n,start):
    distance = [float('inf')]*n
    distance[start] = 0
    heap = [(0,start)]
    while heap:
        current_dist,node = heapq.heappop(heap)
        if current_dist > distance[node]:
            continue
        for neighbour,weight in graph[node]:
            new_dist = current_dist+weight
            if new_dist < distance[neighbour]:
                distance[neighbour] = new_dist
                heapq.heappush(heap,(new_dist,neighbour))
    return distance
```

Assumes integer vertices 0..n-1 and adjacency entries `(neighbour, weight)`. Python heapq has no direct decrease-key operation, so improved entries are inserted and stale entries skipped. Time O(V + E log(E+1)), commonly O((V+E) log V) for simple graphs; auxiliary space O(V+E) worst case.

| Graph type | Algorithm |
|---|---|
| Unweighted or equal positive edge costs | BFS |
| Weights 0 or 1 | 0-1 BFS |
| Nonnegative weights | Dijkstra |
| Negative weights | Bellman-Ford (detect reachable negative cycles) |
| All-pairs shortest paths | Floyd-Warshall (where appropriate) |
| Directed acyclic graph | Topological-order relaxation |

## 48. Trie (prefix tree)

A trie shares common prefixes between strings.

<!-- COMPONENT: TrieDiagram
Type: static rooted tree. Root branches c and d; c→a→r,t; d→o→g. Mark terminal nodes r,t,g as complete words. Label car, cat, dog and shared prefix ca. Use terminal symbol as well as colour.
-->

```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self,word):
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_word = True

    def search(self,word):
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_word

    def starts_with(self,prefix):
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True

trie = Trie()
trie.insert('apple')
trie.search('apple')    # True
trie.search('app')      # False
trie.starts_with('app') # True
trie.insert('app')
trie.search('app')      # True
```

Average O(L) time per insertion, search or prefix query for a word of length L. Total node space is bounded by the sum of inserted word lengths plus the root. Recognition: autocomplete, word dictionaries, shared prefixes.

## 49. Greedy algorithms

A greedy algorithm makes locally optimal choices. The important part is proving that these choices preserve global optimality.

### Interval scheduling

```python
def max_non_overlapping(intervals):
    intervals.sort(key=lambda x:x[1])
    count,end = 0,float('-inf')
    for start,finish in intervals:
        if start >= end:
            count += 1
            end = finish
    return count
```

Assumes touching endpoints are compatible. Earliest finish leaves the most room for future intervals. Time O(n log n).

### Merge intervals

```python
def merge_intervals(intervals):
    if not intervals:
        return []
    intervals.sort()
    merged = [list(intervals[0])]
    for start,end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1],end)
        else:
            merged.append([start,end])
    return merged
```

Time O(n log n), output O(n), sorting/slicing may use O(n) temporary space. The input list is reordered.

### Jump Game

```python
def can_jump(nums):
    farthest = 0
    for i,jump in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest,i+jump)
        if farthest >= len(nums)-1:
            return True
    return True
```

Assumes nonnegative jumps; the empty case is treated as trivially reachable. Time O(n), auxiliary space O(1).

### Greedy counterexample

Coins [1,3,4], amount 6: greedy selects 4+1+1 (3 coins), optimum is 3+3 (2 coins). Dynamic programming is needed for arbitrary denominations. Recognition: interval selection, scheduling, reachability and provably safe local choices.

## 50. Sorting algorithms

Use Python's built-in sorting unless the interview explicitly asks you to implement a sorting algorithm.

### Merge sort

```python
def merge_sort(nums):
    if len(nums)<=1:
        return nums[:]
    mid = len(nums)//2
    left,right = merge_sort(nums[:mid]),merge_sort(nums[mid:])
    return merge(left,right)

def merge(left,right):
    result = []
    i=j=0
    while i<len(left) and j<len(right):
        if left[i]<=right[j]:
            result.append(left[i])
            i+=1
        else:
            result.append(right[j])
            j+=1
    result.extend(left[i:])
    result.extend(right[j:])
    return result
```

Time O(n log n); peak auxiliary storage O(n).

### Randomised three-way quicksort

```python
import random

def quicksort(nums):
    def sort(left,right):
        if left>=right:
            return
        pivot = nums[random.randint(left,right)]
        lt=i=left
        gt=right
        while i<=gt:
            if nums[i]<pivot:
                nums[lt],nums[i] = nums[i],nums[lt]
                lt+=1
                i+=1
            elif nums[i]>pivot:
                nums[i],nums[gt] = nums[gt],nums[i]
                gt-=1
            else:
                i+=1
        sort(left,lt-1)
        sort(gt+1,right)
    sort(0,len(nums)-1)
    return nums
```

Expected time O(n log n), worst O(n²). Expected stack O(log n), worst O(n). Three-way partitioning helps with duplicates. Mutates the input.

### Counting sort

```python
def counting_sort(nums):
    if not nums:
        return []
    minimum,maximum = min(nums),max(nums)
    counts = [0]*(maximum-minimum+1)
    for num in nums:
        counts[num-minimum]+=1
    result = []
    for i,count in enumerate(counts):
        result.extend([i+minimum]*count)
    return result
```

For integer values in a reasonably small range k, time O(n+k), working storage O(k) for counts plus temporary output construction (up to O(n)); output O(n).

| Algorithm | Average | Worst | Stable? |
|---|---|---|---|
| Bubble sort | O(n²) | O(n²) | Yes |
| Selection sort | O(n²) | O(n²) | Usually no |
| Insertion sort | O(n²) | O(n²) | Yes |
| Merge sort | O(n log n) | O(n log n) | Yes |
| Quicksort | O(n log n) | O(n²) | Usually no |
| Heap sort | O(n log n) | O(n log n) | No |
| Counting sort | O(n+k) | O(n+k) | Can be |
| Python Timsort | O(n log n) | O(n log n) | Yes |

---

# Part 5: Python-specific interview essentials

## 51. Time and space complexity

Time complexity describes computational growth; space complexity describes memory growth.

<!-- COMPONENT: ComplexityGrowthChart
Type: responsive static SVG or chart. Plot representative functions 1, log2(n), n, n*log2(n), n^2, 2^n for n=1..10. Use distinct line styles/colours and legend. Clip curves at y=100 with explicit axis label and caption that values are illustrative, not runtime benchmarks. Optional scale toggle (linear/log) must label the changed axis. Provide text table fallback.
-->

| Complexity | Example |
|---|---|
| O(1) | List index access |
| O(log n) | Binary search |
| O(√n) | Trial-division primality |
| O(n) | Array traversal |
| O(n log n) | Comparison sorting |
| O(n²) | Compare all pairs |
| O(2ⁿ) | Include/exclude decisions |
| O(n!) | Permutation choices |

Sequential work adds; independent nested loops multiply.

```python
# O(n)
for num in nums:
    process(num)
for num in nums:
    process(num)

# O(n²)
for i in range(n):
    for j in range(n):
        process(i,j)

# O(n), despite nested loops
left = 0
for right in range(n):
    while left < right:
        left += 1
```

The final example advances left at most n times overall. This is the intuition behind sliding windows and monotonic stacks.

| Input size | Rough practical target |
|---|---|
| n ~ 10 | Factorial search may be feasible |
| n ~ 20 | O(2ⁿ) may be feasible |
| n ~ 500 | O(n³) only with permissive limits/cheap operations |
| n ~ 1,000 | O(n²) |
| n ~ 100,000 | O(n log n) or O(n) |
| n ~ 1,000,000 | O(n) or better |

These are heuristics, not guarantees; runtime overhead and operation cost matter. Returned output is often excluded from auxiliary space, but mention it separately.

```python
def double(nums):
    return [x*2 for x in nums]
```

Output O(n); additional working state O(1) under the conventional model.

## 52. Mutable versus immutable objects

Lists, dictionaries, sets, deques and most custom instances are mutable. Integers, floats, strings, booleans, tuples and frozensets are immutable (a tuple can still contain mutable objects).

<!-- COMPONENT: SharedReferenceDiagram
Type: static illustration. Names a and b have arrows pointing to one list [1,2,3,4]. Explain aliasing after b.append(4). Optional toggle showing independent copy.
-->

```python
a = [1,2,3]
b = a
b.append(4)
print(a) # [1,2,3,4]

a = 10
b = a
b += 1
print(a,b) # 10 11

def modify(nums):
    nums.append(100)

def replace(nums):
    nums = [100]

a = [1,2]
modify(a)  # a is now [1,2,100]
replace(a) # a unchanged
```

Python passes object references through assignment. Mutating a shared object is different from rebinding a local variable.

## 53. Shallow copy versus deep copy

<!-- COMPONENT: CopySemanticsDiagram
Type: static two-panel reference diagram. Shallow: names a,b point to distinct outer containers which both reference the same two inner lists [1,2] and [3,4]. Deep: separate outer AND inner lists for a,b. Optional mutate button changes b[0][0] to 99 and shows whether a changes. Include reset if interactive. Never imply deepcopy duplicates every immutable object.
-->

```python
a = [1,2,3]
b = a.copy()
b.append(4)
print(a) # [1,2,3]

a = [[1,2],[3,4]]
b = a.copy()
b[0][0] = 99
print(a) # [[99,2],[3,4]]

from copy import deepcopy
a = [[1,2],[3,4]]
b = deepcopy(a)
b[0][0] = 99
print(a) # [[1,2],[3,4]]

# Efficient integer matrix copy
copy = [row[:] for row in matrix]
# Backtracking snapshot
result.append(path[:])
```

Shallow copies duplicate the outer container, not nested mutable objects. Deepcopy recursively copies nested objects where applicable. Copying a rectangular integer matrix costs O(rows × columns).

## 54. Common Python mistakes in DSA

| Mistake | Better approach |
|---|---|
| Shared matrix rows: `[[0]*cols]*rows` | `[[0]*cols for _ in range(rows)]` |
| `nums = nums.sort()` | `nums.sort()` or `nums = sorted(nums)` |
| Repeated `queue.pop(0)` | `deque.popleft()` |
| Missing dictionary key: `freq[x] += 1` | `freq[x] = freq.get(x,0)+1` or Counter |
| Midpoint uses `/` | `(left+right)//2` |
| List membership in a loop | Build a set once |
| Boundary check `i <= len(nums)` | `0 <= i < len(nums)` |
| Using truthiness to test for missing zero | `result is None` |
| Assuming last heap entry is largest | Only root is guaranteed minimum |
| Backtracking without undo | `path.pop()` after recursive call |
| `2 ^ 3` for exponentiation | `2 ** 3` |
| `[TreeNode()]*5` | `[TreeNode() for _ in range(5)]` |

### Mutable default arguments

```python
# Wrong: same list persists between calls
def bad(path=[]):
    path.append(1)
    return path

# Correct
def good(path=None):
    if path is None:
        path = []
    path.append(1)
    return path
```

### Removing while iterating

```python
# Wrong: shifted elements may be skipped
for num in nums:
    if num < 0:
        nums.remove(num)
# Correct: build a filtered collection
nums = [num for num in nums if num>=0]
```

### `and` and `or` return operands

```python
0 or 5    # 5
3 and 7   # 7
[] or [1] # [1]
```

They do not necessarily return a Boolean. Avoid confusing negative indexing with invalid bounds: Python allows indices such as -1.

## 55. Hashability

A hashable object's hash must remain stable over its lifetime, and equal hashable objects must have equal hashes. Dictionary keys and set members must be hashable.

| Object | Hashable? |
|---|---|
| int, float, str, bool | Yes |
| Tuple of hashable values | Yes |
| Frozenset | Yes |
| List, dict, set | No |
| Tuple containing a list | No |

```python
visited = {(r,c)}
state = tuple(nums)
memo[state] = answer
seen = {frozenset([1,2,3])}

from collections import defaultdict
groups = defaultdict(list)
for word in words:
    freq = [0]*26
    for char in word:
        freq[ord(char)-ord('a')]+=1
    groups[tuple(freq)].append(word)
```

The anagram grouping assumes lowercase English letters. Convert mutable state to an appropriate immutable representation before using it as a key. Hashing a large tuple or newly constructed string is not necessarily constant-cost.

## 56. Scope: local, global and nonlocal

Python resolves names through LEGB: Local → Enclosing → Global → Built-in.

```python
def solve(nums):
    target = 10
    def check(num):
        return num == target
    return any(check(num) for num in nums)

def max_tree_value(root):
    best = float('-inf')
    def dfs(node):
        nonlocal best
        if not node:
            return
        best = max(best,node.val)
        dfs(node.left)
        dfs(node.right)
    dfs(root)
    return best
```

Use `nonlocal` when rebinding a variable in an enclosing function. Mutating a collection without rebinding its name does not require `nonlocal`.

```python
def solve():
    result = []
    def helper():
        result.append(10)
    helper()
    return result

count = 0
def increment():
    global count
    count += 1
```

Avoid global mutable state across test cases. Avoid shadowing built-ins with names such as `list`, `sum`, `max`, `str`; use `nums`, `total`, `maximum`, `text` instead.

## 57. Recursion limitations

```python
import sys
sys.getrecursionlimit()
# Typical CPython default is around 1000; environment dependent.
sys.setrecursionlimit(10000) # use cautiously
```

Increasing the recursion limit is not a guarantee of safe execution. Python does not optimise tail recursion. Balanced tree recursion uses O(log n) depth; a skewed tree may require O(n).

```python
def preorder_iterative(root):
    if not root:
        return []
    stack,result = [root],[]
    while stack:
        node = stack.pop()
        result.append(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    return result
```

For potentially deep trees and graphs, prefer an explicit stack.

## 58. Python performance

Algorithm choice matters more than clever syntax.

```python
lookup_set = set(nums)
target in lookup_set # average O(1), once built

# Avoid slicing when traversing a range
for i in range(left,right):
    process(nums[i])

maximum = max(nums) # calculate once, not inside a loop
for num in nums:
    if num == maximum:
        process(num)

total = sum(x*x for x in nums) # no intermediate list
```

Use built-in aggregations when appropriate; generators reduce memory but are not always faster. Use a heap rather than repeatedly sorting if only the extremum is needed.

### Competitive programming input

```python
n = int(input())
nums = list(map(int,input().split()))

import sys
input = sys.stdin.readline
n = int(input())
nums = list(map(int,input().split()))

# Read all tokens at once when memory permits
values = list(map(int,sys.stdin.buffer.read().split()))
```

| Avoid | Prefer |
|---|---|
| Repeated `pop(0)` | `deque.popleft()` |
| Repeated list membership | Set membership |
| Repeated full sorting | Heap |
| Repeated string concatenation | List and join |
| Repeated range sums | Prefix sums |
| Repeated recursive states | `@cache` |
| Large intermediate collections | Generators |
| Deep recursive DFS | Explicit stack |

---

# Part 6: Quick revision cheat sheets

## 59. Kotlin to Python

| Kotlin | Python |
|---|---|
| `val x = 10` / `var x = 10` | `x = 10` |
| `true`, `false`, `null` | `True`, `False`, `None` |
| `println(x)` | `print(x)` |
| `x++`, `x--` | `x += 1`, `x -= 1` |
| `a && b` | `a and b` |
| `a \|\| b` | `a or b` |
| `!a` | `not a` |
| `x == null` | `x is None` |
| `x ?: default` | `x if x is not None else default` |
| `"$name is $age"` | `f"{name} is {age}"` |
| `// comment` | `# comment` |
| `Int.MAX_VALUE` sentinel | `float('inf')` |
| `Int.MIN_VALUE` sentinel | `float('-inf')` |
| `mutableListOf<Int>()` | `[]` |
| `mutableSetOf<Int>()` | `set()` |
| `mutableMapOf<Int, Int>()` | `{}` |
| `IntArray(n)` | `[0]*n` |
| `list.size` | `len(nums)` |
| `list.add(x)` | `nums.append(x)` |
| `list.removeAt(i)` | `nums.pop(i)` |
| `list.last()` / `list.first()` | `nums[-1]` / `nums[0]` |
| `list.isEmpty()` | `not nums` |
| `list.contains(x)` | `x in nums` |
| `list.toSet()` | `set(nums)` |
| `list.toMutableList()` | `list(nums)` |
| `map.getOrDefault(k,0)` | `d.get(k,0)` |
| `map.containsKey(k)` | `k in d` |
| `map.keys` / `map.values` / `map.entries` | `d.keys()` / `d.values()` / `d.items()` |
| `Pair(a,b)` / `Triple(a,b,c)` | `(a,b)` / `(a,b,c)` |
| `nums.map { it * 2 }` | `[x*2 for x in nums]` |
| `nums.filter { it > 0 }` | `[x for x in nums if x>0]` |
| `nums.sum()` | `sum(nums)` |
| `nums.maxOrNull()` | `max(nums,default=None)` |
| `nums.minOrNull()` | `min(nums,default=None)` |
| `nums.any { it > 0 }` | `any(x>0 for x in nums)` |
| `nums.all { it > 0 }` | `all(x>0 for x in nums)` |
| `nums.distinct()` | `list(dict.fromkeys(nums))` |
| `nums.sorted()` | `sorted(nums)` |
| `nums.sortedDescending()` | `sorted(nums,reverse=True)` |
| `nums.sortedBy { it.first }` | `sorted(nums,key=lambda x:x[0])` |
| `nums.reversed()` | `nums[::-1]` |
| `nums.joinToString(",")` | `",".join(map(str,nums))` |

### Loops and functions

<!-- COMPONENT: KotlinPythonComparison
Type: responsive static two-column code layout (single column on narrow screens). Pair each Kotlin snippet below with its Python equivalent. Preserve copyability and code syntax highlighting. Do not hide either language.
-->

```kotlin
for (i in 0 until n) { println(i) }
for (i in 1..n) { println(i) }
for (i in n downTo 0) { println(i) }
for ((i,x) in nums.withIndex()) { println("$i $x") }
fun add(a: Int, b: Int): Int { return a+b }
val freq = mutableMapOf<Int,Int>()
for (x in nums) { freq[x] = freq.getOrDefault(x,0)+1 }
```

```python
for i in range(n):
    print(i)
for i in range(1,n+1):
    print(i)
for i in range(n,-1,-1):
    print(i)
for i,x in enumerate(nums):
    print(i,x)
def add(a:int,b:int)->int:
    return a+b
freq = {}
for x in nums:
    freq[x] = freq.get(x,0)+1
# Or: freq = Counter(nums)
```

Python is dynamically typed, indentation defines blocks, integers have arbitrary precision, characters are one-character strings, negative indices are supported, and list slicing creates a new list. Unlike Kotlin `val`, Python has no runtime-enforced read-only variable declaration; `typing.Final` is a static type-checker hint.

## 60. Master complexity cheat sheet

| Operation | List | Dict | Set | Deque |
|---|---|---|---|---|
| Indexed access | O(1) | — | — | O(n)* |
| Key lookup | — | O(1) | — | — |
| Membership | O(n) | O(1) | O(1) | O(n) |
| Append | O(1)** | — | — | O(1) |
| Insert front | O(n) | — | — | O(1) |
| Remove front | O(n) | — | — | O(1) |
| Remove end | O(1)** | — | — | O(1) |
| Insert key/element | — | O(1) | O(1) | — |
| Delete key/element | — | O(1) | O(1) | — |
| Iterate | O(n) | O(n) | O(n) | O(n) |
| Length | O(1) | O(1) | O(1) | O(1) |
| Copy | O(n) | O(n) | O(n) | O(n) |

*Deque indexing is O(1) near ends, O(n) in the middle. **Amortised. Dictionary/set bounds are average-case.

| Operation | Time | Additional space |
|---|---|---|
| `len(nums)` | O(1) | O(1) |
| `sum`, `min`, `max` over nums | O(n) | O(1) |
| `sorted(nums)` | O(n log n) worst case | O(n) |
| `nums[a:b]` | O(k) | O(k) |
| `nums[::-1]` | O(n) | O(n) |
| `reversed(nums)` creation | O(1) | O(1) |
| `list(reversed(nums))` | O(n) | O(n) |
| `set(nums)`, `Counter(nums)` | O(n) average | O(u) |
| `heapq.heapify(nums)` | O(n) | O(1) auxiliary |
| `heapq.heappush` / `heappop` | O(log n) amortised for list resizing | O(1) working state* |
| `bisect_left` | O(log n) | O(1) |
| `enumerate(nums)`, `zip(a,b)` creation | O(1) | O(1) |

k = slice length; u = unique elements. *Heap insertions add entries and occasional list reallocations can incur linear copying. The conventional heap bound describes heap adjustment work.

| Algorithm | Time | Auxiliary space (excluding output) |
|---|---|---|
| Two pointers | O(n) | O(1) |
| Fixed sliding window | O(n) | O(1), without slice |
| Variable sliding window | O(n) with suitable invariant | O(n) worst case |
| Prefix sum construction | O(n) | O(n) structure |
| Prefix sum query | O(1) | O(1) |
| Binary search | O(log n) | O(1) |
| DFS / BFS | O(V+E) | O(V) |
| Monotonic stack | O(n) | O(n) |
| Monotonic queue | O(n) | O(k) |
| Union-Find | O(α(n)) amortised per operation | O(n) structure |
| Topological sort | O(V+E) | O(V) |
| Dijkstra (simple graph) | O((V+E) log V) | O(V+E) |
| Merge sort | O(n log n) | O(n) |
| Quicksort | O(n log n) expected | O(log n) expected stack |
| Subsets | O(n × 2ⁿ) | O(n) working state |
| Permutations | O(n × n!) | O(n) working state |

## 61. Algorithm pattern recognition

| Problem signal | Consider |
|---|---|
| Duplicates | Set |
| Occurrences | Counter / HashMap |
| Pair sum | HashMap / Two pointers if sorted |
| Longest contiguous substring | Sliding window |
| Maximum sum of k consecutive values | Fixed sliding window |
| Count subarrays with target sum | Prefix sum + HashMap |
| Range-sum queries | Prefix sum |
| Sorted search or boundary | Binary search / Bisect |
| Minimum feasible capacity | Binary search on answer |
| K largest or smallest | Heap |
| Top K frequent | Counter + Heap |
| Matching brackets | Stack |
| Next greater or smaller | Monotonic stack |
| Maximum in every window | Monotonic queue |
| Reverse linked list | Pointer manipulation |
| Linked list cycle | Fast/slow pointers |
| All subsets, combinations, permutations | Backtracking / Bitmask where suitable |
| Reachable nodes | DFS / BFS |
| Islands | DFS / BFS / Union-Find |
| Shortest unweighted path | BFS |
| Shortest nonnegative weighted path | Dijkstra |
| Connected groups | Union-Find / DFS |
| Dependencies | Topological sort |
| Prefix matching | Trie |
| Count ways or repeated optimal states | Dynamic programming |
| Non-overlapping intervals | Greedy |
| Single unpaired integer | XOR |
| Power of two | Bit manipulation |

<!-- COMPONENT: AlgorithmDecisionTree
Type: static responsive flowchart with optional interactive yes/no navigation. Root question: what does the problem primarily involve? Ordered decision prompts and yes branches: fast lookup/counting→Set/HashMap/Counter; contiguous region→Sliding window/Prefix sum; sorted or monotonic search space→Binary search/Two pointers; repeated min/max→Heap/Monotonic queue; nodes/dependencies→DFS/BFS/Union-Find/Topological sort; all possible choices→Backtracking; repeated states and optimal decisions→DP; provably safe local choices→Greedy. No branch advances to next question; final fallback inspect constraints and alternative algorithms. Label as heuristic, not an exhaustive classifier. Optional interactive mode must offer reset and show the complete static table regardless.
-->

These are recognition heuristics, not strict rules. Constraints and invariants determine the correct approach.

## 62. Python DSA one-liners

### Arrays

```python
nums = [0]*n
nums[::-1] # reversed copy
nums.reverse() # in-place
list(dict.fromkeys(nums)) # unique preserving order
list(set(nums)) # unique, no guaranteed order
max(range(len(nums)),key=nums.__getitem__) # max index, nonempty
sum(x>0 for x in nums)
[x for x in nums if x>0]
all(a<=b for a,b in zip(nums,nums[1:]))
nums[i],nums[j] = nums[j],nums[i]
# Rotate right by k, nonempty list
k %= len(nums)
nums = nums[-k:]+nums[:-k]
```

### Strings

```python
s[::-1]
s == s[::-1]
Counter(s) == Counter(t)
list(s)
''.join(chars)
''.join(sorted(s))
s.split()
''.join(c for c in s if c.isalnum())
ord(c)-ord('a')
chr(ord('a')+i)
len(set(s))
''.join(map(str,nums))
```

### Hashmaps and sets

```python
Counter(nums)
freq[x] = freq.get(x,0)+1
groups = defaultdict(list)
{x:i for i,x in enumerate(nums)}
sorted(d.items(),key=lambda x:x[1])
max(freq,key=freq.get)
set(a) & set(b)
set(a) - set(b)
set(a) | set(b)
not set(a).isdisjoint(b)
```

### Matrices

```python
matrix = [[0]*cols for _ in range(rows)]
copy = [row[:] for row in matrix]
[x for row in matrix for x in row]
[list(row) for row in zip(*matrix)] # transpose
[list(row) for row in zip(*matrix[::-1])] # clockwise rotation
[matrix[i][i] for i in range(n)] # square main diagonal
[matrix[i][n-1-i] for i in range(n)] # secondary diagonal
0 <= r < rows and 0 <= c < cols
```

### Maths and bits

```python
float('inf')
float('-inf')
(a+b-1)//b # ceiling, b>0
(left+right)//2
n%10 # last digit, nonnegative n
n//=10
math.gcd(a,b)
math.lcm(a,b)
math.isqrt(n)
pow(a,b,MOD)
abs(a-b)
math.isqrt(n)**2 == n
n&1
n<<1
n>>1
(n>>i)&1
n|(1<<i)
n&~(1<<i)
n^(1<<i)
n.bit_count()
n&-n
n&(n-1)
n>0 and (n&(n-1))==0
```

### Sorting and searching

```python
nums.sort()
nums.sort(reverse=True)
intervals.sort(key=lambda x:x[1])
items.sort(key=lambda x:(x[0],-x[1]))
heapq.nlargest(k,nums)
heapq.nsmallest(k,nums)
bisect_left(nums,target)
bisect_right(nums,target)
bisect_right(nums,target)-bisect_left(nums,target)
```

## 63. Essential DSA imports

<!-- COMPONENT: CopyImports
Type: code block with Copy all button. Copy the exact Python source immediately below, excluding Markdown fences. Use clipboard API on explicit click, announce success only if operation succeeds, show manual-copy fallback on failure. No network access needed.
-->

```python
from collections import Counter, defaultdict, deque
from heapq import (
    heapify, heappush, heappop, heappushpop,
    heapreplace, nlargest, nsmallest
)
from bisect import bisect_left, bisect_right, insort
from functools import cache, lru_cache, reduce, cmp_to_key
from itertools import (
    accumulate, permutations, combinations,
    product, pairwise, count
)
from math import (
    gcd, lcm, ceil, floor, sqrt, isqrt,
    inf, factorial, comb, prod
)
from typing import List, Optional
from copy import deepcopy
from operator import xor
import heapq
import math
import sys
```

In actual submissions, import only what you need.

| Module | Mental association |
|---|---|
| `collections` | Specialised collections |
| `heapq` | Priority queues |
| `bisect` | Binary search boundaries |
| `itertools` | Generate possibilities |
| `functools` | Caching and function utilities |
| `math` | Mathematical operations |
| `copy` | Object copying |
| `operator` | Operator functions |
| `typing` | Type annotations |
| `sys` | Runtime configuration and input |

---

# Appendix A: Practice problems

The objective is not merely to complete 40 problems. It is to encounter the important Python constructs repeatedly until syntax recall becomes automatic.

<!-- COMPONENT: PracticeChecklist
Type: interactive grouped checklist. Use the 40 entries and IDs in the Markdown tables below as the source of truth; preserve difficulty and groups. Each item has a checkbox and optional link to its verified LeetCode problem page; if individual URLs are not available, use a link to https://leetcode.com/problemset/ instead of guessing. Show overall completed/40 and percentage, progress bar, group completed/5, completed-item strikethrough, and Copy practice progress button producing Markdown checkboxes with group headings. Optional persistence via localStorage key python-dsa-practice-v1; handle storage errors and provide reset with confirmation if persistence is added. Do not track analytics or send personal data. Acceptance: 1 checked = 2.5% (display 3% if rounded), 40 checked = 100%; toggling off updates all counts. Static tables remain fallback; avoid duplicating them visually when widget renders.
-->

### Arrays and hashing

| ID | Problem | Difficulty |
|---|---|---|
| 217 | Contains Duplicate | Easy |
| 1 | Two Sum | Easy |
| 242 | Valid Anagram | Easy |
| 49 | Group Anagrams | Medium |
| 347 | Top K Frequent Elements | Medium |

### Two pointers and sliding window

| ID | Problem | Difficulty |
|---|---|---|
| 125 | Valid Palindrome | Easy |
| 167 | Two Sum II | Medium |
| 15 | 3Sum | Medium |
| 3 | Longest Substring Without Repeating Characters | Medium |
| 209 | Minimum Size Subarray Sum | Medium |

### Stack and heap

| ID | Problem | Difficulty |
|---|---|---|
| 20 | Valid Parentheses | Easy |
| 155 | Min Stack | Medium |
| 739 | Daily Temperatures | Medium |
| 215 | Kth Largest Element in an Array | Medium |
| 239 | Sliding Window Maximum | Hard |

### Binary search and prefix sums

| ID | Problem | Difficulty |
|---|---|---|
| 704 | Binary Search | Easy |
| 35 | Search Insert Position | Easy |
| 34 | Find First and Last Position of Element in Sorted Array | Medium |
| 875 | Koko Eating Bananas | Medium |
| 560 | Subarray Sum Equals K | Medium |

### Linked lists and trees

| ID | Problem | Difficulty |
|---|---|---|
| 206 | Reverse Linked List | Easy |
| 141 | Linked List Cycle | Easy |
| 104 | Maximum Depth of Binary Tree | Easy |
| 102 | Binary Tree Level Order Traversal | Medium |
| 98 | Validate Binary Search Tree | Medium |

### Graphs

| ID | Problem | Difficulty |
|---|---|---|
| 200 | Number of Islands | Medium |
| 994 | Rotting Oranges | Medium |
| 207 | Course Schedule | Medium |
| 684 | Redundant Connection | Medium |
| 743 | Network Delay Time | Medium |

### Backtracking and dynamic programming

| ID | Problem | Difficulty |
|---|---|---|
| 78 | Subsets | Medium |
| 46 | Permutations | Medium |
| 39 | Combination Sum | Medium |
| 70 | Climbing Stairs | Easy |
| 322 | Coin Change | Medium |

### Greedy, trie and bits

| ID | Problem | Difficulty |
|---|---|---|
| 56 | Merge Intervals | Medium |
| 55 | Jump Game | Medium |
| 208 | Implement Trie | Medium |
| 136 | Single Number | Easy |
| 191 | Number of 1 Bits | Easy |

[Open LeetCode](https://leetcode.com/problemset/)

---

# Appendix B: Seven-day refresher plan

| Day | Revision | Practice |
|---|---|---|
| 1 | Syntax, lists, strings, dicts, sets | Two Sum, Valid Anagram, Contains Duplicate |
| 2 | Sorting, Counter, defaultdict, two pointers | Valid Palindrome, Group Anagrams, 3Sum |
| 3 | Sliding window, prefix sums, binary search | Longest Substring, Subarray Sum, Binary Search |
| 4 | Stack, deque, heapq, linked lists | Valid Parentheses, Daily Temperatures, Reverse Linked List |
| 5 | Trees, graphs, DFS, BFS | Maximum Depth, Number of Islands, Rotting Oranges |
| 6 | Recursion, backtracking, DP | Subsets, Permutations, Climbing Stairs, Coin Change |
| 7 | Union-Find, Trie, Dijkstra, greedy, bits | Redundant Connection, Jump Game, Single Number |

For each session, spend about 15 minutes revising syntax, 15 minutes implementing a template from memory, and 30–60 minutes solving problems. Return to the relevant section whenever you forget an operation.

---

# Appendix C: Syntax challenge

Predict the output before looking at the answers.

<!-- COMPONENT: SyntaxQuiz
Type: interactive 10-question quiz. Use code, options, correct choice and explanation from the questions/answer key below. Render code with monospace, one radio group per question, and answered count. Default unselected. Disable Check answers until all ten answered. On submission freeze selections, show correct answer and explanation per question, score out of 10, and Try again button resetting all state. Correct answers must not be visually revealed before submission. Render static answer key in a collapsed disclosure or fallback when JavaScript unavailable. Do not send quiz responses to a server. Acceptance: all correct =10, all wrong=0, reset clears score/selections, changing an answer before submission updates selection.
-->

### 1. Shared reference

```python
a = [1,2]
b = a
b.append(3)
print(a)
```

A. `[1,2]` · B. `[1,2,3]` · C. `TypeError`

### 2. Floor division

```python
print(-7//3)
```

A. `-2` · B. `-3` · C. `-2.333...`

### 3. Sorting

```python
a = [3,1,2]
print(a.sort())
```

A. `[1,2,3]` · B. `[3,1,2]` · C. `None`

### 4. Shared rows

```python
a = [[0]*2]*2
a[0][0] = 5
print(a)
```

A. `[[5,0],[0,0]]` · B. `[[5,0],[5,0]]` · C. `TypeError`

### 5. Missing Counter key

```python
from collections import Counter
c = Counter('hello')
print(c['z'])
```

A. `0` · B. `None` · C. `KeyError`

### 6. Range

```python
print(list(range(5,0,-2)))
```

A. `[5,3,1]` · B. `[5,3,1,0]` · C. `[4,2,0]`

### 7. XOR

```python
print(5^3)
```

A. `125` · B. `8` · C. `6`

### 8. Negative slice

```python
a = [1,2,3,4]
print(a[-2:])
```

A. `[1,2]` · B. `[3,4]` · C. `[2,3,4]`

### 9. Empty iterables

```python
print(all([]),any([]))
```

A. `False False` · B. `True True` · C. `True False`

### 10. Bisect boundary

```python
from bisect import bisect_right
print(bisect_right([1,2,2,3],2))
```

A. `1` · B. `2` · C. `3`

<details>
<summary>Answer key</summary>

| Question | Answer | Explanation |
|---|---|---|
| 1 | B | Assignment creates a reference to the same list. |
| 2 | B | Floor division rounds toward negative infinity. |
| 3 | C | `sort` mutates the list and returns None. |
| 4 | B | Both rows reference the same inner list. |
| 5 | A | Counter returns zero for missing keys. |
| 6 | A | Range excludes its stop even with a negative step. |
| 7 | C | 0101 XOR 0011 = 0110. |
| 8 | B | Index -2 starts at the second-last element. |
| 9 | C | No element violates all(), and none satisfies any(). |
| 10 | C | Bisect right gives the position after equal values. |

</details>

---

# Appendix D: Before submitting

The 30-second coding interview checklist:

<!-- COMPONENT: SubmissionChecklist
Type: interactive checklist using the 10 items below. Show checked count/10, strike through completed items, reset button clears all. State is session-only by default (each submission needs a fresh checklist). Acceptance: checking/unchecking changes count, reset returns to 0/10. Keep accessible native checkbox semantics.
-->

- [ ] Have I handled an empty input?
- [ ] Have I considered a single-element input?
- [ ] Have I considered duplicates and negative numbers?
- [ ] Are my loop boundaries correct?
- [ ] Am I accidentally modifying the input?
- [ ] Am I using the appropriate data structure?
- [ ] Have I introduced an expensive operation inside a loop?
- [ ] Have I considered recursion depth?
- [ ] Does my function return the expected type?
- [ ] Can I explain the time and space complexity?

---

# Final thoughts

You do not need to memorise every Python function or every algorithm implementation. You need a strong association between the problem's requirements and the tools available.

When you need fast lookup, think HashMap or Set. For frequencies, think Counter. For repeatedly finding the smallest or largest element, think Heap. For contiguous subarrays, think Sliding Window or Prefix Sum. For monotonic search spaces, think Binary Search. For connections, think DFS, BFS or Union-Find. For repeated subproblems, think Dynamic Programming. For exploring every decision, think Backtracking.

**Learn the syntax. Recognise the pattern. Understand the complexity. Practise the implementation.**

That is the foundation of becoming proficient at DSA.

<!--
===============================================================================
BLOG DEVELOPER APPENDIX — IMPLEMENTATION BRIEF (DO NOT DISPLAY TO READERS)
===============================================================================

GOAL
Reproduce all diagrams and interactive learning aids from the article at their
marked COMPONENT positions. Keep the article as the canonical Markdown source.
This file intentionally contains specifications, not executable components.
Inspect the existing website repository before choosing an implementation.

INTEGRATION
1. Determine the framework, Markdown renderer, theme tokens and existing UI
   component conventions. Do not introduce a second frontend framework.
2. Parse COMPONENT markers from source before any Markdown processing that strips
   HTML comments. Alternatively convert the markers to MDX component calls or
   the existing shortcode mechanism, keeping equivalent placement and fallback.
3. Implement reusable ArrayCells, StepperControls, TreeDiagram, GraphDiagram,
   CodeCopy, ProgressBar and Checklist primitives when appropriate. Use stable
   component IDs. Separate calculation logic from rendering and test the logic.
4. Preserve all prose, numbering, code, tables and examples. Use the existing
   site's heading/anchor rules; verify table-of-contents links work with its slug
   generator. Support GFM tables, fenced code, task lists and details disclosures.
5. No external service, API key, Python runtime, paid dependency or backend is
   necessary for these fixed-data visualisations. Use deterministic client-side
   state. Do not evaluate arbitrary user-supplied Python. Use SVG or existing
   chart components, ordinary HTML controls and CSS.
6. Keep all content responsive at 320px and above. Use horizontal scrolling for
   long code and tables, avoid clipping markers, adapt diagrams to width, use
   sufficiently large touch targets and support light/dark themes. Use explicit
   labels as well as colours. Honour prefers-reduced-motion; no autoplay required.
7. Use native controls, accessible names, visible focus, keyboard navigation,
   meaningful alt descriptions or equivalent text, and live regions for changed
   results/score. Disable controls at bounds. Never rely on colour alone.
8. Keep static fallbacks for no-JavaScript and server-rendered pages. If replacing
   static tables with interactive content, avoid duplicated visible content or
   duplicate screen-reader output. Avoid layout shifts during hydration.
9. Clipboard operations only after direct user interaction; report actual result.
   Practice checklist persistence is optional and local-only; quiz and submission
   checklist should reset normally. Do not add analytics or network requests.
10. Verify every component works; do not claim implementation until it is wired
    into the site and tested. Run the site's build, lint and tests. Check desktop
    and mobile widths, light/dark themes, keyboard operation, and print/fallback.

COMPONENT INVENTORY (all 34 placement markers)
Required interactive features (11):
- SlicePlayground — select start/stop/step, display true Python slicing.
- BisectBoundaryExplorer — target slider, two boundaries and count.
- BitwiseCalculator — two sliders and AND/OR/XOR selection.
- TwoPointersWalkthrough — three-step navigation.
- SlidingWindowExplorer — four windows, current and running best.
- BinarySearchWalkthrough — three-step navigation, discarded range.
- TraversalExplorer — BFS/DFS mode and traversal progress.
- MonotonicStackWalkthrough — six states, stack and answers.
- PracticeChecklist — 40 problems, eight groups, progress and copy.
- SyntaxQuiz — 10 questions, score, explanations, retry.
- SubmissionChecklist — 10 checks, count and reset.
Additional interactive utility (1): CopyImports — clipboard button.
Static illustrations and layout (22):
- DataStructureOverview, SetOperationsDiagram, HeapDiagram,
  LinkedListDiagram, TreeTraversalDiagram, GraphRepresentationDiagram,
  MatrixNeighboursDiagram, AlphabetIndexDiagram, PrefixSumDiagram,
  MonotonicFeasibilityDiagram, RecursionStackDiagram,
  BacktrackingDecisionTree, DynamicProgrammingDiagram, UnionFindDiagram,
  TopologicalSortDiagram, DijkstraPathDiagram, TrieDiagram,
  ComplexityGrowthChart.
Also render SharedReferenceDiagram, CopySemanticsDiagram,
KotlinPythonComparison and AlgorithmDecisionTree as static teaching aids.
Optional interaction enhancements noted in individual markers are not required.

REFERENCE IMPLEMENTATION: PYTHON SLICE SEMANTICS (TypeScript-style pseudocode)
function sliceIndices(n, start, stop, step) {
  if (!Number.isInteger(step) || step === 0) throw Error('Invalid step');
  const positive = step > 0;
  const lo = positive ? 0 : -1;
  const hi = positive ? n : n - 1;
  const clip = v => Math.min(hi, Math.max(lo, v < 0 ? v+n : v));
  const a = start === null ? (positive ? 0 : n-1) : clip(start);
  const b = stop === null ? (positive ? n : -1) : clip(stop);
  const result = [];
  for (let i = a; positive ? i < b : i > b; i += step) result.push(i);
  return result;
}
Important: omitted stop with a negative step is -1 sentinel, whereas an explicit
stop=-1 normalises to n-1. Test against Python for all allowed input combinations.

ACCEPTANCE TESTS
- Every required interactive component exists at the correct topic and responds
  to its documented controls. No placeholders are visible to readers.
- Slice and bisect boundary cases pass the tests in their markers; array output
  order is correct, including reverse slices and insertion after final index.
- Bitwise outputs match the decimal and binary forms in its marker.
- Stepper next/previous actions never exceed bounds, and state/explanation agree.
- Sliding window best-so-far never decreases when progressing forward; moving
  backwards recalculates best for that prefix, not the global best.
- BFS/DFS traversal sequence and highlighted node agree at every step.
- Monotonic stack output for [2,1,5,3,4] ends [5,5,-1,4,-1].
- Practice progress is consistent across group counts, total and copied content.
- Quiz score is correct, choices freeze on submit, retry resets all answers.
- Submission checklist resets to 0/10 and does not inherit prior submission state.
- Code copy preserves exact whitespace/newlines and reports actual success.
- No component depends on private ChatGPT UI functionality or unavailable APIs.
- Article builds, headings link correctly, code and tables remain readable,
  and no developer instructions appear in published content.

SUGGESTED HANDOFF PROMPT FOR A CODING AGENT
"Integrate this Markdown article into the existing blog. Inspect the repository
and follow its content conventions, routing, theme and component architecture.
Implement every COMPONENT marker at its exact location, including the 11 core
interactive demos/checklists, clipboard utility and static diagrams. Use the
local specifications and acceptance tests as requirements. Do not replace the
article with a shorter summary or screenshots of controls. Preserve static
fallbacks, support mobile/light/dark/keyboard use, and ensure no developer notes
are rendered. Add focused tests for the visualisation state and calculation
logic, then run the project's build and lint. Report files changed, tests run,
and any remaining limitations. Do not invent APIs or add unrelated features."

EDITORIAL NOTE
This version is a publication-oriented adaptation of the original chat article,
not a byte-for-byte transcript. All 63 numbered topics and four appendices are
retained. Some repetitive snippets are consolidated, and several edge-case and
complexity notes are clarified. The Python snippets have not been exhaustively
execution-tested. No website-specific code has been implemented or tested.
===============================================================================
-->
