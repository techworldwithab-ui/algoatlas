
const patternGuides = {
  "burst": [
    "Each time you pop a balloon, earn its value multiplied by the values of its two current neighbors. Use 1 when a neighbor is missing. Find the most coins you can earn by popping every balloon.",
    "Pick the last balloon to pop inside a range. When it pops, the balloons at the two ends of the range are still there, so its neighbors are known.",
    "Add the best score on its left, the best score on its right, and the coins from popping it last. Try every possible last balloon and keep the largest total. Solve short ranges first. An empty range earns zero.",
    "For [3, 1, 5, 8], popping 1, then 5, then 3, then 8 earns 15 + 120 + 24 + 8 = 167."
  ],
  "dfs-cycle": [
    "Given one-way edges, find whether you can follow a loop back to a vertex.",
    "Start at any unvisited vertex. Mark it active while you explore its neighbors. Mark it finished when you return.",
    "If an edge leads to an active vertex, you have found a loop. Continue from any vertices you have not visited yet."
  ],
  "multi-bfs": [
    "For each open square, find the fewest steps to any starting square. You can move up, down, left, or right around walls.",
    "Put all starting squares in one queue at distance zero.",
    "Take squares from the front. Give each open, unvisited neighbor a distance one larger and add it to the back."
  ],
  "shortest-paths": [
    "Find the cheapest route from one starting vertex to every other vertex. The cost of a route is the sum of its edge weights.",
    "Use BFS if every edge costs 1. For costs 0 and 1, put free moves at the front of the queue and cost-1 moves at the back.",
    "Use Dijkstra for other nonnegative weights and always take the cheapest pending route. With negative weights, use Bellman–Ford to retry every edge. An improvement after V − 1 passes reveals a reachable negative cycle."
  ],
  "bridges": [
    "Find the edges and vertices whose removal would split a connected part of the graph.",
    "Use DFS to record when each vertex is first reached. For each branch, track the earliest vertex it can reach without using its parent edge.",
    "If a child branch cannot reach the parent or anything earlier, its parent edge is a bridge. If it cannot reach anything earlier than the parent, removing that nonroot parent cuts the branch off. A DFS root is a cut vertex when it has at least two DFS children."
  ],
  "scc": [
    "Group directed vertices so everyone in a group can reach everyone else in that group.",
    "Run DFS and record each vertex when you finish exploring it.",
    "Reverse every edge. Start new searches in reverse finish order. Each search through still-unassigned vertices gives one group."
  ],
  "euler-path": [
    "Find a directed walk that uses every edge exactly once. Visiting the same vertex more than once is allowed.",
    "Check how many edges enter and leave each vertex. If one vertex has one extra outgoing edge, start there. For a circuit, start at any vertex with an edge.",
    "Follow and remove unused outgoing edges. At a dead end, write down that vertex and back up. Reverse what you wrote, and check that you used every edge."
  ],
  "trie": [
    "Store words so words with the same beginning share the same path. Then check a word, a prefix, or a query containing dots.",
    "Insert one letter at a time and mark the last node as the end of a word.",
    "Follow the query letters from the root. For a dot, try each child. Exact search needs the end marker. Prefix search only needs the path to exist."
  ],
  "word-search-trie": [
    "Find dictionary words by moving between neighboring cells. You may use a cell once per word.",
    "Put the dictionary in a trie. Start a search from each board cell and follow trie edges as you add letters.",
    "Stop when the trie has no matching next letter. Record words at marked ends, and unmark each cell as you back up so other paths can use it."
  ],
  "z": [
    "For every position in a string, count how many characters from there match the beginning of the string.",
    "Keep the rightmost range you already know matches the prefix. If the current position is inside it, reuse the earlier match length up to that range’s edge.",
    "Compare more characters only if the match can extend. Save the length and update the range if the match reaches farther."
  ],
  "aho": [
    "Find occurrences of several words in one text scan, including matches that overlap.",
    "Build a trie of the words. For each node, find the longest shorter ending that is also a trie path and store a link to it.",
    "Read the text one letter at a time. If an edge is missing, follow those fallback links. Report every dictionary word ending at the current position."
  ],
  "knapsack-variants": [
    "Fill a bag with the most valuable combination of items that fits its weight limit. With 0/1 you may take each item once, with bounded you have limited stock, and with unbounded you may reuse each item.",
    "Keep the best value for every capacity. At each capacity compare leaving the item out with taking it and using the best value for the space left over.",
    "Sweep from larger to smaller for 0/1 so an item cannot count twice. Sweep from smaller to larger when reuse is allowed. For bounded stock, divide the copies into bundles and treat each bundle as a 0/1 choice."
  ],
  "grid-dp": [
    "Move right or down through a grid. Depending on the mode, count ways past blocked squares or find the path with the lowest total cost.",
    "Fill the table from top left to bottom right so the cell above and the cell to the left are ready.",
    "For path counts, add the two earlier counts and give blocked cells zero. For cost, take the cheaper earlier path and add the current cell’s cost."
  ],
  "lcs-table": [
    "Find the longest sequence that appears in both strings in the same order. You may skip letters.",
    "Make a table for pairs of starting portions of the strings. When their last letters match, take the diagonal value plus one. Otherwise take the larger value above or to the left.",
    "Walk backward from the last cell. Keep each matching letter and reverse the letters you collected."
  ],
  "assignment": [
    "Assign one job to each worker so every job is used once and the total cost is as small as possible.",
    "Give each job one bit. A set bit means that job is taken. The number of set bits tells you which worker to assign next.",
    "Try every untaken job. Set its bit and update the new state if this assignment is cheaper. Read the answer when every bit is set."
  ],
  "mono-deque": [
    "Find the largest value in every window of k consecutive items.",
    "Keep candidate indices in a queue whose values decrease from front to back. Remove the front when it leaves the window.",
    "Remove smaller or equal values from the back when a newer value arrives. The front is the maximum once the window is full."
  ],
  "answer-search": [
    "Find the smallest ship capacity that delivers all packages within a deadline, in the original package order.",
    "Try a capacity by loading as many packages as fit each day. If it works, every larger capacity also works.",
    "Binary-search between the heaviest package and the sum of all weights. Keep looking lower when a capacity works."
  ],
  "difference-array": [
    "Add values across many ranges, then build the final array.",
    "For each update, add the change at the left end and subtract it just after the right end.",
    "Scan from left to right with a running sum. The running sum tells you the total change at that position."
  ],
  "window-cover": [
    "Find the shortest part of a string containing every required letter, including repeated copies.",
    "Move the right end until the window has all the required copies.",
    "Record its size, then move the left end until a required copy goes missing. Keep the shortest valid window you see."
  ],
  "tree-traversals": [
    "Read every node in a binary tree in one of three orders.",
    "Visit the left child before the right child. The difference is when you record the current node.",
    "Record it before both children for preorder, between them for inorder, or after both for postorder."
  ],
  "tree-returns": [
    "Find the longest path in a tree, or find the lowest node that is an ancestor of two targets.",
    "For the longest path, ask each child for its height. Add the two heights to check a path through the current node, but return just the taller side plus one.",
    "For a common ancestor, return a target when you find it. A node that gets a result from both children is where their paths meet."
  ],
  "linked-pointers": [
    "Reverse a linked list, or check whether a list loops and find where the loop begins.",
    "To reverse it, save the next node before changing the current arrow. Point it backward, then move to the saved node.",
    "To detect a loop, move one pointer one step and the other two. If they meet, reset one to the head and move both one step at a time. Their next meeting is the loop entrance."
  ],
  "backtrack-choices": [
    "List all subsets or all orderings. Repeated values should not produce repeated answers.",
    "Choose one value, explore what can follow it, then undo the choice before trying another.",
    "For subsets, only choose from later positions. For orderings, choose any unused position. Sort first so you can skip equal choices at the same depth."
  ],
  "queens": [
    "Place n queens on an n × n board so none can attack another.",
    "Place one queen per row. Skip a square if an earlier queen already uses its column or either diagonal.",
    "Continue to the next row after placing a queen. Remove it when you return so you can try the next square."
  ],
  "heap-top-k": [
    "Keep only the k largest numbers as values arrive.",
    "Push each value into a min-heap, which keeps the smallest of its stored values at the top.",
    "If the heap grows past k, remove that smallest value. The k values left are the answer."
  ],
  "kway": [
    "Combine several sorted lists into one sorted list.",
    "Put the first value from each list into a min-heap and remember which list it came from.",
    "Take the smallest value, add it to the output, and replace it with the next value from that same list."
  ],
  "median-heaps": [
    "Find the middle value after each number is added. If there are two middle values, average them.",
    "Keep the lower half in a max-heap and the upper half in a min-heap. Their tops are the values closest to the middle.",
    "Move a top value across when the sizes get out of balance. Read one top when the number of values is odd and both tops when it is even."
  ],
  "interval-goals": [
    "Find either the largest set of meetings that fit without overlap or the most meetings happening at once.",
    "For a schedule, sort by finish time. Pick the earliest finish that does not overlap your last choice.",
    "For overlap, scan start and end times in order. Process ends before starts at the same time, and record the highest number of active meetings."
  ],
  "fenwick-inversions": [
    "Count pairs where a larger value appears before a smaller one.",
    "Sort the distinct values and replace each value with its rank. Equal values share one rank.",
    "Scan from right to left. Query how many ranks below the current one are already in the Fenwick tree, add that count, then insert the current rank."
  ],
  "lazy-sum": [
    "Add a number to every value in a range, then ask for the sum of any range.",
    "Store the sum for each tree segment. When an update covers the whole segment, change its sum and save the change for its children.",
    "Pass a saved change to the children only when a later operation needs to visit part of that segment."
  ],
  "sparse-min": [
    "Answer repeated minimum queries on an array that stays fixed.",
    "Precompute the minimum for every power-of-two block, starting with blocks of length one.",
    "Cover the query with two equal-sized blocks that fit at its ends. They may overlap because repeating a value does not change the minimum."
  ],
  "xor-cancel": [
    "Find the one number that appears once when all other numbers appear twice.",
    "Start with zero and XOR each number into one running value.",
    "Identical pairs cancel because x XOR x is zero. The unpaired number is what remains."
  ],
  "subset-mask": [
    "List every way to choose a group of positions from an array.",
    "Use one bit for each position. A 1 means keep it, and a 0 means leave it out.",
    "Count through every mask from zero to 2ⁿ − 1 and read the chosen positions from each mask."
  ],
  "sieve": [
    "List all prime numbers up to a limit.",
    "Start with every number from 2 marked as a candidate. Take the next unmarked number as a prime.",
    "Cross out its multiples starting at its square because smaller multiples already had a smaller factor."
  ],
  "binary-power": [
    "Compute a power quickly, keeping only the remainder after division by a modulus.",
    "Start with result 1 modulo the modulus. If the current exponent is odd, multiply the result by the current base.",
    "Square the base and halve the exponent at each step. Reduce each product modulo the modulus and stop when the exponent reaches zero."
  ],
  "pair": [
    "Find two different positions in a sorted array whose values add to the target.",
    "Start at the two ends and add those values.",
    "If the sum is too small, move the left end right. If it is too large, move the right end left."
  ],
  "partition": [
    "Rearrange an array of zeros, ones, and twos into sorted order in one pass.",
    "Keep zeros on the left, twos on the right, and scan the unknown region.",
    "Swap a zero into the left side or a two into the right side. Recheck the value swapped in from the right because it has not been examined yet."
  ],
  "window": [
    "Find the length of the longest substring with no repeated character.",
    "Move the right end to include one character. Count how often each character occurs in the window.",
    "If the new character repeats, move the left end until only one copy remains. Record the largest valid window."
  ],
  "prefix": [
    "Count contiguous ranges whose values add up to a target, even when the array has negative values.",
    "Keep a running sum and count how often each earlier running sum appeared. Start with one zero for the empty prefix.",
    "After adding the next value, look up running sum minus target. Each matching earlier sum gives one range ending here."
  ],
  "stack": [
    "For each value, find the first strictly larger value to its right.",
    "Scan left to right and keep indices whose answer is still unknown in a stack.",
    "When the new value is bigger than the value at the top, pop that index and record its answer. Repeat, then push the new index."
  ],
  "binary": [
    "Find a target value in a sorted array.",
    "Compare the target with the middle value of the remaining range.",
    "If it is smaller, keep the left half. If larger, keep the right half. Stop when you find it or the range is empty."
  ],
  "intervals": [
    "Combine overlapping closed intervals so the result contains disjoint ranges.",
    "Sort intervals by their start. Keep a list of ranges already merged.",
    "If the next interval starts at or before the last range’s end, extend that end when necessary. Otherwise start a new range."
  ],
  "topo": [
    "Order tasks so each prerequisite comes before the task that needs it.",
    "Count each task’s incoming prerequisite edges. Put tasks with zero prerequisites in a queue.",
    "Take one task, remove its outgoing edges, and queue any task that now has zero left. If tasks remain blocked at the end, there is a cycle."
  ],
  "bfs": [
    "Find the fewest edges needed to reach each vertex in an unweighted graph.",
    "Put the start in a queue at distance zero. Take vertices from the front and check their neighbors.",
    "When you first see a neighbor, set its distance and add it to the back. Mark it immediately so it enters the queue only once."
  ],
  "dsu": [
    "Track which vertices belong to the same group as connections are added.",
    "Each group has a representative. Follow parent links to find it and shorten those links on the way back.",
    "When connecting two different groups, attach the smaller group’s representative to the larger group’s representative."
  ],
  "dijkstra": [
    "Find the cheapest path to each vertex when every edge has a nonnegative cost.",
    "Start at cost zero and use a min-heap to take the cheapest pending route.",
    "Try each outgoing edge. Save and queue a new cost only if it improves the old one. Skip queued entries that have been replaced by a cheaper route."
  ],
  "kruskal": [
    "Connect all vertices of an undirected graph as cheaply as possible without forming a cycle.",
    "Sort edges from cheapest to most expensive. Start with each vertex in its own group.",
    "Accept an edge only if it joins two different groups, then merge them. If several groups remain, the graph is disconnected."
  ],
  "color": [
    "Check whether every edge can connect two vertices of different colors.",
    "Choose any uncolored vertex and color it. Use BFS to assign the opposite color to each new neighbor.",
    "If two neighbors already have the same color, the coloring is impossible. Start again wherever an unvisited component remains."
  ],
  "kmp": [
    "Find every position where a pattern begins in a text, including overlapping matches.",
    "For each prefix of the pattern, record the longest proper starting part that also appears at its end.",
    "If a character mismatches, reuse that shorter match and retry the same text character. After a full match, fall back the same way to catch overlaps."
  ],
  "heap-sort": [
    "Sort values by repeatedly moving their largest remaining value to the end.",
    "Build a max-heap so the largest value is at the root.",
    "Swap the root with the last unsorted value. Shrink the heap and move the new root down until the heap property is restored."
  ],
  "sudoku": [
    "Check whether a partly filled Sudoku board repeats a digit in any row, column, or 3 × 3 box.",
    "Visit the cells in groups of 3 × 3 and ignore blanks.",
    "Remember which digits each row, column, and box has seen. If a digit is already present in any of its three groups, the board is invalid."
  ],
  "kadane": [
    "Find the largest sum of a nonempty contiguous range.",
    "At each value, choose between adding it to the best range ending just before it and starting fresh at that value.",
    "Keep the biggest ending sum you see. Start with the first element so arrays of all-negative numbers work too."
  ],
  "lis": [
    "Find the length of the longest strictly increasing sequence you can form by skipping elements.",
    "For every possible length, track the smallest last value seen so far.",
    "Use binary search to replace the first last value that is at least the new value. If none exists, extend to a new length."
  ],
  "knapsack": [
    "Choose items with the highest total value without exceeding a weight limit. You may take each item once.",
    "Keep the best value for every capacity. For each item, compare skipping it with taking it and using the best value for the leftover capacity.",
    "For each item, visit capacities from large to small so an update cannot reuse that same item."
  ],
  "segment": [
    "Update one array value and find the sum of a range without scanning the whole range.",
    "Build a binary tree of range sums. After changing a value, recompute the sums on its path back to the root.",
    "For a range query, use a node’s saved sum if its whole interval is inside the query. Skip disjoint nodes and split partial overlaps."
  ],
  "fenwick": [
    "Support point additions and range sums on a changing array.",
    "Use a Fenwick tree whose entries store sums of short blocks ending at specific positions. An update jumps forward through the blocks that include the changed position.",
    "A prefix query jumps backward and adds the blocks it passes. Subtract two prefix sums to get the desired range."
  ]
};
const labExamples={
  "segment": [
    "[2, 4, 3, 7], query indices 1 through 2",
    "7",
    "Only the 4 and 3 are inside the range."
  ],
  "sudoku": [
    "Enable “Insert duplicate 7”",
    "Invalid box",
    "A 3 × 3 box can contain each digit at most once."
  ],
  "window": [
    "abcabcbb",
    "3",
    "abc is one longest substring with distinct letters."
  ],
  "bfs": [
    "Start at A in the displayed graph",
    "A: 0, B: 1, C: 1, D: 2, E: 2, F: 2",
    "A new neighbor is always one edge farther from the source."
  ],
  "pair": [
    "[1, 2, 4, 7, 11], target 9",
    "Indices 1 and 3",
    "2 + 7 reaches the target. The positions are zero-indexed."
  ],
  "kadane": [
    "[−2, 3, −1, 4, −5]",
    "6",
    "Start a new range at 3, then keep the −1 because the following 4 makes the total better."
  ],
  "partition": [
    "[2, 0, 2, 1, 1, 0]",
    "[0, 0, 1, 1, 2, 2]",
    "When you swap a 2 to the right, the new value at the scan pointer still needs checking."
  ],
  "intervals": [
    "[5,7], [1,3], [2,5], [9,10]",
    "[1,7], [9,10]",
    "The intervals meeting at 5 merge because these ranges include their endpoints."
  ],
  "topo": [
    "0 → 1, 0 → 2, 1 → 3, 2 → 3",
    "One valid order: 0, 1, 2, 3",
    "Task 3 becomes ready only after both 1 and 2 are done."
  ],
  "lis": [
    "[3, 5, 2, 4, 6]",
    "Length 3",
    "2, 4, 6 is one answer. A smaller tail leaves more room to extend a subsequence."
  ],
  "prefix": [
    "[1, −1, 1, 1], target 1",
    "5 subarrays",
    "At the last index, two earlier prefixes equal 1. Each gives a different subarray ending here."
  ],
  "heap-sort": [
    "[4, 1, 7, 3, 2]",
    "[1, 2, 3, 4, 7]",
    "The max-heap puts 7 at the end first, then finds the largest remaining value."
  ],
  "binary": [
    "[1, 3, 5, 7, 9, 12, 15], target 9",
    "Index 4",
    "The midpoint is 7 on the first check, so the left half cannot contain 9."
  ],
  "stack": [
    "[2, 1, 5, 3, 6]",
    "[5, 5, 6, 6, −1]",
    "When 5 arrives, it answers both 2 and 1. No larger value comes after 6."
  ],
  "dsu": [
    "Connect 0–1, 2–3, then 1–2",
    "0, 1, 2 and 3 share one representative",
    "The last edge joins two groups, even though it connects neither representative directly."
  ],
  "knapsack": [
    "Items (weight, value): (2,3), (3,4), (4,6). Limit 5.",
    "7",
    "Take the first two items for total weight 5 and value 7."
  ],
  "fenwick": [
    "[2,4,3,7,1,5]. Add 5 at index 2, then query [1,4].",
    "20",
    "The query adds 4 + 8 + 7 + 1. Only tree blocks containing index 2 change."
  ],
  "kmp": [
    "Text abababac, pattern ababac",
    "Match starts at index 2",
    "The mismatch after ababa can reuse the shorter matching prefix instead of starting over."
  ],
  "dijkstra": [
    "0→1 costs 9, 0→2 costs 2, 2→1 costs 3, and 1→3 costs 1.",
    "Distances from 0: [0, 5, 2, 6, ∞]",
    "Going through 2 makes the route to 1 cost 5, so the original entry costing 9 becomes stale."
  ],
  "kruskal": [
    "0–1:1, 1–2:2, 0–2:3, 2–3:4, 0–3:8",
    "Tree cost 7",
    "Edges weighing 1, 2 and 4 connect everyone. Weight 3 would close a cycle."
  ],
  "color": [
    "Edges 0–1, 1–2 and 2–0 form a triangle.",
    "Not bipartite",
    "Vertices 1 and 2 must both oppose vertex 0. Their edge then connects two equal colors."
  ],
  "dfs-cycle": [
    "0 → 1 → 2 → 0",
    "Cycle found",
    "The edge 2 → 0 reaches a vertex still on the current DFS path."
  ],
  "multi-bfs": [
    "S... / .##. / ...S",
    "A top-row cell one step from the left S has distance 1",
    "Starting both sources at zero lets the first source to reach a square determine its shortest distance."
  ],
  "shortest-paths": [
    "0→1 costs 1, 0→2 costs 0, 2→1 costs 0, 1→3 costs 1.",
    "Distances from 0: [0, 0, 0, 1]",
    "The zero-cost move through 2 must be considered before the original cost-1 route to 1."
  ],
  "bridges": [
    "Two triangles joined by edge 1–3",
    "Bridge 1–3; cut vertices 1 and 3",
    "That edge is the only connection between the triangles."
  ],
  "scc": [
    "0, 1 and 2 form a loop and can reach a second loop 3 ↔ 4, which can reach 5.",
    "{0,1,2}, {3,4}, {5}",
    "A one-way link between groups does not make their vertices mutually reachable."
  ],
  "euler-path": [
    "Edges 0→1, 1→2, 2→0, 0→3",
    "0 → 1 → 2 → 0 → 3",
    "Taking 0→3 first appears to get stuck. Writing the route on backtracking places that edge last."
  ],
  "trie": [
    "Dictionary: app, apple, apt, bat. Query: ap.",
    "Exact: no. Prefix: yes.",
    "The path for ap exists, but there is no end-of-word mark at its last node."
  ],
  "word-search-trie": [
    "Board: app / lex / bat. Dictionary: app, apple, apt, bat.",
    "app, bat",
    "Both appear left to right. The board has letters for apple, but they do not connect in order."
  ],
  "z": [
    "aabaaab",
    "[0, 1, 0, 2, 3, 1, 0]",
    "At index 4 the suffix is aab, so it matches the first three letters."
  ],
  "aho": [
    "Find he, she, hers and his inside ushers.",
    "she at 1; he and hers at 2",
    "The fallback link lets a single ending report both she and its suffix he."
  ],
  "knapsack-variants": [
    "Limit 9. Items (weight, value, stock): (2,5,2), (3,6,1).",
    "0/1: 11 · Bounded: 16 · Unbounded: 21",
    "Change only the quantity rule to see why the best answer changes."
  ],
  "grid-dp": [
    "3 × 3 grid with the center blocked. Move right or down.",
    "2 paths",
    "One route goes around the top and right edges; the other goes around the left and bottom."
  ],
  "lcs-table": [
    "abcde and ace",
    "ace (length 3)",
    "The letters match in order even though b and d are skipped."
  ],
  "burst": [
    "[3, 1, 5, 8]",
    "167 coins",
    "Pop 1, then 5, then 3, then 8. The four scores are 15, 120, 24 and 8."
  ],
  "assignment": [
    "Workers’ cost rows: [9,2,7], [6,4,3], [5,8,1].",
    "Minimum cost 9",
    "Choose jobs 1, 0 and 2 for costs 2, 6 and 1. Every job is used once."
  ],
  "mono-deque": [
    "[1,3,−1,−3,5,3,6,7], window size 3",
    "[3, 3, 5, 5, 6, 7]",
    "When 5 arrives, any smaller candidate behind it can never win a later window that contains 5."
  ],
  "answer-search": [
    "Packages [3,2,2,4,1,4], deadline 3 days",
    "Minimum capacity 6",
    "Loads of 5, 6 and 5 fit. Capacity 5 requires a fourth day."
  ],
  "difference-array": [
    "Length 6. Apply +3 to [1,4], −1 to [2,5], and +2 to [0,0].",
    "[2, 3, 2, 2, 2, −1]",
    "The +3 starts at index 1 and is canceled just after index 4."
  ],
  "window-cover": [
    "Text adobecodebanc, required letters abc",
    "banc",
    "A valid window can contain extra letters. Shrink until one required copy would be lost."
  ],
  "tree-traversals": [
    "Root 4, then 2 and 6, then 1, 3, 5, 7.",
    "Inorder: 1, 2, 3, 4, 5, 6, 7",
    "Record a node after its left subtree and before its right subtree."
  ],
  "tree-returns": [
    "A balanced tree with three levels",
    "Diameter: 4 edges",
    "A longest path can go up two edges to the root and down two edges on the other side."
  ],
  "linked-pointers": [
    "Reverse 10 → 20 → 30 → 40.",
    "40 → 30 → 20 → 10",
    "Save each next pointer before turning the current link backward."
  ],
  "backtrack-choices": [
    "Unique permutations of [1,1,2]",
    "[1,1,2], [1,2,1], [2,1,1]",
    "At the same decision level, trying the second identical 1 would repeat a branch."
  ],
  "queens": [
    "A 4 × 4 board",
    "2 solutions",
    "The first queen can go in column 1 or 2 in the two solved boards (zero-indexed)."
  ],
  "heap-top-k": [
    "[7,2,9,4,9,1], k = 3",
    "[9, 9, 7]",
    "The heap discards the smallest retained value each time it exceeds size 3."
  ],
  "kway": [
    "[1,4,8], [2,5], [3,6,9]",
    "[1,2,3,4,5,6,8,9]",
    "After emitting 1, the first list’s next candidate becomes 4."
  ],
  "median-heaps": [
    "5, 2, 8, 1, 9, 3 arrive in that order.",
    "Final median: 4",
    "The middle values in sorted order are 3 and 5, so average them."
  ],
  "interval-goals": [
    "[1,4), [2,3), [3,5), [5,6), [4,8)",
    "3 compatible meetings; peak overlap 2",
    "[2,3), [3,5), [5,6) fit end to start. The overlap question asks about a different objective."
  ],
  "fenwick-inversions": [
    "[8, −4, 8, 2, −4]",
    "6 inversions",
    "The first 8 has three strictly smaller values to its right. The second 8 has two."
  ],
  "lazy-sum": [
    "Add 2 to every element of [2,4,3,7], then query [1,2].",
    "11",
    "The root keeps a pending +2. The partial query passes it down so 6 and 5 are visible."
  ],
  "sparse-min": [
    "[8,6,4,9,2,5,1,7], query indices 1 through 5",
    "2",
    "The index-6 value 1 is outside the query. The two length-four blocks can overlap."
  ],
  "xor-cancel": [
    "[4,1,2,1,2]",
    "4",
    "Both 1s cancel and both 2s cancel, leaving 4."
  ],
  "subset-mask": [
    "[7,2,5], mask 5 (binary 101)",
    "[7,5]",
    "Bits 0 and 2 are set, so select the first and third elements."
  ],
  "sieve": [
    "Find primes up to 30.",
    "2, 3, 5, 7, 11, 13, 17, 19, 23, 29",
    "When you reach 5, its multiples below 25 were already marked by smaller prime factors."
  ],
  "binary-power": [
    "Compute 3¹³ mod 100.",
    "23",
    "13 = 8 + 4 + 1, so combine powers 3⁸, 3⁴ and 3¹."
  ]
};
const matchingProblemLabs={"3":"window","28":"kmp","36":"sudoku","51":"queens","53":"kadane","56":"intervals","75":"partition","76":"window-cover","78":"subset-mask","136":"xor-cancel","204":"sieve","206":"linked-pointers","208":"trie","211":"trie","212":"word-search-trie","215":"heap-top-k","239":"mono-deque","295":"median-heaps","300":"lis","307":"segment","312":"burst","560":"prefix","704":"binary","743":"dijkstra","785":"color","912":"heap-sort","1011":"answer-search","1143":"lcs-table","1192":"bridges","1584":null};

function problemLabExample(id){
  const key=matchingProblemLabs[id];
  if(!key||id===312)return '';
  return '<div class="problem-lab-link"><a href="#lab/'+key+'">See a worked visual example</a></div>';
}
function labExample(key){
  const example=labExamples[key];
  if(!example)return '';
  const [input,result,reason]=example;
  return '<div class="lab-example"><h3>Worked example</h3><dl><div><dt>Input</dt><dd>'+esc(input)+'</dd></div><div><dt>Result</dt><dd>'+esc(result)+'</dd></div></dl><p>'+esc(reason)+'</p></div>';
}

function patternGuide(key) {
  const guide = patternGuides[key];
  if (!guide) return '';
  const [goal, first, second] = guide;
  return '<section class="pattern-guide lab-guide" aria-label="How to solve">'+
    '<h3>What you’re solving</h3><p>'+esc(goal)+'</p>'+labExample(key)+'<h3>How the algorithm works</h3>'+
    '<ol><li>'+esc(first)+'</li><li>'+esc(second)+'</li></ol>'+
    '</section>';
}
const studyLabs = [];
function study(key, group, title, goal, rule, input, example, questions, run, cpp, cost, presets = []) {
  studyLabs.push({key,group,title,goal,rule,input,example,questions,run,cpp,cost,presets});
}
const trackNames = ['Arrays & pointers','Graphs','Tries & strings','Trees & linked lists','Heaps & greedy','Backtracking','Dynamic programming','Range queries','Bits & math'];
const existingTrack = {
  pair:0, partition:0, window:0, prefix:0, stack:0, binary:0, intervals:0, topo:1, bfs:1, dsu:1, dijkstra:1, kruskal:1, color:1,
  kmp:2, 'heap-sort':4, sudoku:5, kadane:6, lis:6, knapsack:6, segment:7, fenwick:7
};
const labQuestions = {
  pair:[167,15],partition:[75,283],window:[3,76],prefix:[560,974],stack:[739,496],binary:[704,35],intervals:[56,57],
  topo:[207,210],bfs:[102,994],dsu:[547,684],dijkstra:[743,1631],kruskal:[1584,1489],color:[785,886],kmp:[28,1392],
  'heap-sort':[912,215],sudoku:[36,37],kadane:[53,152],lis:[300,354],knapsack:[416,494],segment:[307,2569],fenwick:[307,315]
};
function practiceLinks(ids) {
  return '<section class="lab-practice"><h2>Practice this pattern</h2><div class="study-links">'+ids.filter(id=>byId.has(id)).map(id=>{
    const p=byId.get(id);
    return '<a href="#problem/'+id+'"><span class="small">#'+id+' · '+esc(p.difficulty)+'</span><br>'+esc(p.title)+'</a>';
  }).join('')+'</div></section>';
}
function labCatalog() {
  const builtins = [['segment','Segment tree','Update one position and query a range'],['sudoku','Sudoku box traversal','Inspect each 3 × 3 box'],['window','Sliding window','Find the longest unique substring'],['bfs','Breadth-first search','Watch shortest paths form in an unweighted graph'],...extraLabs];
  const catalog = [...builtins.map(([key,title,goal])=>({key,title,goal,group:existingTrack[key]})),...studyLabs];
  return '<div class="lab-catalog-hero"><h1>Interactive algorithm labs</h1><p class="lead">Start with a worked example, watch the algorithm make each decision, then try a related problem.</p><div class="lab-featured"><a href="#lab/dijkstra">Explore a weighted graph</a><a href="#lab/burst">Work through interval DP</a><a href="#lab/trie">Follow a trie search</a></div></div><div class="lab-filters"><label>Find a lab<input id="labFilter" type="search" placeholder="Try trie, graph, or knapsack"></label><label>Learning path<select id="labTrackFilter"><option value="">All paths</option>'+trackNames.map((name,i)=>'<option value="'+i+'">'+esc(name)+'</option>').join('')+'</select></label></div><div id="labTracks">'+trackNames.map((name,i)=>
    '<section data-track="'+i+'"><h2>'+name+'</h2><div class="labgrid">'+catalog.filter(lab=>lab.group===i).map(({key,title,goal})=>'<a class="lab-card" href="#lab/'+key+'" data-lab-search="'+esc((name+' '+title+' '+goal).toLowerCase())+'"><strong>'+esc(title)+'</strong><span>'+esc(goal)+'</span></a>').join('')+'</div></section>').join('')+'</div><p id="labEmpty" hidden>No labs match your search.</p>';
}
function bindLabCatalog() {
  function filterLabs(){
    const query=$('labFilter').value.trim().toLowerCase(),group=$('labTrackFilter').value;
    let found=false;
    for(const track of $('labTracks').querySelectorAll('[data-track]')){
      let visible=false;
      for(const card of track.querySelectorAll('[data-lab-search]')){
        card.hidden=!query.split(/\s+/).every(term=>card.dataset.labSearch.includes(term));
        visible ||= !card.hidden;
      }
      track.hidden=!visible||(group!==''&&group!==track.dataset.track);found ||= !track.hidden;
    }
    $('labEmpty').hidden=found;
  }
  $('labFilter').oninput=filterLabs;
  $('labTrackFilter').onchange=filterLabs;
}
function studyPage(lab) {
  const presets=[['Default example',lab.example],...lab.presets];
  const inputs=lab.input.split('; ');
  const values=lab.example.split(';');
  const formFields=inputs.map((label,i)=>'<label>'+esc(label)+'<input data-study-part maxlength="250" value="'+esc(values[i]||'')+'"></label>').join('');
  return '<div class="crumb"><a href="#labs">Interactive labs</a> / '+esc(trackNames[lab.group])+'</div><h1>'+esc(lab.title)+'</h1><p class="lead">'+esc(lab.goal)+'</p>'+
    (patternGuide(lab.key)||'<div class="note"><strong>Rule to watch</strong>'+esc(lab.rule)+'</div>')+'<div class="tools"><button id="studyJumpCode">Jump to C++</button></div>'+
    '<section class="diagram"><div class="lab-stage-head"><h2>Walkthrough</h2><p>Run an example, then step through each decision.</p></div><form id="studyForm"><div class="study-fields">'+formFields+'</div><div class="tools"><button class="primary">Run example</button></div>'+
    '<label for="studyPreset">Example preset</label> <select id="studyPreset">'+presets.map(([label],i)=>'<option value="'+i+'">'+esc(label)+'</option>').join('')+'</select></form>'+
    '<div class="controls study-controls"><button id="studyPrev">Previous</button><input type="range" id="studyStep" min="0" value="0" aria-label="Walkthrough step"><button id="studyNext">Next</button><span id="studyCounter" class="small"></span></div>'+
    '<div id="studyMessage" class="trace-note" aria-live="polite"></div>'+visualLegend()+'<div id="studyBoard" class="study-board"></div></section>'+
    '<h2 id="studyCode">C++ implementation</h2>'+codeBlock(lab.cpp,'C++17 · lab algorithm')+'<p>'+esc(lab.cost)+'</p>'+practiceLinks(lab.questions)+
    '<div class="navfoot"><a href="#labs">Browse all labs</a></div>';
}
function strip(label, values, active=[], columns=0) { return {label,values:[...values],active:[...active],columns}; }
function table(label, rows, cols, active=[]) { return strip(label,rows.flat(),active,cols); }
function boardGraph(labels, edges, highlights=[], directed=false) {
  return {graph:true,labels:[...labels],edges:edges.map(e=>[...e]),highlights:[...highlights],directed};
}
function bindStudy(lab) {
  let frames=[],index=0;
  const inputs=[...$('studyForm').querySelectorAll('[data-study-part]')];
  function paint() {
    const step=frames[index];
    $('studyMessage').textContent=step.note;
    $('studyBoard').innerHTML=labFrame(step.rows,index?frames[index-1].rows:[]);
    $('studyStep').max=frames.length-1;$('studyStep').value=index;
    $('studyPrev').disabled=index===0;$('studyNext').disabled=index===frames.length-1;
    $('studyCounter').textContent='Step '+(index+1)+' of '+frames.length;
  }
  function run() {
    frames=[];index=0;
    try { lab.run(inputs.map(input=>input.value).join(';'),(note,...rows)=>frames.push({note,rows})); }
    catch(error) { frames=[{note:error.message,rows:[]}]; }
    if(!frames.length)frames.push({note:'This input has no steps.',rows:[]});
    paint();
  }
  $('studyJumpCode').onclick=()=>$('studyCode').scrollIntoView({block:'start'});
  $('studyForm').onsubmit=e=>{e.preventDefault();run();};
  $('studyPreset').onchange=()=>{const parts=[lab.example,...lab.presets.map(p=>p[1])][+$('studyPreset').value].split(';');inputs.forEach((input,i)=>input.value=parts[i]||'');run();};
  $('studyPrev').onclick=()=>{index--;paint();};
  $('studyNext').onclick=()=>{index++;paint();};
  $('studyStep').oninput=()=>{index=+$('studyStep').value;paint();};
  run();
}
function fields(input,count) {
  const parts=input.split(';').map(s=>s.trim());
  if(parts.length!==count)throw Error('Enter '+count+' fields separated by semicolons.');
  return parts;
}
function integer(s,min,max) {
  if(!/^-?\d+$/.test(s.trim())||+s<min||+s>max)throw Error('Use an integer from '+min+' to '+max+'.');
  return +s;
}
function numbers(s,max=10,min=-99,upper=99) {
  const parts=s.split(',');
  if(parts.length>max)throw Error('Use at most '+max+' values.');
  return parts.map(p=>integer(p,min,upper));
}
function letters(s,max=18,pattern=/^[a-z]+$/) {
  if(s.length>max||!pattern.test(s))throw Error('Use 1–'+max+' characters in the format shown.');
  return s;
}
function matrixInput(s,max=5,min=0,upper=99) {
  const rows=s.split('/').map(r=>numbers(r,max,min,upper));
  if(rows.length>max||rows.some(r=>r.length!==rows[0].length))throw Error('Use a rectangular grid up to '+max+' by '+max+' with / between rows.');
  return rows;
}
function graphInputStudy(input,weighted=false,withSource=false,maxVertices=7) {
  const [vertices,raw,start]=fields(input,withSource?3:2);
  const n=integer(vertices,1,maxVertices);
  const parts=raw?raw.split(','):[];
  const pattern=weighted?/^\s*(\d)>(\d):(-?\d{1,2})\s*$/:/^\s*(\d)>(\d)\s*$/;
  if(parts.length>16||parts.some(s=>!pattern.test(s)))throw Error('Use up to 16 edges in the shown format.');
  const edges=parts.map(s=>s.match(pattern).slice(1).map(Number));
  if(edges.some(([u,v])=>u>=n||v>=n))throw Error('Each vertex must be in 0…'+(n-1)+'.');
  return {n,edges,source:withSource?integer(start,0,n-1):0};
}
function adjacency(n,edges,undirected=false) {
  const list=Array.from({length:n},()=>[]);
  edges.forEach(([u,v,w],id)=>{list[u].push([v,w,id]);if(undirected)list[v].push([u,w,id]);});
  return list;
}
function vertexNames(n) { return Array.from({length:n},(_,i)=>i); }
function infinity(values) { return values.map(v=>Number.isFinite(v)?v:'∞'); }


study('dfs-cycle',1,'DFS and directed cycles','Follow recursive DFS and find a cycle in a directed graph.','An edge to a vertex still on the recursion stack closes a directed cycle. Edges to finished vertices are safe.','Vertices; directed edges u>v','5;0>1,1>2,2>0,2>3,4>3',[207,210,2360],(input,add)=>{
 const {n,edges}=graphInputStudy(input),g=adjacency(n,edges),state=Array(n).fill(0),path=[];
 const show=(msg,active)=>add(msg,boardGraph(vertexNames(n),edges,active,true),strip('State by vertex',state.map(x=>['new','active','done'][x]),active),strip('Recursion stack',path));
 function visit(u){
   state[u]=1;path.push(u);show('Enter vertex '+u+'.',[u]);
   for(const [v] of g[u]){
     if(state[v]===1){show('Back edge '+u+' → '+v+' reaches the active stack. Cycle found.',[u,v]);return true;}
     if(state[v]===0&&visit(v))return true;
   }
   path.pop();state[u]=2;show('Finish vertex '+u+' and return.',[u]);return false;
 }
 for(let v=0;v<n;v++)if(!state[v]&&visit(v))return;
 show('Every vertex finished. The graph is acyclic.',[]);
},"#include <vector>\nusing namespace std;\nbool hasCycle(const vector<vector<int>>& graph) {\n    vector<int> state(graph.size());\n    auto visit = [&](auto&& self, int u) -> bool {\n        state[u] = 1;\n        for (int v : graph[u]) {\n            if (state[v] == 1) return true;\n            if (state[v] == 0 && self(self, v)) return true;\n        }\n        state[u] = 2;\n        return false;\n    };\n    for (int u = 0; u < int(graph.size()); ++u)\n        if (state[u] == 0 && visit(visit, u)) return true;\n    return false;\n}",'O(V + E) time and O(V) auxiliary space.',[['DAG with shared child','4;0>1,0>2,1>3,2>3']]);

study('multi-bfs',1,'Multi-source BFS','Find the nearest source for every cell in a grid with walls.','Enqueue every source at distance zero before exploring any neighbor.','Grid rows separated by / (S source, . open, # wall)','S.../.##./...S',[542,994],(input,add)=>{
 const grid=input.split('/'),m=grid.length,n=grid[0].length;
 if(m>5||n>7||grid.some(r=>r.length!==n||!/^[S.#]+$/.test(r)))throw Error('Use up to 5 rows of 7 cells, with S, . and #.');
 const q=[],d=Array(m*n).fill(-1);
 for(let i=0;i<d.length;i++)if(grid[Math.floor(i/n)][i%n]==='S'){d[i]=0;q.push(i);}
 if(!q.length)throw Error('Add at least one S source.');
 const show=(msg,active=[])=>add(msg,strip('Distance grid',d.map((v,i)=>grid[Math.floor(i/n)][i%n]==='#'?'#':v<0?'·':v),active,n),strip('Queue (row,column)',q.map(i=>Math.floor(i/n)+','+i%n)));
 show('Queue all sources together.',q);
 while(q.length){
   const u=q.shift(),r=Math.floor(u/n),c=u%n;
   for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){
     const y=r+dr,x=c+dc,v=y*n+x;
     if(y<0||y>=m||x<0||x>=n||grid[y][x]==='#'||d[v]>=0)continue;
     d[v]=d[u]+1;q.push(v);show('Discover ('+y+','+x+') at distance '+d[v]+'.',[u,v]);
   }
 }
 show('Distances are final. A dot marks an unreachable open cell.');
},"#include <queue>\n#include <string>\n#include <utility>\n#include <vector>\nusing namespace std;\nvector<vector<int>> nearestSources(const vector<string>& grid) {\n    int m = grid.size(), n = grid[0].size();\n    vector<vector<int>> dist(m, vector<int>(n, -1));\n    queue<pair<int,int>> q;\n    for (int r = 0; r < m; ++r) for (int c = 0; c < n; ++c)\n        if (grid[r][c] == 'S') { dist[r][c] = 0; q.emplace(r, c); }\n    const int dr[] = {-1,1,0,0}, dc[] = {0,0,-1,1};\n    while (!q.empty()) {\n        auto [r,c] = q.front(); q.pop();\n        for (int k = 0; k < 4; ++k) {\n            int y = r + dr[k], x = c + dc[k];\n            if (y < 0 || y >= m || x < 0 || x >= n || grid[y][x] == '#' || dist[y][x] != -1) continue;\n            dist[y][x] = dist[r][c] + 1;\n            q.emplace(y,x);\n        }\n    }\n    return dist;\n}",'O(rows × columns) time and space.',[['Unreachable section','S#./.#./.#.']]);

study('shortest-paths',1,'Shortest-path algorithm comparison','Run BFS, 0–1 BFS, Dijkstra, or Bellman–Ford on the same directed graph.','Match edge weights to the algorithm. A reachable negative cycle prevents finite answers for vertices affected by that cycle.','Algorithm (bfs, 01, dijkstra, bellman); vertices; u>v:weight edges; source','01;4;0>1:1,0>2:0,2>1:0,1>3:1;0',[1368,2290,743,787],(input,add)=>{
 const [mode,nRaw,eRaw,sRaw]=fields(input,4),{n,edges,source}=graphInputStudy([nRaw,eRaw,sRaw].join(';'),true,true);
 if(!['bfs','01','dijkstra','bellman'].includes(mode))throw Error('Choose bfs, 01, dijkstra or bellman.');
 if(edges.some(([, ,w])=>mode==='bfs'?w!==1:mode==='01'?w!==0&&w!==1:mode==='dijkstra'&&w<0))throw Error('Weights do not fit '+mode+'. BFS needs 1, 0–1 BFS needs 0 or 1, and Dijkstra needs nonnegative weights.');
 const dist=Array(n).fill(Infinity),q=[],g=adjacency(n,edges);dist[source]=0;
 const show=(msg,active=[])=>{
   const view=boardGraph(vertexNames(n),edges,active,true);
   view.details=infinity(dist).map(value=>'d = '+value);
   view.status=dist.map((value,i)=>q.some(entry=>entry[1]===i)?'vertex-queued':'');
   view.legend=[['is-current','Examining'],['vertex-queued','In frontier']];
   add(msg,view,strip('Distance by vertex',infinity(dist),active),...(mode==='bellman'?[]:[strip('Frontier · cost:vertex',q.map(([d,u])=>d+':'+u))]));
 };
 if(mode==='bellman'){
   show('Begin with distance zero at the source.',[source]);
   for(let pass=1;pass<n;pass++){
     let changed=false;
     for(const [u,v,w] of edges)if(dist[u]+w<dist[v]){dist[v]=dist[u]+w;changed=true;show('Pass '+pass+': relax '+u+' → '+v+'.',[u,v]);}
     if(!changed)break;
   }
   const bad=edges.find(([u,v,w])=>dist[u]+w<dist[v]);
   show(bad?'One more relaxation is possible. A negative cycle is reachable from the source.':'No extra relaxation. Final distances: '+infinity(dist).join(', ')+'.',bad?bad.slice(0,2):[]);return;
 }
 q.push([0,source]);show('Start at vertex '+source+'.',[source]);
 while(q.length){
   const [d,u]=q.shift();
   if(d!==dist[u]){show('Skip an outdated entry for vertex '+u+'.',[u]);continue;}
   show('Process vertex '+u+' at distance '+d+'.',[u]);
   for(const [v,w] of g[u])if(d+w<dist[v]){
     dist[v]=d+w;
     if(mode==='01'&&w===0)q.unshift([dist[v],v]);else q.push([dist[v],v]);
     if(mode==='dijkstra')q.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
     show('Relax '+u+' → '+v+' to '+dist[v]+'. '+(mode==='01'?(w?'Weight one goes to the back.':'Weight zero goes to the front.'):'Update the frontier.'),[u,v]);
   }
 }
 show('Final distances: '+infinity(dist).join(', ')+'.');
},"#include <deque>\n#include <functional>\n#include <queue>\n#include <tuple>\n#include <utility>\n#include <vector>\nusing namespace std;\nenum class Mode { BFS, ZeroOne, Dijkstra, BellmanFord };\nusing Edge = tuple<int,int,int>; // from, to, weight\n// Select a mode whose weight restrictions are satisfied.\n// Empty result means a reachable negative cycle; INF means unreachable.\nvector<long long> shortest(int n, const vector<Edge>& edges, int source, Mode mode) {\n    constexpr long long INF = 1LL << 60;\n    vector<long long> d(n, INF); d[source] = 0;\n    if (mode == Mode::BellmanFord) {\n        for (int i = 1; i < n; ++i) {\n            bool changed = false;\n            for (auto [u,v,w] : edges) if (d[u] != INF && d[u] + w < d[v]) {\n                d[v] = d[u] + w; changed = true;\n            }\n            if (!changed) break;\n        }\n        for (auto [u,v,w] : edges) if (d[u] != INF && d[u] + w < d[v]) return {};\n        return d;\n    }\n    vector<vector<pair<int,int>>> graph(n);\n    for (auto [u,v,w] : edges) graph[u].emplace_back(v,w);\n    using Entry = pair<long long,int>;\n    deque<Entry> q;\n    priority_queue<Entry, vector<Entry>, greater<Entry>> heap;\n    bool useHeap = mode == Mode::Dijkstra;\n    auto push = [&](Entry e, int w) {\n        if (useHeap) heap.push(e);\n        else if (mode == Mode::ZeroOne && w == 0) q.push_front(e);\n        else q.push_back(e);\n    };\n    push({0,source},0);\n    while (useHeap ? !heap.empty() : !q.empty()) {\n        auto [cost,u] = useHeap ? heap.top() : q.front();\n        if (useHeap) heap.pop(); else q.pop_front();\n        if (cost != d[u]) continue;\n        for (auto [v,w] : graph[u]) if (cost + w < d[v]) {\n            d[v] = cost + w; push({d[v],v},w);\n        }\n    }\n    return d;\n}",'C++ time: BFS and 0–1 BFS O(V + E), heap Dijkstra O(V + E log(E + 1)), Bellman–Ford O(VE + V).',[
 ['Unweighted BFS','bfs;4;0>1:1,0>2:1,2>3:1;0'],['Weighted Dijkstra','dijkstra;4;0>1:8,0>2:2,2>1:2,1>3:1;0'],['Negative edge','bellman;4;0>1:4,0>2:2,1>3:-6,2>3:1;0'],['Reachable negative cycle','bellman;3;0>1:2,1>2:-3,2>1:1;0']]);

study('bridges',1,'Bridges and articulation points','Trace DFS discovery times and low links in an undirected graph.','A child with low greater than the parent’s discovery time has a bridge. A nonroot parent is a cut vertex if a child’s low is at least its discovery time.','Vertices; undirected edges u>v','6;0>1,1>2,2>0,1>3,3>4,4>5,5>3',[1192,1568],(input,add)=>{
 const {n,edges}=graphInputStudy(input),g=adjacency(n,edges,true),tin=Array(n).fill(-1),low=Array(n).fill(-1),cut=new Set(),bridges=[];let time=0;
 const show=(msg,a=[])=>add(msg,boardGraph(vertexNames(n),edges,a),strip('Discovery time',tin.map(v=>v<0?'·':v),a),strip('Low link',low.map(v=>v<0?'·':v),a),strip('Bridges',bridges),strip('Cut vertices',[...cut]));
 function visit(u,parentEdge){
   tin[u]=low[u]=time++;let children=0;show('Discover '+u+'. Low starts at its discovery time.',[u]);
   for(const [v,,id] of g[u]){
     if(id===parentEdge)continue;
     if(tin[v]>=0){low[u]=Math.min(low[u],tin[v]);show('Seen edge '+u+' — '+v+': compare against the neighbor’s discovery time.',[u,v]);continue;}
     children++;visit(v,id);low[u]=Math.min(low[u],low[v]);
     if(low[v]>tin[u])bridges.push(u+'—'+v);
     if(parentEdge>=0&&low[v]>=tin[u])cut.add(u);
     show('Return from '+v+'. Compare low['+v+'] = '+low[v]+' with discovery['+u+'] = '+tin[u]+'.',[u,v]);
   }
   if(parentEdge<0&&children>1){cut.add(u);show('Root '+u+' has multiple DFS children and is a cut vertex.',[u]);}
 }
 for(let u=0;u<n;u++)if(tin[u]<0)visit(u,-1);
 show('DFS complete. Check the bridges and cut vertices below.');
},"#include <algorithm>\n#include <utility>\n#include <vector>\nusing namespace std;\nstruct Cuts { vector<pair<int,int>> bridges; vector<int> vertices; };\nCuts findCuts(int n, const vector<pair<int,int>>& edges) {\n    vector<vector<pair<int,int>>> graph(n);\n    for (int i = 0; i < int(edges.size()); ++i) {\n        auto [u,v] = edges[i]; graph[u].emplace_back(v,i); graph[v].emplace_back(u,i);\n    }\n    vector<int> tin(n,-1), low(n), cut(n);\n    Cuts result;\n    int time = 0;\n    auto dfs = [&](auto&& self, int u, int parentEdge) -> void {\n        tin[u] = low[u] = time++;\n        int children = 0;\n        for (auto [v,id] : graph[u]) {\n            if (id == parentEdge) continue;\n            if (tin[v] >= 0) low[u] = min(low[u],tin[v]);\n            else {\n                ++children; self(self,v,id); low[u] = min(low[u],low[v]);\n                if (low[v] > tin[u]) result.bridges.emplace_back(u,v);\n                if (parentEdge >= 0 && low[v] >= tin[u]) cut[u] = 1;\n            }\n        }\n        if (parentEdge < 0 && children > 1) cut[u] = 1;\n    };\n    for (int u = 0; u < n; ++u) if (tin[u] < 0) dfs(dfs,u,-1);\n    for (int u = 0; u < n; ++u) if (cut[u]) result.vertices.push_back(u);\n    return result;\n}",'O(V + E) time and space.',[['Parallel edges','3;0>1,0>1,1>2']]);

study('scc',1,'Strongly connected components','Group vertices that can reach one another in both directions.','Kosaraju’s second pass follows reversed edges from vertices in decreasing finish order.','Vertices; directed edges u>v','6;0>1,1>2,2>0,2>3,3>4,4>3,4>5',[210,802,2360],(input,add)=>{
 const {n,edges}=graphInputStudy(input),rev=edges.map(([u,v])=>[v,u]),g=adjacency(n,edges),back=adjacency(n,rev);
 const seen=new Set(),order=[],comp=Array(n).fill('·');let count=0;
 const show=(msg,a=[],reverse=false)=>add(msg,boardGraph(vertexNames(n),reverse?rev:edges,a,true),strip('Finish order',order),strip('Component by vertex',comp,a));
 function finish(u){seen.add(u);show('First pass: enter '+u+'.',[u]);for(const [v] of g[u])if(!seen.has(v))finish(v);order.push(u);show('Finish '+u+' and append it.',[u]);}
 for(let u=0;u<n;u++)if(!seen.has(u))finish(u);
 show('Reverse every edge. Read finish order from right to left.',[],true);
 function assign(u){comp[u]=count;show('Assign '+u+' to component '+count+'.',[u],true);for(const [v] of back[u])if(comp[v]==='·')assign(v);}
 for(const u of [...order].reverse())if(comp[u]==='·'){assign(u);count++;}
 show('Found '+count+' strongly connected components.',[],true);
},"#include <vector>\nusing namespace std;\nvector<int> kosaraju(const vector<vector<int>>& graph) {\n    int n = graph.size();\n    vector<vector<int>> reverse(n);\n    for (int u = 0; u < n; ++u) for (int v : graph[u]) reverse[v].push_back(u);\n    vector<int> seen(n), order, component(n,-1);\n    auto finish = [&](auto&& self,int u) -> void {\n        seen[u] = 1;\n        for (int v : graph[u]) if (!seen[v]) self(self,v);\n        order.push_back(u);\n    };\n    auto assign = [&](auto&& self,int u,int label) -> void {\n        component[u] = label;\n        for (int v : reverse[u]) if (component[v] < 0) self(self,v,label);\n    };\n    for (int u = 0; u < n; ++u) if (!seen[u]) finish(finish,u);\n    int label = 0;\n    for (auto it = order.rbegin(); it != order.rend(); ++it)\n        if (component[*it] < 0) assign(assign,*it,label++);\n    return component;\n}",'O(V + E) time and space.');

study('euler-path',1,'Eulerian paths','Use each directed edge exactly once, even when a vertex is visited repeatedly.','Hierholzer writes vertices on the way back from a dead end, so reverse that output to recover the walk.','Vertices; directed edges u>v','4;0>1,1>2,2>0,0>3',[332,2097],(input,add)=>{
 const {n,edges}=graphInputStudy(input),g=adjacency(n,edges),balance=Array(n).fill(0);
 for(const [u,v] of edges){balance[u]++;balance[v]--;}
 const plus=balance.filter(x=>x===1).length,minus=balance.filter(x=>x===-1).length;
 if(balance.some(x=>Math.abs(x)>1)||plus!==minus||plus>1){add('The in/out degree differences rule out an Eulerian path.',boardGraph(vertexNames(n),edges,[],true),strip('Outdegree minus indegree',balance));return;}
 const start=plus?balance.indexOf(1):Math.max(0,g.findIndex(x=>x.length)),path=[start],out=[];
 const show=(msg,a=[])=>add(msg,boardGraph(vertexNames(n),edges,a,true),strip('Walk stack',path),strip('Reverse output',out));
 show('Start at '+start+'.',[start]);
 while(path.length){const u=path[path.length-1];if(g[u].length){const [v]=g[u].pop();path.push(v);show('Consume '+u+' → '+v+'.',[u,v]);}else{out.push(path.pop());show('No unused outgoing edge. Append '+u+' to reverse output.',[u]);}}
 show(out.length===edges.length+1?'Eulerian path: '+[...out].reverse().join(' → ')+'.':'Unused edges remain in another component.');
},"#include <algorithm>\n#include <utility>\n#include <vector>\nusing namespace std;\nvector<int> eulerPath(int n, const vector<pair<int,int>>& edges) {\n    vector<vector<int>> graph(n);\n    vector<int> balance(n);\n    for (auto [u,v] : edges) { graph[u].push_back(v); ++balance[u]; --balance[v]; }\n    int start = edges.empty() ? 0 : edges.front().first;\n    int plus = 0, minus = 0;\n    for (int u = 0; u < n; ++u) {\n        if (balance[u] == 1) { start = u; ++plus; }\n        else if (balance[u] == -1) ++minus;\n        else if (balance[u] != 0) return {};\n    }\n    if (plus != minus || plus > 1) return {};\n    vector<int> stack{start}, result;\n    while (!stack.empty()) {\n        int u = stack.back();\n        if (graph[u].empty()) { result.push_back(u); stack.pop_back(); }\n        else { stack.push_back(graph[u].back()); graph[u].pop_back(); }\n    }\n    if (result.size() != edges.size() + 1) return {};\n    reverse(result.begin(),result.end());\n    return result;\n}",'O(V + E) time and space.',[['Disconnected circuits','4;0>1,1>0,2>3,3>2']]);


function makeTrie(words, onInsert=()=>{}) {
 const nodes=[{next:new Map(),parent:-1,letter:'root',word:'',depth:0}];
 for(const word of words){
   let u=0;
   for(const c of word){
     if(!nodes[u].next.has(c)){
       nodes[u].next.set(c,nodes.length);nodes.push({next:new Map(),parent:u,letter:c,word:'',depth:nodes[u].depth+1});
     }
     u=nodes[u].next.get(c);
   }
   nodes[u].word=word;onInsert(word,nodes,u);
 }
 return nodes;
}
function trieInput(raw) {
 const words=raw.split(',');
 if(words.length>6)throw Error('Use up to six words.');
 return words.map(w=>letters(w.trim(),6));
}
function trieView(nodes,active) {
 const graph=boardGraph(nodes.map(n=>n.letter+(n.word?'★':'')),nodes.slice(1).map((n,i)=>[n.parent,i+1]),active);
 graph.levels=nodes.map(n=>n.depth);return graph;
}
const trieCpp="#include <array>\n#include <string>\n#include <vector>\nusing namespace std;\nstruct TrieNode {\n    array<int,26> next{};\n    string word;\n};\nstruct Trie {\n    vector<TrieNode> nodes{1};\n    void insert(const string& word) {\n        int u = 0;\n        for (char c : word) {\n            int k = c - 'a';\n            if (!nodes[u].next[k]) {\n                nodes[u].next[k] = nodes.size();\n                nodes.emplace_back();\n            }\n            u = nodes[u].next[k];\n        }\n        nodes[u].word = word;\n    }\n    bool search(const string& query, bool prefix = false) const {\n        auto visit = [&](auto&& self, int u, int i) -> bool {\n            if (i == int(query.size())) return prefix || !nodes[u].word.empty();\n            if (query[i] != '.') {\n                int v = nodes[u].next[query[i] - 'a'];\n                return v && self(self,v,i+1);\n            }\n            for (int v : nodes[u].next) if (v && self(self,v,i+1)) return true;\n            return false;\n        };\n        return visit(visit,0,0);\n    }\n};";
study('trie',2,'Trie insert, prefix and wildcard','Build a character tree and trace exact, prefix, and wildcard searches.','A star marks a complete word. Prefix search can stop at any node. A dot tries every child at this depth.','Words separated by commas; mode (exact, prefix, wildcard); query','app,apple,apt,bat;exact;ap',[208,211,139],(input,add)=>{
 const [words,mode,query]=fields(input,3);
 if(!['exact','prefix','wildcard'].includes(mode))throw Error('Choose exact, prefix or wildcard.');
 letters(query,6,mode==='wildcard'?/^[a-z.]+$/:/^[a-z]+$/);
 const nodes=makeTrie(trieInput(words),(word,tree,u)=>add('Insert '+word+' and mark the last node as a word.',trieView(tree,[u])));
 const visit=(u,i)=>{
   add('Read '+(i===query.length?'the end of the query':query[i])+' at depth '+i+'.',trieView(nodes,[u]),strip('Query',[...query],i<query.length?[i]:[]));
   if(i===query.length)return mode==='prefix'||!!nodes[u].word;
   for(const [c,v] of [...nodes[u].next].sort(([a],[b])=>a.localeCompare(b)))if((query[i]==='.'||query[i]===c)&&visit(v,i+1))return true;
   return false;
 };
 const found=visit(0,0);
 add(found?'Match found.':mode==='exact'?'No complete word matches. A path without a terminal star only proves a prefix.':'No match.',trieView(nodes,[]));
},trieCpp,'Insert or literal search O(m) for length m. Wildcards can visit every reachable trie node.',[['Prefix without a word','app,apple,apt,bat;prefix;ap'],['Wildcard branching','app,apple,apt,bat;wildcard;a.t']]);

study('word-search-trie',2,'Word Search II with trie pruning','Find dictionary words on a grid using a trie and backtracking.','Stop when the next letter has no trie edge. Mark a cell while it belongs to the current path and restore it before trying another path.','Rows of letters separated by /; dictionary words','app/lex/bat;app,apple,apt,bat',[212,79,208],(input,add)=>{
 const [raw,dict]=fields(input,2),grid=raw.split('/').map(r=>[...letters(r,4)]),n=grid[0].length;
 if(grid.length>4||grid.some(r=>r.length!==n))throw Error('Use a rectangular grid up to 4 by 4.');
 const nodes=makeTrie(trieInput(dict)),path=[],seen=new Set(),hits=new Set();
 const show=(note,active,u=0)=>add(note,table('Board',grid,n,active),trieView(nodes,[u]),strip('Found words',[...hits]));
 function visit(r,c,u){
   if(r<0||c<0||r>=grid.length||c>=n)return;
   const i=r*n+c;if(seen.has(i))return;
   const next=nodes[u].next.get(grid[r][c]);
   if(next===undefined){if(path.length)show('Prune: '+grid[r][c]+' cannot extend this prefix.',[...path,i],u);return;}
   path.push(i);seen.add(i);
   const word=nodes[next].word;
   if(word)hits.add(word);
   show(word?'Found '+word+'. Continue for longer words with this prefix.':'Follow '+grid[r][c]+'.',path,next);
   for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]])visit(r+dr,c+dc,next);
   path.pop();seen.delete(i);show('Undo cell ('+r+','+c+') so another path can use it.',path,u);
 }
 show('Build the trie before starting the board search.',[]);
 for(let r=0;r<grid.length;r++)for(let c=0;c<n;c++)visit(r,c,0);
 show('Words found: '+([ ...hits ].join(', ')||'none')+'.',[]);
},trieCpp+"\n\nvector<string> findWords(vector<string> grid, const vector<string>& words) {\n    Trie trie;\n    for (const auto& word : words) trie.insert(word);\n    vector<string> found;\n    int m = grid.size(), n = grid[0].size();\n    auto visit = [&](auto&& self,int r,int c,int u) -> void {\n        if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] == '#') return;\n        char letter = grid[r][c];\n        int v = trie.nodes[u].next[letter - 'a'];\n        if (!v) return;\n        if (!trie.nodes[v].word.empty()) {\n            found.push_back(trie.nodes[v].word);\n            trie.nodes[v].word.clear();\n        }\n        grid[r][c] = '#';\n        self(self,r-1,c,v); self(self,r+1,c,v);\n        self(self,r,c-1,v); self(self,r,c+1,v);\n        grid[r][c] = letter;\n    };\n    for (int r = 0; r < m; ++r) for (int c = 0; c < n; ++c) visit(visit,r,c,0);\n    return found;\n}",'Trie storage O(total dictionary characters). Search is exponential in maximum word length in the worst case; trie prefixes prune impossible paths.');

study('z',2,'Z algorithm','Find the length of the prefix match at every offset.','Inside the known matching window, reuse the mirrored Z value up to the right boundary, then compare new characters.','Lowercase string','aabaaab',[28,1392,2223],(input,add)=>{
 const s=letters(input.trim()),z=Array(s.length).fill(0);let l=0,r=0;
 const show=(msg,a=[])=>add(msg,strip('String',[...s],a),strip('Z values',z,a),strip('Matching window [left, right)',[l,r]));
 show('Z[0] is set to zero by convention.');
 for(let i=1;i<s.length;i++){
   const reuse=i<r;if(reuse)z[i]=Math.min(r-i,z[i-l]);
   while(i+z[i]<s.length&&s[z[i]]===s[i+z[i]])z[i]++;
   if(i+z[i]>r){l=i;r=i+z[i];}
   show((reuse?'Reuse a previous match and extend if possible. ':'Compare from the prefix. ')+'Z['+i+'] = '+z[i]+'.',[i]);
 }
},"#include <algorithm>\n#include <string>\n#include <vector>\nusing namespace std;\nvector<int> zValues(const string& s) {\n    int n = s.size(), l = 0, r = 0;\n    vector<int> z(n);\n    for (int i = 1; i < n; ++i) {\n        if (i < r) z[i] = min(r-i,z[i-l]);\n        while (i+z[i] < n && s[z[i]] == s[i+z[i]]) ++z[i];\n        if (i+z[i] > r) { l = i; r = i+z[i]; }\n    }\n    return z;\n}",'O(n) time and O(n) output space.');

study('aho',2,'Aho–Corasick multi-pattern matching','Scan text once and report every matching pattern that ends at each character.','A failure link points to the longest suffix that is also a trie prefix. Reuse its outputs to report overlapping matches.','Dictionary words; text','he,she,hers,his;ushers',[28,212,3213],(input,add)=>{
 const [raw,textRaw]=fields(input,2),s=letters(textRaw),nodes=makeTrie(trieInput(raw)),fail=Array(nodes.length).fill(0),out=nodes.map(x=>x.word?[x.word]:[]),q=[...nodes[0].next.values()];
 const show=(note,u=0,i=-1,matches=[])=>add(note,trieView(nodes,[u]),strip('Node → failure target',fail.map((f,i)=>i+' → '+f),[u]),strip('Text',[...s],i<0?[]:[i]),strip('Matches (word@start)',matches));
 show('First construct the dictionary trie.');
 while(q.length){
   const u=q.shift();
   for(const [c,v] of nodes[u].next){
     let f=fail[u];while(f&&!nodes[f].next.has(c))f=fail[f];
     fail[v]=nodes[f].next.get(c)||0;out[v].push(...out[fail[v]]);q.push(v);show('Node '+v+' falls back to '+fail[v]+'.',v);
   }
 }
 let u=0;const matches=[];
 for(let i=0;i<s.length;i++){
   const c=s[i];while(u&&!nodes[u].next.has(c)){u=fail[u];show('No edge for '+c+'. Follow the failure link.',u,i,matches);}
   u=nodes[u].next.get(c)||0;
   matches.push(...out[u].map(w=>w+'@'+(i-w.length+1)));
   show(out[u].length?'Output '+out[u].join(', ')+'.':'Advance on '+c+'.',u,i,matches);
 }
 show('Search complete. Found '+matches.length+' match occurrences.',u,s.length-1,matches);
},"#include <array>\n#include <queue>\n#include <string>\n#include <utility>\n#include <vector>\nusing namespace std;\n// Returns (dictionary index, zero-based start).\nvector<pair<int,int>> allMatches(const vector<string>& words, const string& text) {\n    struct State { array<int,26> go{}; int fail = 0, link = 0; vector<int> out; };\n    vector<State> trie(1);\n    for (int id = 0; id < int(words.size()); ++id) {\n        int u = 0;\n        for (char ch : words[id]) {\n            int c = ch-'a';\n            if (!trie[u].go[c]) {\n                trie[u].go[c] = trie.size();\n                trie.emplace_back();\n            }\n            u = trie[u].go[c];\n        }\n        trie[u].out.push_back(id);\n    }\n    queue<int> q;\n    for (int v : trie[0].go) if (v) q.push(v);\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        for (int c = 0; c < 26; ++c) {\n            int f = trie[trie[u].fail].go[c];\n            int v = trie[u].go[c];\n            if (!v) trie[u].go[c] = f;\n            else {\n                trie[v].fail = f;\n                trie[v].link = trie[f].out.empty() ? trie[f].link : f;\n                q.push(v);\n            }\n        }\n    }\n    vector<pair<int,int>> result;\n    int u = 0;\n    for (int i = 0; i < int(text.size()); ++i) {\n        u = trie[u].go[text[i]-'a'];\n        for (int v = u; v; v = trie[v].link)\n            for (int id : trie[v].out) result.emplace_back(id,i-int(words[id].size())+1);\n    }\n    return result;\n}",'C++ preprocessing O(26 × trie nodes). Scanning O(text length + matches).');


study('knapsack-variants',6,'0/1, bounded and unbounded knapsack','Use the same items to see how quantity limits change the optimal answer.','Only unbounded items use a forward pass. Split a bounded quantity into binary-sized groups, then process each group once in reverse capacity order.','Mode (01, bounded, unbounded); capacity; weight:value:quantity items','bounded;9;2:5:2,3:6:1',[416,494,474,322,518],(input,add)=>{
 const [mode,cap,raw]=fields(input,3),capacity=integer(cap,0,12),parts=raw.split(',');
 if(!['01','bounded','unbounded'].includes(mode)||parts.length>5||parts.some(x=>!/^\d+:\d+:\d+$/.test(x.trim())))throw Error('Enter a mode and up to five weight:value:quantity items.');
 const items=parts.map(x=>{const [w,v,q]=x.split(':');return [integer(w,1,12),integer(v,0,99),integer(q,0,12)];});
 const dp=Array(capacity+1).fill(0);
 const show=(msg,idx=[])=>add(msg,strip('Capacities',vertexNames(dp.length),idx),strip('Best value within each capacity',dp,idx));
 show('No items chosen. Every capacity starts at value zero.');
 function pass(w,v,forward,label){
   show(label+(forward?' Sweep left to right and allow reuse.':' Sweep right to left so this group is used once.'));
   for(let c=forward?w:capacity;forward?c<=capacity:c>=w;c+=forward?1:-1){
     const old=dp[c],take=dp[c-w]+v;
     dp[c]=Math.max(old,take);show('Capacity '+c+': keep '+old+' or take '+take+'.',[c-w,c]);
   }
 }
 items.forEach(([w,v,q],i)=>{
   const name='Item '+(i+1)+'.';
   if(mode!=='bounded'){pass(w,v,mode==='unbounded',name);return;}
   for(let size=1;q>0;size*=2){const k=Math.min(size,q);q-=k;pass(w*k,v*k,false,name+' Bundle '+k+' copies.');}
 });
 show('Optimal value at capacity '+capacity+': '+dp[capacity]+'.',[capacity]);
},"#include <algorithm>\n#include <vector>\nusing namespace std;\nenum class Limit { Once, Bounded, Unlimited };\nstruct Item { int weight, value, quantity; };\nlong long knapsack(int capacity, const vector<Item>& items, Limit mode) {\n    vector<long long> best(capacity + 1);\n    auto takeOnce = [&](int w, long long v) {\n        for (int c = capacity; c >= w; --c) best[c] = max(best[c], best[c-w]+v);\n    };\n    for (auto [w,v,q] : items) {\n        if (mode == Limit::Once) takeOnce(w,v);\n        else if (mode == Limit::Unlimited) {\n            for (int c = w; c <= capacity; ++c) best[c] = max(best[c],best[c-w]+v);\n        } else {\n            q = min(q,capacity/w); // Weight must be positive.\n            for (long long group = 1; q > 0; group *= 2) {\n                int k = min<long long>(group,q);\n                takeOnce(w*k,1LL*v*k);\n                q -= k;\n            }\n        }\n    }\n    return best[capacity];\n}",'0/1 and unbounded O(items × capacity). Bounded O(capacity × total bundles). All use O(capacity) space.',[['Same items: 0/1','01;9;2:5:2,3:6:1'],['Same items: unbounded','unbounded;9;2:5:2,3:6:1'],['Bounded stock matters','bounded;9;2:5:1,3:7:2']]);

study('grid-dp',6,'Grid DP: paths and minimum cost','Fill a table using only the cells above and to the left.','Once the top and left states are ready, add them to count paths or choose the cheaper one for minimum cost.','Mode (count or min); grid rows separated by / (1 is a wall in count mode)','count;0,0,0/0,1,0/0,0,0',[62,63,64],(input,add)=>{
 const [mode,raw]=fields(input,2);
 if(!['count','min'].includes(mode))throw Error('Choose count or min.');
 const g=matrixInput(raw,5,0,mode==='count'?1:99),m=g.length,n=g[0].length;
 const dp=Array(m*n).fill('·');
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
   const k=i*n+j,prev=[...(i?[k-n]:[]),...(j?[k-1]:[])];
   if(mode==='count')dp[k]=g[i][j]?0:k===0?1:prev.reduce((sum,p)=>sum+dp[p],0);
   else dp[k]=g[i][j]+(k===0?0:Math.min(...prev.map(p=>dp[p])));
   add('Fill ('+i+','+j+'): '+(mode==='count'&&g[i][j]?'blocked, so zero paths.':dp[k]+'. Highlighted earlier cells are its dependencies.'),table('Input grid',g,n,[k]),strip('DP table',dp,[...prev,k],n));
 }
 add('Bottom-right answer: '+dp.at(-1)+'.',strip('Final DP table',dp,[dp.length-1],n));
},"#include <algorithm>\n#include <vector>\nusing namespace std;\n// Count mode: 1 = blocked. Cost mode: input cells contain their costs.\nlong long gridDP(const vector<vector<int>>& g, bool count) {\n    int m=g.size(), n=g[0].size();\n    vector<vector<long long>> dp(m,vector<long long>(n));\n    for (int r=0;r<m;++r) for (int c=0;c<n;++c) {\n        if (count) {\n            if (!g[r][c]) dp[r][c] = r || c ? (r?dp[r-1][c]:0)+(c?dp[r][c-1]:0) : 1;\n        } else {\n            if (!r && !c) dp[r][c] = g[r][c];\n            else if (!r) dp[r][c] = g[r][c]+dp[r][c-1];\n            else if (!c) dp[r][c] = g[r][c]+dp[r-1][c];\n            else dp[r][c] = g[r][c]+min(dp[r-1][c],dp[r][c-1]);\n        }\n    }\n    return dp.back().back();\n}",'O(rows × columns) time and space. The answer-only version can reuse one row.',[['Minimum cost','min;1,3,1/1,5,1/4,2,1']]);

study('lcs-table',6,'Longest common subsequence','Fill a prefix DP table, then walk backward to recover one answer.','Matching letters use the diagonal state plus one. Otherwise choose the longer subsequence from above or left.','First word; second word','abcde;ace',[1143,1092,583],(input,add)=>{
 const [a,b]=fields(input,2).map(s=>letters(s,7)),m=a.length,n=b.length,c=n+1,dp=Array.from({length:m+1},()=>Array(c).fill(0));
 const show=(note,active=[],out='')=>add(note,strip('Columns: second prefix',['∅',...b]),strip('Rows: first prefix',['∅',...a]),table('Prefix LCS lengths',dp,c,active),strip('Reconstructed letters',[...out]));
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){
   const hit=a[i-1]===b[j-1];dp[i][j]=hit?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
   show(hit?'Matching letters '+a[i-1]+': take the diagonal plus one.':'Different letters: take the larger top or left value.',[i*c+j,...(hit?[(i-1)*c+j-1]:[(i-1)*c+j,i*c+j-1])]);
 }
 let i=m,j=n,out='';
 while(i&&j){if(a[i-1]===b[j-1]){out=a[i-1]+out;i--;j--;show('Keep the matching letter and move diagonally.',[i*c+j],out);}
   else{if(dp[i-1][j]>=dp[i][j-1])i--;else j--;show('Move to a neighbor with the same optimal length.',[i*c+j],out);}}
 show('One LCS: '+(out||'(empty)')+'.',[],out);
},"#include <algorithm>\n#include <string>\n#include <vector>\nusing namespace std;\nstring lcs(const string& a,const string& b) {\n    int m=a.size(), n=b.size();\n    vector<vector<int>> dp(m+1,vector<int>(n+1));\n    for (int i=1;i<=m;++i) for (int j=1;j<=n;++j)\n        dp[i][j]=a[i-1]==b[j-1]?1+dp[i-1][j-1]:max(dp[i-1][j],dp[i][j-1]);\n    string answer;\n    while (m && n) {\n        if (a[m-1]==b[n-1]) { answer+=a[m-1]; --m; --n; }\n        else if (dp[m-1][n]>=dp[m][n-1]) --m;\n        else --n;\n    }\n    reverse(answer.begin(),answer.end());\n    return answer;\n}",'O(mn) time and O(mn) space for reconstruction.',[['Multiple valid answers','abc;bac']]);

study('burst',6,'Interval DP: Burst Balloons','Choose the final balloon inside an interval and combine two smaller answers.','The last balloon has fixed surviving neighbors at the interval boundaries. Compute smaller intervals first.','Balloon values','3,1,5,8',[312,1547,1039],(input,add)=>{
 const a=[1,...numbers(input,6,0,9),1],n=a.length,dp=Array.from({length:n},()=>Array(n).fill(0));
 const display=dp.map((row,l)=>row.map((_,r)=>r===l+1?0:'·'));
 for(let gap=2;gap<n;gap++)for(let l=0;l+gap<n;l++){
   const r=l+gap;
   for(let k=l+1;k<r;k++){
     const gain=a[l]*a[k]*a[r],left=dp[l][k],right=dp[k][r],candidate=gain+left+right;
     const old=dp[l][r];dp[l][r]=Math.max(old,candidate);display[l][r]=dp[l][r];
     const balloons=strip('Values with boundary sentinels',a,[l,k,r]);
     balloons.tags=a.map((_,i)=>i===k?'Pop last':i===l||i===r?'Keep':'');
     add('Try '+a[k]+' last: '+a[l]+' × '+a[k]+' × '+a[r]+' = '+gain+' coins. Add '+left+' from the left and '+right+' from the right. Best for this interval: '+dp[l][r]+'.',
       balloons,strip('Left score + last pop + right score',[left,gain,right],[1]),table('DP table · row = left boundary, column = right boundary',display,n,[l*n+k,k*n+r,l*n+r]));
   }
 }
 add('Maximum coins: '+dp[0][n-1]+'.',strip('Most coins',[dp[0][n-1]],[0]),table('Final interval DP',display,n,[n-1]));
},"#include <algorithm>\n#include <vector>\nusing namespace std;\nint burstCoins(vector<int> values) {\n    values.insert(values.begin(),1);\n    values.push_back(1);\n    int n=values.size();\n    vector<vector<int>> dp(n,vector<int>(n));\n    for (int gap=2;gap<n;++gap) for (int l=0;l+gap<n;++l) {\n        int r=l+gap;\n        for (int k=l+1;k<r;++k)\n            dp[l][r]=max(dp[l][r],dp[l][k]+dp[k][r]+values[l]*values[k]*values[r]);\n    }\n    return dp[0][n-1];\n}",'O(n³) time and O(n²) space.');

study('assignment',6,'Bitmask DP: minimum-cost assignment','Use a mask to remember which jobs are already assigned.','The number of set bits gives the next worker. Set one unused job bit to build a larger state.','Square cost grid, / between rows','9,2,7/6,4,3/5,8,1',[1879,1799,1125],(input,add)=>{
 const cost=matrixInput(input,4),n=cost.length;
 if(cost[0].length!==n)throw Error('Use a square matrix.');
 const count=1<<n,dp=Array(count).fill(Infinity);dp[0]=0;
 const labels=vertexNames(count).map(x=>x.toString(2).padStart(n,'0'));
 const show=(msg,active=[])=>add(msg,table('Worker × job costs',cost,n),strip('Job masks (job 0 is rightmost bit)',labels,active),strip('Minimum cost by mask',infinity(dp),active));
 show('Mask 0 assigns no jobs and costs zero.',[0]);
 for(let mask=0;mask<count-1;mask++){
   const worker=labels[mask].split('1').length-1;
   for(let job=0;job<n;job++)if(!(mask&(1<<job))){
     const next=mask|(1<<job);dp[next]=Math.min(dp[next],dp[mask]+cost[worker][job]);
     show('Assign worker '+worker+' to job '+job+' and compare the new cost.',[mask,next]);
   }
 }
 show('All jobs assigned. Minimum cost: '+dp.at(-1)+'.',[count-1]);
},"#include <algorithm>\n#include <limits>\n#include <vector>\nusing namespace std;\n// For a small square cost matrix.\nlong long assignJobs(const vector<vector<int>>& cost) {\n    int n=cost.size(), states=1<<n;\n    vector<long long> dp(states,numeric_limits<long long>::max());\n    dp[0]=0;\n    for (int mask=0;mask<states-1;++mask) {\n        int worker=0;\n        for(int bits=mask;bits;bits&=bits-1) ++worker;\n        for (int job=0;job<n;++job) if (!(mask&(1<<job))) {\n            int next=mask|(1<<job);\n            dp[next]=min(dp[next],dp[mask]+cost[worker][job]);\n        }\n    }\n    return dp.back();\n}",'O(n × 2ⁿ) time and O(2ⁿ) space.');


study('mono-deque',0,'Monotonic deque','Find the maximum for every fixed-width window.','Remove expired indices from the front. Remove dominated values from the back because the newer value lasts longer.','Window width; array','3;1,3,-1,-3,5,3,6,7',[239,862,1438],(input,add)=>{
 const [w,raw]=fields(input,2),a=numbers(raw),k=integer(w,1,a.length),q=[],out=[];
 const show=(msg,i)=>add(msg,strip('Array',a,Array.from({length:Math.min(k,i+1)},(_,j)=>Math.max(0,i-k+1)+j)),strip('Deque (index:value)',q.map(p=>p+':'+a[p])),strip('Window maxima',out));
 for(let i=0;i<a.length;i++){
   if(q.length&&q[0]<=i-k){const p=q.shift();show('Expired: index '+p+' just left the window.',i);}
   while(q.length&&a[q.at(-1)]<=a[i]){const p=q.pop();show('Dominated: '+a[p]+' is no larger than the newer '+a[i]+'.',i);}
   q.push(i);if(i>=k-1)out.push(a[q[0]]);show('Append index '+i+'. '+(i>=k-1?'The front gives '+a[q[0]]+'.':'The first window is still filling.'),i);
 }
},"#include <deque>\n#include <vector>\nusing namespace std;\nvector<int> slidingMaximum(const vector<int>& a,int k) {\n    deque<int> q; vector<int> out;\n    for(int i=0;i<int(a.size());++i) {\n        if(!q.empty() && q.front()<=i-k) q.pop_front();\n        while(!q.empty() && a[q.back()]<=a[i]) q.pop_back();\n        q.push_back(i);\n        if(i>=k-1) out.push_back(a[q.front()]);\n    }\n    return out;\n}",'O(n) time and O(k) auxiliary space.',[['Equal values','2;4,4,2,4,4']]);

study('answer-search',0,'Binary search on the answer','Find the smallest shipping capacity that fits a deadline.','If capacity x works, every larger capacity works. Search for the first feasible capacity.','Days; package weights in order','3;3,2,2,4,1,4',[1011,875,410],(input,add)=>{
 const [days,raw]=fields(input,2),a=numbers(raw,10,1,30),d=integer(days,1,a.length);
 let l=Math.max(...a),r=a.reduce((x,y)=>x+y,0);
 while(l<r){
   const mid=Math.floor((l+r)/2),loads=[0];
   for(const w of a){if(loads.at(-1)+w>mid)loads.push(0);loads[loads.length-1]+=w;}
   add('Capacity '+mid+' takes '+loads.length+' days. '+(loads.length<=d?'Feasible: keep it and look lower.':'Too small: discard it and everything lower.'),strip('Low · candidate · high',[l,mid,r],[1]),strip('Greedy daily loads',loads),strip('Packages',a));
   if(loads.length<=d)r=mid;else l=mid+1;
 }
 add('Minimum capacity: '+l+'.',strip('First feasible capacity',[l],[0]));
},"#include <algorithm>\n#include <numeric>\n#include <vector>\nusing namespace std;\nint minimumCapacity(const vector<int>& weights,int days) {\n    int lo=*max_element(weights.begin(),weights.end());\n    int hi=accumulate(weights.begin(),weights.end(),0);\n    while(lo<hi) {\n        int mid=lo+(hi-lo)/2, used=1, load=0;\n        for(int w:weights) {\n            if(load+w>mid){ ++used; load=0; }\n            load+=w;\n        }\n        if(used<=days) hi=mid; else lo=mid+1;\n    }\n    return lo;\n}",'O(n log S) time and O(1) auxiliary space, where S is the sum of weights.');

study('difference-array',0,'Difference arrays for range updates','Apply multiple inclusive range additions with two marks per update.','Add delta at the start and subtract it one position after the end. Prefix sums reconstruct the final array.','Length; updates left:right:delta','6;1:4:3,2:5:-1,0:0:2',[1109,1094],(input,add)=>{
 const [length,raw]=fields(input,2),n=integer(length,1,10),delta=Array(n+1).fill(0),out=[];
 const changes=raw?raw.split(','):[];
 if(changes.length>8)throw Error('Use up to eight updates.');
 for(const change of changes){
   const [l,r,v]=change.split(':').map((x,i)=>integer(x,i===2?-99:0,i===2?99:n-1));
   if(change.split(':').length!==3||l>r)throw Error('Use left:right:delta and left ≤ right.');
   delta[l]+=v;delta[r+1]-=v;add('Start '+v+' at '+l+' and cancel it at '+(r+1)+'.',strip('Difference array with sentinel',delta,[l,r+1]));
 }
 let sum=0;
 for(let i=0;i<n;i++){sum+=delta[i];out.push(sum);add('Carry the running change into index '+i+'.',strip('Difference array',delta,[i]),strip('Reconstructed array',out,[i]));}
},"#include <array>\n#include <vector>\nusing namespace std;\nvector<long long> applyRanges(int n,const vector<array<int,3>>& updates) {\n    vector<long long> delta(n+1);\n    for(auto [l,r,v]:updates){ delta[l]+=v; delta[r+1]-=v; }\n    for(int i=1;i<n;++i) delta[i]+=delta[i-1];\n    delta.pop_back();\n    return delta;\n}",'O(n + updates) time and O(n) space.');

study('window-cover',0,'Variable window with required frequencies','Find the shortest substring covering every required character.','Track how many required copies are still missing. Shrink only when the deficit is zero.','Text; required characters','adobecodebanc;abc',[76,567,438],(input,add)=>{
 const [s,t]=fields(input,2).map(x=>letters(x)),need=Array(26).fill(0);
 for(const c of t)need[c.charCodeAt(0)-97]++;
 let missing=t.length,l=0,best='',length=Infinity;
 const show=(msg,r)=>add(msg,strip('Text',[...s],Array.from({length:r-l+1},(_,i)=>l+i)),strip('Missing copies · best',[missing,best||'—']));
 for(let r=0;r<s.length;r++){
   if(need[s.charCodeAt(r)-97]-->0)missing--;
   show('Include '+s[r]+'.',r);
   while(!missing){
     if(r-l+1<length){length=r-l+1;best=s.slice(l,r+1);}
     show('The window covers the target. Record its length and try dropping '+s[l]+'.',r);
     if(++need[s.charCodeAt(l++)-97]>0)missing++;
   }
 }
 add('Shortest covering window: '+(best||'none')+'.',strip('Answer',[best||'—'],[0]));
},"#include <array>\n#include <string>\nusing namespace std;\nstring minimumWindow(const string& s,const string& t) {\n    if(t.empty()) return \"\";\n    array<int,256> need{};\n    for(unsigned char c:t) ++need[c];\n    int missing=t.size(), l=0, best=-1, length=s.size()+1;\n    for(int r=0;r<int(s.size());++r) {\n        if(need[(unsigned char)s[r]]-->0) --missing;\n        while(!missing) {\n            if(r-l+1<length){best=l;length=r-l+1;}\n            if(++need[(unsigned char)s[l++]]>0) ++missing;\n        }\n    }\n    return best<0?\"\":s.substr(best,length);\n}",'O(text length + target length) time. O(alphabet size) space.',[['Repeated required letter','cabaa;aa']]);


function binaryTree(input) {
 const parts=input.split(',');
 if(parts.length>15)throw Error('Use at most 15 level-order slots.');
 const values=parts.map(x=>x.trim()==='-'?null:integer(x,-99,99));
 if(values[0]===null||values.some((v,i)=>i&&v!==null&&values[Math.floor((i-1)/2)]===null))throw Error('Each node needs a parent. Use - for empty positions.');
 const slots=vertexNames(values.length).filter(i=>values[i]!==null),ids=new Map(slots.map((i,id)=>[i,id]));
 return {nodes:slots.map(i=>[values[i],ids.get(2*i+1)??-1,ids.get(2*i+2)??-1]),slots};
}
function treeView(nodes,active) {
 const edges=[],levels=[0];
 nodes.forEach(([,l,r],u)=>{for(const v of [l,r])if(v>=0){edges.push([u,v]);levels[v]=levels[u]+1;}});
 const view=boardGraph(nodes.map(([val])=>val),edges,active);view.levels=levels;return view;
}
const nodeCpp="#include <algorithm>\n#include <vector>\nusing namespace std;\nstruct Node { int value; Node* left = nullptr; Node* right = nullptr; };";
study('tree-traversals',3,'Binary tree traversals','Compare preorder, inorder, and postorder on the same tree.','The order depends on when you emit the node: before both children, between them, or after both.','Order (pre, in, post); level-order slots, - is empty','in;4,2,6,1,3,5,7',[144,94,145],(input,add)=>{
 const [mode,raw]=fields(input,2),{nodes}=binaryTree(raw),out=[],stack=[];
 const modes=['pre','in','post'];if(!modes.includes(mode))throw Error('Choose pre, in or post.');
 const show=(msg,u)=>add(msg,treeView(nodes,[u]),strip('Recursion stack',stack),strip('Visit order',out));
 const emit=u=>{out.push(nodes[u][0]);show('Emit '+nodes[u][0]+'.',u);};
 function visit(u){
   if(u<0)return;const [v,l,r]=nodes[u];stack.push(v);show('Enter '+v+'.',u);
   if(mode==='pre')emit(u);visit(l);
   if(mode==='in')emit(u);visit(r);
   if(mode==='post')emit(u);stack.pop();show('Return from '+v+'.',u);
 }
 visit(0);add('Traversal: '+out.join(', ')+'.',treeView(nodes,[]),strip('Visit order',out));
},nodeCpp+"\n\nenum class Order { Preorder, Inorder, Postorder };\nvector<int> traverse(Node* root, Order order) {\n    vector<int> out;\n    auto visit = [&](auto&& self,Node* node) -> void {\n        if (!node) return;\n        if (order==Order::Preorder) out.push_back(node->value);\n        self(self,node->left);\n        if (order==Order::Inorder) out.push_back(node->value);\n        self(self,node->right);\n        if (order==Order::Postorder) out.push_back(node->value);\n    };\n    visit(visit,root);\n    return out;\n}",'O(n) time and O(height) auxiliary space.',[['Preorder','pre;4,2,6,1,3,5,7'],['Postorder','post;4,2,6,1,3,5,7']]);

study('tree-returns',3,'Subtree returns: diameter and LCA','See how two child returns determine what the parent can conclude.','For diameter, combine child heights but return only one height. For LCA, the first node receiving both targets is their lowest shared ancestor.','Mode (diameter or lca); tree slots; target slots (for LCA)','diameter;4,2,6,1,3,5,7;',[543,124,236,235],(input,add)=>{
 const [mode,raw,query]=fields(input,3),{nodes,slots}=binaryTree(raw),state=Array(nodes.length).fill('·');
 const show=(msg,u)=>add(msg,treeView(nodes,u<0?[]:[u]),strip('Slot indices',slots),strip('Return by node',state,u<0?[]:[u]));
 if(mode==='diameter'){
   let best=0;
   function visit(u){if(u<0)return 0;const [,l,r]=nodes[u],a=visit(l),b=visit(r);best=Math.max(best,a+b);state[u]=1+Math.max(a,b);
    show('Child heights '+a+' and '+b+' form a path of '+(a+b)+' edges through this node. Return height '+state[u]+'.',u);return state[u];}
   visit(0);show('Diameter: '+best+' edges.',-1);return;
 }
 if(mode!=='lca')throw Error('Choose diameter or lca.');
 const targets=numbers(query,2,0,14).map(i=>slots.indexOf(i));
 if(targets.length!==2||targets.some(v=>v<0)||targets[0]===targets[1])throw Error('Enter two distinct occupied slot indices.');
 function visit(u){
   if(u<0)return -1;
   if(targets.includes(u)){state[u]=slots[u];show('Found target slot '+slots[u]+'.',u);return u;}
   const [,l,r]=nodes[u],a=visit(l),b=visit(r),out=a>=0&&b>=0?u:Math.max(a,b);
   state[u]=out<0?'none':slots[out];show(a>=0&&b>=0?'Both sides found a target. This node is the meeting point.':'Return the target or ancestor found below.',u);return out;
 }
 const u=visit(0);show('Lowest common ancestor: slot '+slots[u]+', value '+nodes[u][0]+'.',u);
},nodeCpp+"\n\nint diameter(Node* root) {\n    int best=0;\n    auto height = [&](auto&& self,Node* u) -> int {\n        if (!u) return 0;\n        int left=self(self,u->left), right=self(self,u->right);\n        best=max(best,left+right);\n        return 1+max(left,right);\n    };\n    height(height,root);\n    return best;\n}\n// Both target nodes must exist in the tree.\nNode* lca(Node* u,Node* p,Node* q) {\n    if (!u || u==p || u==q) return u;\n    Node* left=lca(u->left,p,q);\n    Node* right=lca(u->right,p,q);\n    return left && right ? u : left ? left : right;\n}",'Both algorithms take O(n) time and O(height) stack space.',[['LCA across branches','lca;4,2,6,1,3,5,7;3,6'],['One target is an ancestor','lca;4,2,6,1,3,5,7;1,4']]);

study('linked-pointers',3,'Linked-list reversal and Floyd’s cycle detection','Watch node links change, or move slow and fast pointers to detect a cycle.','For reversal, save the next link before rewiring it. For Floyd, move slow one step and fast two; if they meet, reset one pointer to the head to find the cycle entry.','Mode (reverse or floyd); list values; cycle entry index (-1 for none)','reverse;10,20,30,40;-1',[206,92,141,142],(input,add)=>{
 const [mode,raw,cycle]=fields(input,3),a=numbers(raw,8),n=a.length,entry=integer(cycle,-1,n-1),next=a.map((_,i)=>i+1<n?i+1:entry);
 const show=(msg,active=[],state=[])=>{const view=boardGraph(a,next.flatMap((v,u)=>v<0?[]:[[u,v]]),active,true);view.linear=true;add(msg,view,strip('Node index → next',next.map((v,u)=>u+' → '+(v<0?'null':v)),active),strip('Pointers',state));};
 if(mode==='reverse'){
   if(entry>=0)throw Error('Use -1 for a list without a cycle when reversing.');
   let prev=-1,u=0;show('Start with previous = null and current = head.',[u]);
   while(u>=0){const rest=next[u];next[u]=prev;show('Save next '+rest+', reverse the current arrow, then advance.',[u],['prev '+prev,'current '+u,'saved next '+rest]);prev=u;u=rest;}
   show('New head: node '+prev+'.',[prev]);return;
 }
 if(mode!=='floyd')throw Error('Choose reverse or floyd.');
 let slow=0,fast=0,met=false;show('Both pointers start at the head.',[0]);
 while(fast>=0&&next[fast]>=0){slow=next[slow];fast=next[next[fast]];show('Advance slow by one and fast by two.',[slow,fast],['slow '+slow,'fast '+fast]);if(slow===fast){met=true;break;}}
 if(!met){show('Fast reached null. The list has no cycle.');return;}
 slow=0;show('They met. Reset slow to the head and move both by one.',[slow,fast]);
 while(slow!==fast){slow=next[slow];fast=next[fast];show('Advance both once.',[slow,fast],['slow '+slow,'fast '+fast]);}
 show('Cycle entry: node '+slow+'.',[slow]);
},"struct ListNode { int value; ListNode* next = nullptr; };\nListNode* reverseList(ListNode* head) {\n    ListNode* previous=nullptr;\n    while (head) {\n        ListNode* next=head->next;\n        head->next=previous;\n        previous=head;\n        head=next;\n    }\n    return previous;\n}\nListNode* cycleEntry(ListNode* head) {\n    ListNode *slow=head,*fast=head;\n    while (fast && fast->next) {\n        slow=slow->next;\n        fast=fast->next->next;\n        if (slow==fast) {\n            for (slow=head; slow!=fast; slow=slow->next) fast=fast->next;\n            return slow;\n        }\n    }\n    return nullptr;\n}",'O(n) time and O(1) auxiliary space.',[['Floyd with a cycle','floyd;10,20,30,40,50;1'],['Floyd without a cycle','floyd;10,20,30,40;-1']]);

study('backtrack-choices',5,'Subsets and unique permutations','Watch choices grow and undo in a depth-first search.','Subsets advance a start index. Permutations track which indices are used. Sort first so equal unused siblings can be skipped.','Mode (subset or permute); array up to five values','permute;1,1,2',[78,90,46,47],(input,add)=>{
 const [mode,raw]=fields(input,2),a=numbers(raw,5).sort((x,y)=>x-y),path=[],used=Array(a.length).fill(false),out=[];
 const decisions=[{parent:-1,depth:0,label:'∅',children:[]}],branch=[0];
 const show=(msg,i=-1)=>{
   // Keep only the current branch and its direct sibling choices in view.
   const visible=new Set(branch);
   for(const parent of branch)for(const child of decisions[parent].children)visible.add(child);
   const ids=[...visible].sort((a,b)=>a-b),indexOf=new Map(ids.map((id,i)=>[id,i]));
   const tree=boardGraph(ids.map(id=>decisions[id].label),ids.slice(1).map(id=>[indexOf.get(decisions[id].parent),indexOf.get(id)]),branch.map(id=>indexOf.get(id)));
   tree.levels=ids.map(id=>decisions[id].depth);
   add(msg,tree,strip('Sorted input',a,i<0?[]:[i]),strip('Current path',path),strip('Output (latest 12)',out.slice(-12)));
 };
 if(!['subset','permute'].includes(mode))throw Error('Choose subset or permute.');
 function visit(start){
   if(mode==='subset'||path.length===a.length){out.push('['+path.join(',')+']');show('Record the current path.');if(mode==='permute')return;}
   for(let i=start;i<a.length;i++){
     if(mode==='permute'&&used[i])continue;
     if(i>start&&a[i]===a[i-1]&&(mode==='subset'||!used[i-1])){show('Skip an identical sibling at this depth.',i);continue;}
     const parent=branch.at(-1),node=decisions.length;
     decisions[parent].children.push(node);decisions.push({parent,depth:branch.length,label:a[i],children:[]});branch.push(node);
     path.push(a[i]);used[i]=true;show('Choose '+a[i]+' and recurse.',i);visit(mode==='subset'?i+1:0);
     used[i]=false;path.pop();branch.pop();show('Undo the choice before trying its sibling.',i);
   }
 }
 visit(0);show('Total distinct answers: '+out.length+'.');
},"#include <algorithm>\n#include <vector>\nusing namespace std;\nvector<vector<int>> enumerate(vector<int> a,bool permutations) {\n    sort(a.begin(),a.end());\n    int n=a.size();\n    vector<vector<int>> out;\n    vector<int> path, used(n);\n    auto dfs = [&](auto&& self,int start) -> void {\n        if (!permutations || int(path.size())==n) {\n            out.push_back(path);\n            if (permutations) return;\n        }\n        for (int i=start;i<n;++i) {\n            if (permutations && used[i]) continue;\n            if (i>start && a[i]==a[i-1] && (!permutations || !used[i-1])) continue;\n            used[i]=1; path.push_back(a[i]);\n            self(self,permutations?0:i+1);\n            path.pop_back(); used[i]=0;\n        }\n    };\n    dfs(dfs,0);\n    return out;\n}",'Search grows exponentially: up to 2ⁿ subsets or n! permutations. Copying an answer costs up to O(n).', [['Subsets with duplicates','subset;1,2,2']]);

study('queens',5,'N-Queens constraint pruning','Place one queen per row and watch the search backtrack.','Two queens attack if they share a column, row−column diagonal, or row+column diagonal.','Board size (1–5)','4',[51,52,37],(input,add)=>{
 const n=integer(input,1,5),board=Array(n*n).fill('·'),col=new Set(),up=new Set(),down=new Set();let total=0;
 const show=(msg,active=[])=>add(msg,strip('Chessboard',board,active,n),strip('Solutions found',[total]));
 function visit(r){
   if(r===n){total++;show('Complete placement. Record this solution.');return;}
   for(let c=0;c<n;c++){
     const i=r*n+c;
     if(col.has(c)||up.has(r-c)||down.has(r+c)){show('Prune ('+r+','+c+'): attacked by an earlier queen.',[i]);continue;}
     col.add(c);up.add(r-c);down.add(r+c);board[i]='♛';show('Place a queen at ('+r+','+c+').',[i]);visit(r+1);
     col.delete(c);up.delete(r-c);down.delete(r+c);board[i]='·';show('Undo the queen at ('+r+','+c+').',[i]);
   }
 }
 visit(0);show('Search complete. Solutions: '+total+'.');
},"#include <vector>\nusing namespace std;\nint countQueens(int n) {\n    if (n<=0) return 0;\n    vector<int> col(n), up(2*n-1), down(2*n-1);\n    int count=0;\n    auto dfs = [&](auto&& self,int r) -> void {\n        if (r==n) { ++count; return; }\n        for (int c=0;c<n;++c) {\n            int a=r-c+n-1,b=r+c;\n            if (col[c] || up[a] || down[b]) continue;\n            col[c]=up[a]=down[b]=1;\n            self(self,r+1);\n            col[c]=up[a]=down[b]=0;\n        }\n    };\n    dfs(dfs,0);\n    return count;\n}",'At most O(n × n!) time scanning candidate columns and O(n) auxiliary space.',[['No solution','3']]);


function studyHeap(before) {
 const a=[];
 return {a,peek:()=>a[0],push(value){
   let i=a.length;a.push(value);
   while(i>0){const p=(i-1)>>1;if(!before(a[i],a[p]))break;[a[i],a[p]]=[a[p],a[i]];i=p;}
 },pop(){
   const root=a[0],last=a.pop();
   if(a.length){
     a[0]=last;let i=0;
     while(2*i+1<a.length){
       let c=2*i+1;if(c+1<a.length&&before(a[c+1],a[c]))c++;
       if(!before(a[c],a[i]))break;
       [a[i],a[c]]=[a[c],a[i]];i=c;
     }
   }
   return root;
 }};
}
study('heap-top-k',4,'Top K with a bounded heap','Keep the k largest values seen so far using a min-heap.','The root is the smallest retained value. If the heap size exceeds k, remove that root.','K; array','3;7,2,9,4,9,1',[215,347,703],(input,add)=>{
 const [raw,values]=fields(input,2),a=numbers(values),k=integer(raw,1,a.length),h=studyHeap((a,b)=>a<b);
 for(let i=0;i<a.length;i++){
   h.push(a[i]);add('Push '+a[i]+'.',strip('Input',a,[i]),strip('Min-heap, root first',h.a,[0]));
   if(h.a.length>k){const x=h.pop();add('Discard '+x+' because this heap keeps only '+k+' values.',strip('Min-heap',h.a,[0]));}
 }
 add('Top values: '+[...h.a].sort((a,b)=>b-a).join(', ')+'.',strip('Retained values',h.a));
},"#include <functional>\n#include <queue>\n#include <vector>\nusing namespace std;\nvector<int> topK(const vector<int>& values,int k) {\n    priority_queue<int,vector<int>,greater<int>> heap;\n    for(int v:values){heap.push(v);if(int(heap.size())>k)heap.pop();}\n    vector<int> out(heap.size());\n    for(int i=int(out.size())-1;i>=0;--i){out[i]=heap.top();heap.pop();}\n    return out;\n}",'O(n log(k + 1)) time and O(k) space.');

study('kway',4,'K-way merge','Merge sorted lists by picking the smallest current head.','Only the head of each nonempty list is a candidate. After popping it, push the next value from that same list.','Sorted lists separated by /','1,4,8/2,5/3,6,9',[23,373,632],(input,add)=>{
 const groups=input.split('/').map(x=>numbers(x,6));
 if(groups.length>5||groups.some(a=>a.some((v,i)=>i&&v<a[i-1])))throw Error('Use up to five lists already sorted in ascending order.');
 const h=studyHeap((a,b)=>a[0]===b[0]?a[1]<b[1]:a[0]<b[0]),out=[];
 groups.forEach((a,i)=>h.push([a[0],i,0]));
 const show=msg=>add(msg,...groups.map((a,i)=>strip('List '+i,a,h.a.filter(e=>e[1]===i).map(e=>e[2]))),strip('Heap (value@list)',h.a.map(([v,g])=>v+'@'+g)),strip('Merged output',out));
 show('Seed the heap with one head per list.');
 while(h.a.length){const [v,g,i]=h.pop();out.push(v);if(i+1<groups[g].length)h.push([groups[g][i+1],g,i+1]);show('Emit '+v+' and advance only list '+g+'.');}
},"#include <functional>\n#include <queue>\n#include <tuple>\n#include <vector>\nusing namespace std;\nvector<int> mergeLists(const vector<vector<int>>& lists) {\n    using Entry=tuple<int,int,int>;\n    priority_queue<Entry,vector<Entry>,greater<Entry>> heap;\n    for(int i=0;i<int(lists.size());++i) if(!lists[i].empty()) heap.emplace(lists[i][0],i,0);\n    vector<int> out;\n    while(!heap.empty()) {\n        auto [v,i,j]=heap.top();heap.pop();out.push_back(v);\n        if(++j<int(lists[i].size()))heap.emplace(lists[i][j],i,j);\n    }\n    return out;\n}",'O(N log(k + 1)) time and O(k) auxiliary space for N values across k lists.');

study('median-heaps',4,'Running median with two heaps','Maintain the median as a stream grows.','A max-heap holds the lower half, a min-heap holds the upper half. The lower half has the same size or one extra value.','Stream of values','5,2,8,1,9,3',[295,1825],(input,add)=>{
 const a=numbers(input),left=studyHeap((a,b)=>a>b),right=studyHeap((a,b)=>a<b);
 const show=(msg,i,median='—')=>add(msg,strip('Stream',a,[i]),strip('Lower max-heap',left.a,[0]),strip('Upper min-heap',right.a,[0]),strip('Median',[median]));
 a.forEach((v,i)=>{
   const low=!left.a.length||v<=left.peek();
   (low?left:right).push(v);show('Insert '+v+' into the '+(low?'lower':'upper')+' half.',i);
   if(left.a.length>right.a.length+1)right.push(left.pop());
   if(right.a.length>left.a.length)left.push(right.pop());
   const median=left.a.length===right.a.length?(left.peek()+right.peek())/2:left.peek();
   show('Balance the sizes and read the root or the two roots. Median: '+median+'.',i,median);
 });
},"#include <functional>\n#include <queue>\n#include <vector>\nusing namespace std;\nstruct RunningMedian {\n    priority_queue<int> lower;\n    priority_queue<int,vector<int>,greater<int>> upper;\n    void add(int v) {\n        if(lower.empty() || v<=lower.top()) lower.push(v); else upper.push(v);\n        if(lower.size()>upper.size()+1){upper.push(lower.top());lower.pop();}\n        if(upper.size()>lower.size()){lower.push(upper.top());upper.pop();}\n    }\n    double median() const {\n        return lower.size()>upper.size()?lower.top():(lower.top()/2.0+upper.top()/2.0);\n    }\n};",'O(log n) per insert, O(1) to read a nonempty stream’s median, O(n) space.');

study('interval-goals',4,'Interval scheduling and overlap counting','Compare the maximum compatible schedule with peak concurrency using the same intervals.','For scheduling, take the earliest finish. For concurrency, sweep event times. These examples use half-open intervals, so ending at t frees a room before a start at t.','Mode (schedule or overlap); intervals start:end','schedule;1:4,2:3,3:5,5:6,4:8',[435,452,253,56],(input,add)=>{
 const [mode,raw]=fields(input,2),parts=raw.split(',');
 if(parts.length>9||parts.some(s=>!/^-?\d+:-?\d+$/.test(s.trim())))throw Error('Use up to nine start:end intervals.');
 const a=parts.map(p=>p.split(':').map(v=>integer(v,-99,99)));
 if(a.some(([l,r])=>l>=r)||!['schedule','overlap'].includes(mode))throw Error('Choose schedule or overlap and make each start less than its end.');
 const label=([l,r])=>'['+l+','+r+')';
 if(mode==='schedule'){
   a.sort((a,b)=>a[1]-b[1]||a[0]-b[0]);const taken=[];let end=-Infinity;
   a.forEach((entry,i)=>{const [l,r]=entry,ok=l>=end;if(ok){taken.push(label(entry));end=r;}add(ok?'Take '+label(entry)+' and keep its finish as the next boundary.':'Skip '+label(entry)+' because it overlaps the last choice.',strip('Earliest finish first',a.map(label),[i]),strip('Compatible choices',taken));});
   add('Maximum compatible count: '+taken.length+'.',strip('Schedule',taken));return;
 }
 const events=a.flatMap(([l,r])=>[[l,1],[r,-1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let active=0,best=0;
 events.forEach(([time,delta],i)=>{active+=delta;best=Math.max(best,active);add((delta<0?'End':'Start')+' at '+time+'. Active intervals: '+active+'.',strip('Events (time:change)',events.map(([t,d])=>t+':'+d),[i]),strip('Active · peak',[active,best]));});
 add('Peak concurrent intervals: '+best+'.',strip('Minimum rooms',[best],[0]));
},"#include <algorithm>\n#include <limits>\n#include <utility>\n#include <vector>\nusing namespace std;\nint compatibleCount(vector<pair<int,int>> intervals) {\n    sort(intervals.begin(),intervals.end(),[](auto a,auto b){\n        return make_pair(a.second,a.first)<make_pair(b.second,b.first);\n    });\n    int end=numeric_limits<int>::min(), chosen=0;\n    for(auto [l,r]:intervals)if(l>=end){end=r;++chosen;}\n    return chosen;\n}\nint peakOverlap(const vector<pair<int,int>>& intervals) {\n    vector<pair<int,int>> events;\n    for(auto [l,r]:intervals){events.emplace_back(l,1);events.emplace_back(r,-1);}\n    sort(events.begin(),events.end());\n    int active=0,peak=0;\n    for(auto [time,delta]:events){active+=delta;peak=max(peak,active);}\n    return peak;\n}",'Both take O(n log n) time. The event sweep uses O(n) space.',[['Same intervals: count overlap','overlap;1:4,2:3,3:5,5:6,4:8']]);


study('fenwick-inversions',7,'Coordinate compression and Fenwick inversion counts','Count smaller values to the right even when the original values are far apart.','Compress equal values to the same rank. Prefix(rank − 1) counts strictly smaller values already inserted.','Array of values','8,-4,8,2,-4',[315,493,327],(input,add)=>{
 const a=numbers(input),sorted=[...new Set(a)].sort((a,b)=>a-b),ranks=a.map(x=>sorted.indexOf(x)+1),bit=Array(sorted.length+1).fill(0);let total=0;
 add('Sort the distinct values and give them consecutive ranks.',strip('Array',a),strip('Sorted distinct values',sorted),strip('Rank at each index',ranks));
 for(let i=a.length-1;i>=0;i--){
   let smaller=0;const read=[],write=[];
   for(let x=ranks[i]-1;x>0;x-=x&-x){smaller+=bit[x];read.push(x-1);}
   total+=smaller;add('Index '+i+' has '+smaller+' strictly smaller values to its right.',strip('Ranks',ranks,[i]),strip('Fenwick cells (start at rank 1)',bit.slice(1),read),strip('Inversions so far',[total]));
   for(let x=ranks[i];x<bit.length;x+=x&-x){bit[x]++;write.push(x-1);}
   add('Insert this rank after querying it.',strip('Ranks',ranks,[i]),strip('Fenwick cells',bit.slice(1),write));
 }
 add('Total inversions: '+total+'.',strip('Answer',[total],[0]));
},"#include <algorithm>\n#include <vector>\nusing namespace std;\nlong long inversions(const vector<int>& values) {\n    vector<int> keys=values;\n    sort(keys.begin(),keys.end());\n    keys.erase(unique(keys.begin(),keys.end()),keys.end());\n    vector<int> bit(keys.size()+1);\n    long long out=0;\n    for(int i=int(values.size())-1;i>=0;--i) {\n        int rank=int(lower_bound(keys.begin(),keys.end(),values[i])-keys.begin())+1;\n        for(int x=rank-1;x>0;x-=x&-x)out+=bit[x];\n        for(int x=rank;x<int(bit.size());x+=x&-x)++bit[x];\n    }\n    return out;\n}",'O(n log n) time and O(n) space.',[['Equal values are excluded','3,3,3']]);

study('lazy-sum',7,'Lazy segment tree for range addition','Add to an entire range, then query a subrange to see a deferred update move down the tree.','A fully covered node updates its sum immediately and stores a lazy tag for its descendants. Push the tag only when you need to descend.','Array; update left:right:delta; query left:right (inclusive)','2,4,3,7;0:3:2;1:2',[2569,307,699],(input,add)=>{
 const [raw,update,query]=fields(input,3),a=numbers(raw,7),n=a.length;
 function parseRange(raw,k){
   const vals=raw.split(':');if(vals.length!==k)throw Error('Use the range format shown.');
   const result=vals.map((s,i)=>integer(s,i===2?-99:0,i===2?99:n-1));
   if(result[0]>result[1])throw Error('The left endpoint must be at most the right endpoint.');
   return result;
 }
 const [ul,ur,delta]=parseRange(update,3),[ql,qr]=parseRange(query,2);
 const nodes=[],edges=[],levels=[];
 function build(l,r,depth){const u=nodes.length,node={l,r,sum:0,lazy:0,next:[]};nodes.push(node);levels.push(depth);
   if(l===r)node.sum=a[l];else{const mid=(l+r)>>1;node.next=[build(l,mid,depth+1),build(mid+1,r,depth+1)];for(const v of node.next)edges.push([u,v]);node.sum=node.next.reduce((s,v)=>s+nodes[v].sum,0);}return u;
 }
 build(0,n-1,0);
 const show=(msg,ids=[])=>{
   const g=boardGraph(nodes.map(({l,r})=>l+'–'+r),edges,ids);g.levels=levels;
   add(msg,g,strip('Node sums (tree order)',nodes.map(t=>t.sum),ids),strip('Pending lazy additions',nodes.map(t=>t.lazy),ids));
 };
 function apply(u,v){const t=nodes[u];t.sum+=v*(t.r-t.l+1);if(t.next.length)t.lazy+=v;}
 function push(u){const t=nodes[u];if(!t.lazy)return;for(const v of t.next)apply(v,t.lazy);t.lazy=0;show('Push the pending addition to both children.',t.next);}
 function modify(u){const t=nodes[u];if(ur<t.l||t.r<ul)return;if(ul<=t.l&&t.r<=ur){apply(u,delta);show('Fully covered range. Update its sum and defer any descendant changes.',[u]);return;}
   push(u);for(const v of t.next)modify(v);t.sum=t.next.reduce((s,v)=>s+nodes[v].sum,0);show('Merge the two updated child sums.',[u]);}
 function sum(u){const t=nodes[u];if(qr<t.l||t.r<ql)return 0;if(ql<=t.l&&t.r<=qr){show('Use this stored sum for the query.',[u]);return t.sum;}
   push(u);return t.next.reduce((s,v)=>s+sum(v),0);}
 show('Build range sums. All lazy tags start at zero.');modify(0);
 show('Begin the subrange query.');const out=sum(0);show('Query result: '+out+'.');
},"#include <vector>\nusing namespace std;\n// Construct with a nonempty array. Endpoints are zero-based and inclusive.\nclass LazySum {\n    int n;\n    vector<long long> sum, lazy;\n    void build(int u,int l,int r,const vector<int>& a) {\n        if(l==r){sum[u]=a[l];return;}\n        int m=(l+r)/2;\n        build(2*u,l,m,a);build(2*u+1,m+1,r,a);\n        sum[u]=sum[2*u]+sum[2*u+1];\n    }\n    void apply(int u,int l,int r,long long x){sum[u]+=x*(r-l+1);if(l!=r)lazy[u]+=x;}\n    void push(int u,int l,int r) {\n        if(!lazy[u])return;\n        int m=(l+r)/2;\n        apply(2*u,l,m,lazy[u]);apply(2*u+1,m+1,r,lazy[u]);lazy[u]=0;\n    }\n    void add(int u,int l,int r,int a,int b,long long x) {\n        if(r<a||b<l)return;\n        if(a<=l&&r<=b){apply(u,l,r,x);return;}\n        push(u,l,r);int m=(l+r)/2;\n        add(2*u,l,m,a,b,x);add(2*u+1,m+1,r,a,b,x);sum[u]=sum[2*u]+sum[2*u+1];\n    }\n    long long get(int u,int l,int r,int a,int b) {\n        if(r<a||b<l)return 0;\n        if(a<=l&&r<=b)return sum[u];\n        push(u,l,r);int m=(l+r)/2;\n        return get(2*u,l,m,a,b)+get(2*u+1,m+1,r,a,b);\n    }\npublic:\n    explicit LazySum(const vector<int>& values):n(values.size()),sum(4*n),lazy(4*n) {\n        build(1,0,n-1,values);\n    }\n    void add(int left,int right,long long delta){add(1,0,n-1,left,right,delta);}\n    long long rangeSum(int left,int right){return get(1,0,n-1,left,right);}\n};",'O(n) build and space. O(log n) per range add or range sum.');

study('sparse-min',7,'Sparse table for static range minimum','Build power-of-two blocks, then answer a minimum query from two blocks.','Minimum is idempotent. Overlapping blocks are safe because repeating a value cannot change the minimum.','Array; inclusive range left:right','8,6,4,9,2,5,1,7;1:5',[2407,239,1851],(input,add)=>{
 const [raw,query]=fields(input,2),a=numbers(raw),n=a.length,[l,r]=query.split(':').map(s=>integer(s,0,n-1));
 if(query.split(':').length!==2||l>r)throw Error('Enter left:right with left ≤ right.');
 const dp=[a],rows=()=>dp.map((row,i)=>strip('Block size '+(1<<i),row));
 add('A size-one block stores the original value.',...rows());
 for(let k=1;(1<<k)<=n;k++){
   const half=1<<(k-1),line=[];
   for(let i=0;i+(1<<k)<=n;i++)line.push(Math.min(dp[k-1][i],dp[k-1][i+half]));
   dp.push(line);add('Build size '+(1<<k)+' from two adjacent size '+half+' blocks.',...rows());
 }
 const k=Math.floor(Math.log2(r-l+1)),j=r-(1<<k)+1,out=Math.min(dp[k][l],dp[k][j]);
 add('Take the smaller of the two highlighted block minima: '+out+'.',strip('Query endpoints',[l,r]),strip('Blocks of size '+(1<<k),dp[k],[l,j]),strip('Minimum',[out],[0]));
},"#include <algorithm>\n#include <vector>\nusing namespace std;\nclass SparseMin {\n    vector<int> log;\n    vector<vector<int>> table;\npublic:\n    explicit SparseMin(const vector<int>& a):log(a.size()+1),table{a} {\n        int n=a.size();\n        for(int i=2;i<=n;++i)log[i]=log[i/2]+1;\n        for(int k=1;(1<<k)<=n;++k) {\n            vector<int> row(n-(1<<k)+1);\n            for(int i=0;i<int(row.size());++i)\n                row[i]=min(table[k-1][i],table[k-1][i+(1<<(k-1))]);\n            table.push_back(row);\n        }\n    }\n    int rangeMin(int l,int r) const {\n        int k=log[r-l+1];\n        return min(table[k][l],table[k][r-(1<<k)+1]);\n    }\n};",'O(n log n) preprocessing and space. O(1) per range minimum query.');

study('xor-cancel',8,'XOR cancellation','Cancel pairs of equal numbers using one accumulator.','XOR is associative and commutative. A value XOR itself is zero; zero XOR a value leaves it unchanged.','Array of nonnegative integers','4,1,2,1,2',[136,137,260],(input,add)=>{
 const a=numbers(input,10,0,63),binary=x=>x.toString(2).padStart(6,'0');let total=0;
 a.forEach((x,i)=>{const old=total;total^=x;add('XOR the next value '+x+' with the accumulator.',strip('Input',a,[i]),strip('Old bits · next bits · new bits',[binary(old),binary(x),binary(total)],[2]));});
 add('XOR = '+total+'. This is the unique value when exactly one appears once and all others appear twice.',strip('Answer',[total],[0]));
},"#include <vector>\nusing namespace std;\nint singleNumber(const vector<int>& values) {\n    int answer=0;\n    for(int v:values)answer^=v;\n    return answer;\n}",'O(n) time and O(1) space.');

study('subset-mask',8,'Subset masks','Turn each binary mask into a choice of input elements.','Bit i selects input element i. Counting masks from 0 through 2ⁿ − 1 visits every subset of positions.','Array up to five values','7,2,5',[78,90,416],(input,add)=>{
 const a=numbers(input,5),n=a.length;
 for(let mask=0;mask<(1<<n);mask++){
   const active=vertexNames(n).filter(i=>mask&(1<<i));
   add('Mask '+mask+' selects '+active.length+' position(s).',strip('Input positions (bit 0 on the left)',a,active),strip('Mask bits in input order',a.map((_,i)=>(mask>>i)&1),active),strip('Selected values',active.map(i=>a[i])));
 }
},"#include <vector>\nusing namespace std;\n// Small n. Equal values at separate positions are distinct choices.\nvector<vector<int>> subsetsByMask(const vector<int>& a) {\n    vector<vector<int>> out;\n    int n=a.size();\n    for(unsigned mask=0;mask<(1u<<n);++mask) {\n        vector<int> subset;\n        for(int i=0;i<n;++i)if(mask&(1u<<i))subset.push_back(a[i]);\n        out.push_back(subset);\n    }\n    return out;\n}",'O(n × 2ⁿ) time and output space.');

study('sieve',8,'Sieve of Eratosthenes','Mark composite numbers and keep the primes that survive.','Start crossing off at p². Each smaller multiple of p already has a smaller factor.','List primes up to N (2–48)','30',[204,952],(input,add)=>{
 const n=integer(input,2,48),composite=Array(n+1).fill(false),values=vertexNames(n-1).map(i=>i+2);
 const show=(msg,a=[])=>add(msg,strip('Numbers (× marks a composite)',values.map(v=>composite[v]?'×'+v:v),a));
 show('Start with candidates 2 through '+n+'.');
 for(let p=2;p*p<=n;p++)if(!composite[p]){
   const crossed=[];for(let v=p*p;v<=n;v+=p){composite[v]=true;crossed.push(v-2);}
   show('Prime '+p+': mark its multiples from '+p*p+' onward.',crossed);
 }
 const primes=values.filter(v=>!composite[v]);add('Found '+primes.length+' primes.',strip('Primes',primes));
},"#include <vector>\nusing namespace std;\nvector<int> sieve(int n) {\n    vector<bool> composite(n+1);\n    for(int p=2;p<=n/p;++p)if(!composite[p])\n        for(long long x=1LL*p*p;x<=n;x+=p)composite[x]=true;\n    vector<int> primes;\n    for(int v=2;v<=n;++v)if(!composite[v])primes.push_back(v);\n    return primes;\n}",'O(n log log n) time and O(n) space.');

study('binary-power',8,'Binary exponentiation','Raise a base to a large power by processing exponent bits.','An odd exponent contributes the current base to the result. Square the base and halve the exponent to process the remaining bits.','Base; nonnegative exponent; modulus','3;13;100',[50,372],(input,add)=>{
 const [base,exponent,mod]=fields(input,3);const m=integer(mod,1,1000);let b=(integer(base,-99,99)%m+m)%m,e=integer(exponent,0,100000),out=1%m;
 add('Initialize the result to 1 modulo '+m+'.',strip('Base · exponent · result',[b,e,out]));
 while(e){
   const take=e%2;if(take)out=out*b%m;
   add(take?'Low bit is 1. Multiply by the current base.':'Low bit is 0. Skip multiplication.',strip('Base · exponent · result',[b,e,out],take?[2]:[]));
   b=b*b%m;e=Math.floor(e/2);
   add('Square the base and shift the exponent right.',strip('Base · exponent · result',[b,e,out],[0,1]));
 }
 add('Final modular power: '+out+'.',strip('Answer',[out],[0]));
},"// Positive int modulus; the intermediate product fits in long long.\nint modularPower(int base,unsigned exponent,int modulus) {\n    long long b=(base%modulus+1LL*modulus)%modulus, out=1%modulus;\n    while(exponent) {\n        if(exponent&1u)out=out*b%modulus;\n        b=b*b%modulus;\n        exponent>>=1;\n    }\n    return int(out);\n}",'O(log(exponent + 1)) time and O(1) space.',[['Exponent zero','3;0;100']]);
