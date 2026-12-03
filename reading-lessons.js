const readingLessons = new Map([
  [
    312,
    {
      "goal": "Pop every balloon. Each pop earns the product of its value and its two current neighbors. A missing neighbor counts as 1. Return the maximum total coins.",
      "example": "[3, 1, 5, 8] → 167 coins",
      "context": "Popping 1, 5, 3, then 8 earns 15 + 120 + 24 + 8.",
      "baseline": "Try every pop order. Each first choice changes the remaining neighbors, so continuing this way branches into n! orders.",
      "hint": "Which choice would leave both outside neighbors in place?",
      "insight": "Choose the last balloon inside the interval and keep the two boundary balloons until that pop.",
      "method": "Let dp[l][r] be the best score strictly between two surviving boundaries. For each possible last balloon k, add dp[l][k], dp[k][r], and a[l] × a[k] × a[r]. Fill shorter intervals first.",
      "proof": "Until k is popped, it separates the two sides, so each can be optimized independently. When k goes last, l and r are its remaining neighbors. Every legal sequence has some last balloon, and the recurrence tries each one.",
      "edge": "A one-balloon input [5] earns 5, from 1 × 5 × 1. An interval with adjacent boundaries earns zero.",
      "walk": [
        [
          "[3, 1, 5, 8]",
          "Pop 1 between 3 and 5",
          "[3, 5, 8] · 15 coins"
        ],
        [
          "[3, 5, 8]",
          "Pop 5 between 3 and 8",
          "[3, 8] · 135 coins"
        ],
        [
          "[3, 8]",
          "Pop 3, then 8",
          "Empty · 167 coins"
        ]
      ],
      "practice": [
        [
          1039,
          "Practice scoring a split using fixed boundaries."
        ],
        [
          1547,
          "Choose which cut splits an interval into two subproblems."
        ],
        [
          1130,
          "Compare interval DP with a greedy stack solution."
        ]
      ],
      "lab": "burst"
    }
  ],
  [
    743,
    {
      "goal": "Given directed travel times between nodes and a starting node, return the first time by which every node has received the signal. Return −1 if even one node is unreachable.",
      "example": "Edges 1→2 (9), 1→3 (2), 3→2 (3), 2→4 (1), start 1 → 6",
      "context": "Shortest arrival times are 0, 5, 2, and 6. The last arrival determines the answer.",
      "baseline": "Enumerate paths from the source and take the cheapest to each node. The number of possible simple paths can grow exponentially.",
      "hint": "Does the first route you discover to a node have to be the fastest?",
      "insight": "Keep tentative arrival times and use a min-heap to process the smallest one first.",
      "method": "Set the source time to 0. When you take a heap entry, skip it if a better arrival is already recorded. For each outgoing edge, try the new time and enqueue it if it improves the old one. This update is called relaxation.",
      "proof": "The smallest current arrival cannot be improved via a still-unprocessed node because edge weights are nonnegative. A stale heap entry was superseded already. Once all reachable distances are known, the largest one is the broadcast time.",
      "edge": "If the input has an isolated node, one time stays infinite and the answer is −1.",
      "walk": [
        [
          "Start at 1",
          "Try direct edges",
          "d(2) = 9, d(3) = 2"
        ],
        [
          "Next cheapest is 3 at 2",
          "Try 3→2 with cost 3",
          "d(2) drops to 5"
        ],
        [
          "Next cheapest is 2 at 5",
          "Try 2→4 with cost 1",
          "d(4) = 6; final answer 6"
        ]
      ],
      "practice": [
        [
          994,
          "Start with shortest arrival times when each move costs one."
        ],
        [
          1368,
          "Explore a grid where edges cost only zero or one."
        ],
        [
          787,
          "Add a stop limit so the vertex alone is no longer enough state."
        ]
      ],
      "lab": "dijkstra"
    }
  ],
  [
    239,
    {
      "goal": "Given an array and a valid window width k, return the maximum in every consecutive block of k values, from left to right.",
      "example": "[4, 2, 5, 1], k = 2 → [4, 5, 5]",
      "context": "The windows are [4,2], [2,5], and [5,1].",
      "baseline": "Rescan each complete window. This takes O(nk) because neighboring windows share most of their contents.",
      "hint": "Can a newer value make an older value irrelevant before the older one expires?",
      "insight": "Keep candidate indices in a deque, a queue you can remove from either end.",
      "method": "Remove expired indices from the front. Remove values smaller than or equal to the incoming value from the back, then append the new index. For each full window, read its maximum from the front.",
      "proof": "Every removed back candidate has a newer value at least as large that lasts longer. Every removed front candidate is outside the window. The remaining candidates decrease by value, so the first one wins.",
      "edge": "With [4,4,2], k = 2, the result is [4,4]. Store indices so the two equal values have different expiration times.",
      "walk": [
        [
          "Deque holds indices for 4 and 2",
          "Remove 4 as it expires",
          "Output so far: [4]"
        ],
        [
          "Deque holds 2",
          "New value 5 removes 2 from the back",
          "Output becomes [4,5]"
        ],
        [
          "Deque holds 5",
          "Append 1 without displacing 5",
          "Output becomes [4,5,5]"
        ]
      ],
      "practice": [
        [
          739,
          "Learn how a monotonic structure drops dominated candidates."
        ],
        [
          1438,
          "Maintain both a minimum and a maximum as the window grows."
        ],
        [
          862,
          "Apply a monotonic deque to prefix sums."
        ]
      ],
      "lab": "mono-deque"
    }
  ],
  [
    76,
    {
      "goal": "Return the shortest contiguous part of s containing every character of t, including repeated copies. Return an empty string if no such window exists.",
      "example": "s = adobecodebanc, t = abc → banc",
      "context": "The answer contains b, a, and c in a block of length four.",
      "baseline": "Check all substrings and count the letters in them. Many nearby substrings repeat the same counting work.",
      "hint": "Once the current window covers the target, which end can move to make it shorter?",
      "insight": "Track how many required character copies are still missing.",
      "method": "Move the right end until all required copies are present. Save the best answer, then move the left end while the window remains valid. Repeat to the end.",
      "proof": "For each right endpoint, shrinking past extra characters finds the shortest valid window ending there. After a required copy is lost, shrinking farther cannot restore it.",
      "edge": "For s = cabaa and t = aa, the answer is aa. Tracking only distinct required characters would incorrectly accept a single a.",
      "walk": [
        [
          "Read through adobec",
          "All three letters first appear together",
          "Record adobec"
        ],
        [
          "Continue to the next required occurrences",
          "Drop redundant leading characters when valid",
          "Keep improving the best length"
        ],
        [
          "Read the final c",
          "Shrink until dropping b would invalidate it",
          "Record banc"
        ]
      ],
      "practice": [
        [
          3,
          "Practice moving the same two pointers with a simpler validity rule."
        ],
        [
          567,
          "Check required frequencies in a fixed-width window."
        ],
        [
          992,
          "Count windows by turning exact counts into two at-most counts."
        ]
      ],
      "lab": "window-cover"
    }
  ],
  [
    206,
    {
      "goal": "Given the head of a singly linked list, reverse all next pointers and return the new head. Reuse the original nodes.",
      "example": "1 → 2 → 3 → null becomes 3 → 2 → 1 → null",
      "context": "Node 3 becomes the head and the old head becomes the tail.",
      "baseline": "Collect all the nodes in an array and reconnect them in reverse order. That works but uses O(n) extra space.",
      "hint": "Which pointer would you lose if you rewired the first node immediately?",
      "insight": "Save the next node before turning the current link backward.",
      "method": "Advance three roles: previous is the reversed prefix, current is the node to change, and saved next is where to continue. Return previous after current reaches null.",
      "proof": "After each iteration previous is the head of the reversed prefix, and current still points to the untouched suffix. Each iteration moves one node from the suffix to the prefix.",
      "edge": "An empty list returns null. A one-node list returns the same node, still pointing to null.",
      "walk": [
        [
          "prev = null, current = 1",
          "Save 2, redirect 1",
          "1 → null; current = 2"
        ],
        [
          "prev = 1, current = 2",
          "Save 3, redirect 2",
          "2 → 1 → null; current = 3"
        ],
        [
          "prev = 2, current = 3",
          "Save null, redirect 3",
          "3 → 2 → 1 → null"
        ]
      ],
      "practice": [
        [
          21,
          "Practice saving and advancing links while reusing list nodes."
        ],
        [
          92,
          "Reverse a sublist and reconnect its two boundaries."
        ],
        [
          25,
          "Repeat the reversal for each complete group."
        ]
      ],
      "lab": "linked-pointers"
    }
  ],
  [
    543,
    {
      "goal": "Return the number of edges on a longest path between any two nodes in a binary tree. The path can pass through any node.",
      "example": "Tree [1,2,3,4,5] in level order → 3 edges",
      "context": "One longest path is 4 → 2 → 1 → 3.",
      "baseline": "Compute both subtree heights separately at every node. This re-traverses the same branches and takes O(n²) on a chain.",
      "hint": "What two pieces meet at the highest node of a longest path?",
      "insight": "In one postorder visit, get both child heights before processing their parent.",
      "method": "Return one downward height to the parent. Also update a shared best with left height plus right height, the length in edges of a path passing through this node.",
      "proof": "Every path has one highest node. At that node its two sides can be maximized independently. Only one side can extend upward to the parent, so return the larger height plus one.",
      "edge": "A single node has diameter 0 edges. Its returned height is 1 when height counts nodes.",
      "walk": [
        [
          "Leaves 4, 5 and 3",
          "Both child heights are zero",
          "Return height 1 from each"
        ],
        [
          "Node 2",
          "Join heights 1 and 1",
          "Best = 2; return height 2"
        ],
        [
          "Root 1",
          "Join heights 2 and 1",
          "Best = 3 edges"
        ]
      ],
      "practice": [
        [
          104,
          "Practice returning a single subtree height."
        ],
        [
          144,
          "Compare traversal orders and see why diameter needs children first."
        ],
        [
          124,
          "Carry node values and handle negative branches."
        ]
      ],
      "lab": "tree-returns"
    }
  ],
  [
    307,
    {
      "goal": "Maintain an array under point assignments and inclusive range-sum queries. Updating index i replaces its old value.",
      "example": "[2,4,3,7]; sumRange(1,2) = 7; update(1,9); sumRange(1,2) = 12",
      "context": "The requested positions change from 4 + 3 to 9 + 3.",
      "baseline": "A direct scan makes each query linear. A prefix-sum array answers quickly, but changing a value can require rebuilding many prefixes.",
      "hint": "Can you keep sums for reusable pieces and update only the pieces that contain the changed index?",
      "insight": "Use a segment tree: the leaves are array values, and each parent holds the sum of its children.",
      "method": "Fix ancestor sums after an assignment. For a query, collect disjoint stored pieces covering the range. In the iterative C++ version, take the exposed boundary blocks and then move the remaining range up one level.",
      "proof": "A parent sum always equals the sum of its leaves. Only ancestors of the changed leaf need correction. The blocks chosen for a query cover exactly the requested leaves once.",
      "edge": "sumRange(i,i) must return the current value at one position. The range includes both endpoints.",
      "walk": [
        [
          "Leaves [2,4,3,7]",
          "Build parent sums",
          "[2+4 = 6, 3+7 = 10]; root 16"
        ],
        [
          "Change index 1 to 9",
          "Recompute its ancestors",
          "Left block 11; root 21"
        ],
        [
          "Query indices 1 and 2",
          "Take only the two selected leaves",
          "9 + 3 = 12"
        ]
      ],
      "practice": [
        [
          303,
          "Learn prefix sums on an array with no updates."
        ],
        [
          304,
          "Extend static range sums to rectangles."
        ],
        [
          2569,
          "Handle updates across whole ranges using lazy propagation."
        ]
      ],
      "lab": "segment"
    }
  ],
  [
    560,
    {
      "goal": "Count contiguous, nonempty subarrays with sum k. The array can contain negative numbers.",
      "example": "[1, −1, 1, 1], k = 1 → 5",
      "context": "Two valid subarrays end at the last value, and three end earlier.",
      "baseline": "Choose each start and run a sum to every possible end. That still examines O(n²) ranges.",
      "hint": "If the current prefix totals S, what previous prefix leaves exactly k after subtraction?",
      "insight": "A previous prefix must equal S − k. Keep a count of earlier prefixes in a hash map.",
      "method": "Seed the map with one prefix of sum zero. At each value, update the running sum, look up S − k, add its frequency to the answer, then record S.",
      "proof": "The difference between two prefix sums is exactly the sum between them. Each matching earlier prefix is a distinct start for the current end, and looking up before inserting avoids counting an empty range.",
      "edge": "For [0,0] and k = 0, the answer is 3. Count duplicate prefixes rather than storing just their presence.",
      "walk": [
        [
          "Counts: {0:1}",
          "First 1 gives S = 1. Look up 0.",
          "Add 1"
        ],
        [
          "After −1 and the next 1",
          "Look up −1, then 0",
          "Add 0, then 2; total 3"
        ],
        [
          "Final 1 gives S = 2",
          "Look up 1, seen at two earlier prefixes",
          "Add 2; total 5"
        ]
      ],
      "practice": [
        [
          303,
          "See why subtracting two prefixes gives a range sum."
        ],
        [
          974,
          "Count earlier prefixes with the same remainder."
        ],
        [
          862,
          "Find the shortest range with a sum threshold when values can be negative."
        ]
      ],
      "lab": "prefix"
    }
  ],
  [
    210,
    {
      "goal": "Return any order of all courses that respects every prerequisite. A pair [course, prereq] requires prereq first. Return an empty list if there is a cycle.",
      "example": "4 courses, pairs [1,0], [2,0], [3,1], [3,2] → [0,1,2,3]",
      "context": "Course 3 must follow both 1 and 2. Swapping 1 and 2 also works.",
      "baseline": "Try course permutations and reject any order that violates a pair. The number of possible orders grows factorially.",
      "hint": "Which courses can be taken immediately?",
      "insight": "Count the unfinished prerequisites of every course and queue the courses with count zero.",
      "method": "Use edges from prerequisite to dependent. Take a ready course, append it to the result, and reduce its dependents’ counts. Queue any dependent that reaches zero.",
      "proof": "A course reaches zero only when all its prerequisites are scheduled. If the queue empties with courses still left, every remaining course depends on another remaining course, so there is a cycle.",
      "edge": "With no pairs, every course is ready immediately, including isolated courses.",
      "walk": [
        [
          "Prerequisite counts [0,1,1,2]",
          "Take course 0",
          "Queue 1 and 2"
        ],
        [
          "Course 3 still needs two courses",
          "Take 1, then 2",
          "Queue 3"
        ],
        [
          "Only 3 remains",
          "Take 3",
          "Valid order [0,1,2,3]"
        ]
      ],
      "practice": [
        [
          994,
          "Practice processing a queue of currently ready states."
        ],
        [
          207,
          "Use the same count to answer a cycle-detection question."
        ],
        [
          1462,
          "Answer which courses are prerequisites indirectly."
        ]
      ],
      "lab": "topo"
    }
  ],
  [
    28,
    {
      "goal": "Return the zero-based index where the pattern first occurs in the text, or −1 if the text never contains it.",
      "example": "text = abababac, pattern = ababac → 2",
      "context": "The first five letters match at index 0, but that attempt fails. The full match starts at index 2.",
      "baseline": "Try matching the pattern at every text position. On repeated letters this can recheck the same characters and take O(nm).",
      "hint": "When matching fails after ababa, which suffix already matches the start of the pattern?",
      "insight": "Precompute the longest proper prefix that is also a suffix for each pattern prefix. KMP uses these lengths as fallback choices.",
      "method": "Scan the text once. On a mismatch, shorten the remembered match using the prefix table and retry the current character. When the entire pattern matches, return the ending index minus its length plus one.",
      "proof": "Any possible shorter match must be a suffix of the part already matched and a prefix of the pattern. The table visits those candidates from longest to shortest without rereading the text.",
      "edge": "If the pattern is longer than the text, return −1. A match starting at index 0 is a valid result.",
      "walk": [
        [
          "Matched ababa",
          "Text index 5 is b, but the pattern expects c",
          "Fall back to aba"
        ],
        [
          "Same text character b",
          "Extend aba to abab",
          "Now 4 letters match"
        ],
        [
          "Read a then c",
          "Finish ababac at index 7",
          "Start = 7 − 6 + 1 = 2"
        ]
      ],
      "practice": [
        [
          459,
          "Recognize a repeated pattern in a whole string."
        ],
        [
          1392,
          "Use the prefix table to find a string’s longest border."
        ],
        [
          214,
          "Use prefix matching to find the longest palindromic prefix."
        ]
      ],
      "lab": "kmp"
    }
  ]
]);

function readingNav(sections) {
  return '<nav class="reading-menu" aria-label="On this page"><strong>On this page</strong>'+
    sections.map(([id,label])=>'<button type="button" onclick="jumpToReadingSection(\''+id+'\')">'+esc(label)+'</button>').join('')+'</nav>';
}
function jumpToReadingSection(id) {
  const section=$(id);
  if(!section)return;
  section.focus({preventScroll:true});
  section.scrollIntoView({block:'start'});
}
function readingArticle(p, lesson) {
  const sections=[['reading-problem','Problem'],['reading-approach','Approach'],['reading-example','Walkthrough'],['reading-code','Code'],['reading-practice','Practice']];
  const {goal,example,context,baseline,hint,insight,method,proof,edge,walk,practice,lab}=lesson;
  const practiceRoles=['Warm up','Related problem','Stretch'];
  return readingNav(sections)+
    '<section id="reading-problem" class="reading-section" tabindex="-1"><h2>Understand the problem</h2><p>'+esc(goal)+'</p>'+
    '<div class="reading-sample"><strong>Example</strong><p>'+esc(example)+'</p><p>'+esc(context)+'</p></div>'+
    '<div class="reading-hints"><details><summary>Hint 1 · What to look for</summary><p>'+esc(hint)+'</p></details>'+
    '<details><summary>Hint 2 · The key idea</summary><p>'+esc(insight)+'</p></details></div></section>'+
    '<section id="reading-approach" class="reading-section" tabindex="-1"><h2>Build the solution</h2><h3>Start with the straightforward approach</h3><p>'+esc(baseline)+'</p>'+
    '<h3>Make the key observation</h3><p>'+esc(insight)+'</p><p>'+esc(method)+'</p></section>'+
    '<section id="reading-example" class="reading-section" tabindex="-1"><h2>Walk through the example</h2>'+solutionVisual(p)+'<details class="study-check"><summary>Read the full walkthrough</summary><ol class="reading-walk">'+
    walk.map(([before,decision,after])=>'<li><div><strong>Before</strong><p>'+esc(before)+'</p></div><div><strong>Decision</strong><p>'+esc(decision)+'</p></div><div><strong>After</strong><p>'+esc(after)+'</p></div></li>').join('')+
    '</ol></details><h3>Why it works</h3><p>'+esc(proof)+'</p><p><a href="#lab/'+lab+'">Open the interactive lab</a></p></section>'+
    '<section id="reading-code" class="reading-section" tabindex="-1"><h2>C++17 solution</h2>'+codeBlock(p.solution.code)+prediction(...p.solution.prediction)+
    '<div class="reading-code-notes"><div><h3>Time and space</h3><p>'+esc(p.solution.cost)+'</p></div><div><h3>Edge case to test</h3><p>'+esc(edge)+'</p></div></div></section>'+
    '<section id="reading-practice" class="reading-section" tabindex="-1"><h2>What to practice next</h2><div class="reading-practice">'+
    practice.map(([id,reason],i)=>'<a class="lab-card" href="#problem/'+id+'"><span>'+practiceRoles[i]+'</span><strong>'+esc(byId.get(id).title)+'</strong><span>'+esc(reason)+'</span></a>').join('')+'</div></section>';
}
