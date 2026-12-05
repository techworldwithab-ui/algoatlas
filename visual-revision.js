// Keep the original sample text available. These cards use its data without
// pretending that the sample includes an algorithm execution trace.
function sampleRows(text,label) {
  const fields=[];
  let start=0,depth=0,quoted=false,escaped=false;
  for (let i=0;i<text.length;i++) {
    const ch=text[i];
    if (quoted) {
      if (escaped) escaped=false;
      else if (ch==='\\') escaped=true;
      else if (ch==='"') quoted=false;
    } else if (ch==='"') quoted=true;
    else if ('[{('.includes(ch)) depth++;
    else if (']})'.includes(ch)) depth--;
    else if (depth===0 && (ch===',' || ch==='\n')) {
      fields.push(text.slice(start,i).trim());
      start=i+1;
    }
  }
  fields.push(text.slice(start).trim());
  return fields.filter(Boolean).map((field,i)=>{
    const named=field.match(/^([\w ]+)\s*=\s*([\s\S]+)$/);
    const data=named?named[2]:field;
    const name=named?named[1]:(fields.length>1?label+' '+(i+1):label);
    let value;
    try { value=JSON.parse(data); } catch { value=data; }
    const scalar=v=>v===null?'null':String(v);
    const rectangular=Array.isArray(value) && value.length>0 &&
      value.every(row=>Array.isArray(row) && row.length===value[0].length &&
        row.every(cell=>!Array.isArray(cell) && (cell===null || typeof cell!=='object'))) && value[0].length>0;
    if (rectangular) return pictureRow(name,value.flat().map(scalar),[],{columns:value[0].length});
    if (Array.isArray(value)) return pictureRow(name,value.map(v=>v!==null && typeof v==='object'?JSON.stringify(v):scalar(v)));
    return pictureRow(name,[value!==null && typeof value==='object'?data:scalar(value)]);
  });
}
function examplePlayer(s,p) {
  const match=s.example.match(/^\s*Input\s*:?\s*([\s\S]+?)\n\s*Output\s*:?\s*([\s\S]+)$/i);
  if (!match) return sampleChallenge(s.example);
  const [,input,output]=match;
  const inputs=sampleRows(input,'Input');
  return trace([
    pictureStep('Read the sample input','Read the sample and predict the result.',...inputs),
    pictureStep('Think about the rule',referenceHints[p.id],...inputs),
    pictureStep('Check the sample output','Compare your prediction with the expected result.',...sampleRows(output,'Expected output'))
  ],'Play the sample review')+
    '<details class="study-check"><summary>Read the sample as text</summary>'+sampleChallenge(s.example)+'</details>';
}

function graphReview(title,note,labels,edges,active,options={},...rows) {
  return pictureStep(title,note,pictureGraph(labels,edges,active,options),...rows);
}

const graphScenes = {
  1971: [
    graphReview('Start at vertex 0','The graph is undirected. Vertex 0 can visit both 1 and 2.',[0,1,2],[[0,1],[1,2],[2,0]],[0],{directed:false},pictureRow('Seen',[0])),
    graphReview('Reach the destination','Edge 0–2 reaches the target directly. Return true.',[0,1,2],[[0,1],[1,2],[2,0]],[0,2],{directed:false,focus:[0,2]},pictureRow('Answer',['true']))
  ],
  684: [
    graphReview('Add edge 1–2','Its endpoints started in separate groups. Union them.',[1,2,3],[[0,1]],[0,1],{directed:false},pictureRow('Components',['{1, 2}','{3}'])),
    graphReview('Add edge 1–3','Vertex 3 joins the group. There is already a route from 2 to 3 through 1.',[1,2,3],[[0,1],[0,2]],[0,2],{directed:false},pictureRow('Components',['{1, 2, 3}'])),
    graphReview('Reject the redundant edge','Vertices 2 and 3 already share a group. Adding their edge closes a cycle.',[1,2,3],[[0,1],[0,2],[1,2]],[1,2],{directed:false,focusIndex:2},pictureRow('Answer',['[2, 3]']))
  ],
  207: [
    graphReview('Start from courses with no prerequisites','Course 0 has no incoming edge. Course 1 depends on 0; courses 2 and 3 depend on each other.',[0,1,2,3],[[0,1],[2,3],[3,2]],[0],{},pictureRow('Ready queue',[0])),
    graphReview('Take 0, then take 1','Finishing 0 removes its outgoing dependency and frees 1.',[0,1,2,3],[[2,3],[3,2]],[1],{},pictureRow('Ready queue',[1])),
    graphReview('The ready queue is empty','Courses 2 and 3 are still blocked by the cycle. Return false.',[0,1,2,3],[[2,3],[3,2]],[2,3],{},pictureRow('Unfinished courses',[2,3]))
  ],
  133: [
    graphReview('Create the first clone','Create a copy of node 1 and record it before exploring its neighbors.',[1,2,3,4],[[0,1],[0,3],[1,2],[2,3]],[0],{directed:false},pictureRow('Clones created',['1′'])),
    graphReview('Explore the neighbors','Copy 2 and 4 as needed. When a neighbor refers back to node 1, use the copy already recorded.',[1,2,3,4],[[0,1],[0,3],[1,2],[2,3]],[1,3],{directed:false},pictureRow('Clones discovered',['1′','2′','4′'])),
    graphReview('Finish the copied graph','Node 3 is also copied just once, even though two paths reach it. Every cloned edge points to a clone.', ['1′','2′','3′','4′'],[[0,1],[0,3],[1,2],[2,3]],[2],{directed:false})
  ],
  127: [
    graphReview('Start with hit','Connect words that differ by one letter. Only hot can be reached from hit in one change.', ['hit','hot','dot','dog','lot','log','cog'],[[0,1],[1,2],[1,4],[2,3],[2,4],[3,5],[3,6],[4,5],[5,6]],[0],{directed:false},pictureRow('Layer 1',['hit'])),
    graphReview('Reach hot, then branch','The next layer after hot contains dot and lot. Both are two changes from hit.', ['hit','hot','dot','dog','lot','log','cog'],[[0,1],[1,2],[1,4],[2,3],[2,4],[3,5],[3,6],[4,5],[5,6]],[2,4],{directed:false},pictureRow('Layer 3',['dot','lot'])),
    graphReview('Reach cog through dog or log','Both routes need four changes. Counting hit itself, the shortest sequence has five words.', ['hit','hot','dot','dog','lot','log','cog'],[[0,1],[1,2],[1,4],[2,3],[2,4],[3,5],[3,6],[4,5],[5,6]],[6],{directed:false,chosen:[0,1,3,6]},pictureRow('One shortest sequence',['hit','hot','dot','dog','cog']))
  ],
  787: [
    graphReview('Allow at most two flights','One stop allows two edges. Vertex 3 is the destination.',[0,1,2,3],[[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]],[0],{},pictureRow('Edge budget',[2])),
    graphReview('The cheaper route uses too many edges','Going 0 → 1 → 2 → 3 costs 400, but it uses three flights.',[0,1,2,3],[[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]],[2],{chosen:[0,1,4]},pictureRow('Flights used',[3])),
    graphReview('Use the legal route','Going 0 → 1 → 3 uses two flights and costs 700.',[0,1,2,3],[[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]],[3],{chosen:[0,3]},pictureRow('Minimum legal cost',[700]))
  ],
  332: [
    graphReview('Start at JFK','Each ticket is a directed edge. The itinerary has to use all four tickets.', ['JFK','MUC','LHR','SFO','SJC'],[[0,1],[1,2],[2,3],[3,4]],[0]),
    graphReview('Walk through the available tickets','This example has one onward ticket at each airport until SJC.', ['JFK','MUC','LHR','SFO','SJC'],[[0,1],[1,2],[2,3],[3,4]],[4],{chosen:[0,1,2,3]}),
    graphReview('Read the completed itinerary','The search records airports when they run out of outgoing tickets. Reverse this finishing order to recover the route.', ['JFK','MUC','LHR','SFO','SJC'],[[0,1],[1,2],[2,3],[3,4]],[0,4],{},pictureRow('Final itinerary',['JFK','MUC','LHR','SFO','SJC']))
  ],
  1091: [
    pictureStep('Start at the upper left','The diagonal move is legal because the problem allows eight directions.',pictureRow('Grid · 0 means open',[0,1,1,0],[0],{columns:2})),
    pictureStep('Take the diagonal','The highlighted path uses two cells, including both endpoints.',pictureRow('Grid · 0 means open',[0,1,1,0],[0,3],{columns:2}),pictureRow('Path length',[2]))
  ]
};
Object.assign(solutionScenes,graphScenes);
solutionScenes[785]=[
  graphReview('Color one vertex','Choose either color for vertex 0. Each neighbor must use the other color.',[0,1,2],[[0,1],[1,2],[2,0]],[0],{directed:false,details:['blue','','']}),
  graphReview('Color both neighbors','Vertices 1 and 2 both need the orange color to differ from vertex 0.',[0,1,2],[[0,1],[1,2],[2,0]],[1,2],{directed:false,details:['blue','orange','orange']}),
  graphReview('Find the conflicting edge','Edge 1–2 joins two orange vertices. An odd cycle cannot be colored with two colors.',[0,1,2],[[0,1],[1,2],[2,0]],[1,2],{directed:false,details:['blue','orange','orange'],focus:[1,2]},pictureRow('Answer',['false']))
];

solutionScenes[1192]=[
  graphReview('Look for alternate routes','Servers 0, 1 and 2 form a cycle. Server 3 has only one connection.',[0,1,2,3],[[0,1],[1,2],[2,0],[1,3]],[1],{directed:false}),
  graphReview('Remove an edge on the cycle','Without 1–2, server 1 can still reach server 2 through server 0.',[0,1,2,3],[[0,1],[2,0],[1,3]],[1,0,2],{directed:false,chosen:[0,1]}),
  graphReview('Remove the bridge','Without 1–3, server 3 is isolated. That connection is critical.',[0,1,2,3],[[0,1],[1,2],[2,0]],[3],{directed:false},pictureRow('Critical edge',['[1, 3]']))
];

solutionScenes[1584]=[
  graphReview('Compare Manhattan distances','For points A=(0,0), B=(1,0), C=(1,2), the pair distances are 1, 2 and 3.', ['A','B','C'],[[0,1,1],[1,2,2],[0,2,3]],[],{directed:false}),
  graphReview('Connect the closest pair','Add A–B for cost 1. Point C remains outside the connected group.', ['A','B','C'],[[0,1,1],[1,2,2],[0,2,3]],[0,1],{directed:false,chosen:[0]},pictureRow('Running cost',[1])),
  graphReview('Attach the last point','Add B–C for cost 2. The three points are connected; adding A–C would create a cycle.', ['A','B','C'],[[0,1,1],[1,2,2],[0,2,3]],[2],{directed:false,chosen:[0,1]},pictureRow('Total cost',[3]))
];

const revisionGuides = [
  ['search','Search a sorted range','Decide what can be discarded after comparing with the middle value.',[
    ['Find an exact value','Binary search','Keep the half that can still contain the target.'],
    ['Find the first feasible value','Lower-bound search','Keep searching left after a successful test.'],
    ['Feasibility changes in both directions','Find a different condition','A midpoint cannot rule out a whole half without monotonicity.']
  ],704,'binary'],
  ['windows','Sliding windows','Keep a contiguous range and update its state when either edge moves.',[
    ['Exactly k items','Fixed window','Add the incoming value and remove the outgoing one.'],
    ['Shortest sum ≥ target, positive values','Shrink a variable window','Removing values lowers the sum. Once the threshold is crossed, further shrinking cannot restore it.'],
    ['Shortest sum ≥ target, negative values allowed','Prefix sums + monotonic deque','Removing a negative value can increase the sum. The ordinary shrinking rule breaks.']
  ],239,'window'],
  ['graph','Graph traversal and reachability','Identify the state, what counts as a move, and when a vertex becomes visited.',[
    ['Fewest edges from one start','BFS','A FIFO queue explores distance layers in order.'],
    ['Fewest edges from several starts','Multi-source BFS','Put every source in the queue at distance zero.'],
    ['Can every course finish?','Topological sort','Remove nodes with no earlier requirements; unfinished nodes signal a cycle.'],
    ['Did an undirected edge close a cycle?','Union–Find','If the endpoints already belong to the same group, the new edge is redundant.']
  ],207,'bfs'],
  ['paths','Weighted graphs','Choose the method based on what edges mean and which costs are allowed.',[
    ['Every edge costs the same','BFS','Each additional edge adds the same cost.'],
    ['Edges cost only 0 or 1','0–1 BFS','Put free moves at the front of a deque and cost-one moves at the back.'],
    ['Any nonnegative weights','Dijkstra','Process the smallest tentative distance first.'],
    ['Negative edges or a fixed edge budget','Bellman–Ford or layered relaxation','Relax from the previous round so one round cannot spend multiple edges.'],
    ['Connect all vertices at minimum total edge cost','Minimum spanning tree','Choose connecting edges; paths within the tree need not be shortest.']
  ],743,'shortest-paths'],
  ['knapsack','Knapsack','Start by asking how many copies of each item the problem allows.',[
    ['At most one copy per item','0/1 knapsack','Scan capacities downward so the source cell still represents earlier items.'],
    ['Unlimited copies','Unbounded knapsack','Scan upward so a newly improved smaller capacity can reuse the item.'],
    ['A fixed stock per item','Bounded knapsack','Split stock into bundles, then treat each bundle as a 0/1 item.']
  ],416,'knapsack-variants'],
  ['intervals','Interval dynamic programming','Keep the boundaries fixed long enough to split a big interval into independent smaller ones.',[
    ['What describes a subproblem?','Choose two boundaries','Write exactly which positions are included or excluded.'],
    ['Which choice leaves independent sides?','Try a split','Burst Balloons chooses the last interior pop so both neighbors are known.'],
    ['Which states come first?','Fill shorter intervals','Each split reads answers that have already been computed.']
  ],312,'burst'],
  ['strings','Prefix trees and string matching','Choose whether you need to walk a dictionary or find one pattern inside a text.',[
    ['Word lookup, autocomplete, shared prefixes','Trie','A path is a prefix. A terminal mark tells you whether it is a complete word.'],
    ['One pattern in a long text','KMP','On a mismatch, reuse a matching prefix and retry the current text character.'],
    ['Many patterns in one text','Aho–Corasick','Add failure links to a trie so one scan can report many patterns.']
  ],208,'trie'],
  ['ranges','Range queries','Match the structure to the query and the kinds of updates you need.',[
    ['Range sums without updates','Prefix sums','Subtract two saved prefix totals.'],
    ['Point updates and range sums','Fenwick tree','A prefix query combines a few stored blocks.'],
    ['Point updates and range minima or maxima','Segment tree','Merge adjacent answers and repair the updated leaf’s ancestors.'],
    ['Range updates with range queries','Lazy segment tree','Update a whole node now and defer propagation to its children.']
  ],307,'segment']
];

const revisionTopics = [
  ['knapsack','Knapsack and coin change'],
  ['graph','Graph traversal and dependencies'],
  ['paths','Graph shortest paths'],
  ['windows','Arrays, windows and prefix sums'],
  ['search','Binary search'],
  ['intervals','Dynamic programming'],
  ['ranges','Range queries'],
  ['strings','Tries and string matching'],
  ['structures','Stacks, heaps and trees']
];

// Each answer explains the decision. Search terms include clues found in problem statements.
const revisionQuestions = [
  ['knapsack','Which loop goes outside in 0/1 knapsack?','Loop over items first. For each item, visit capacities from the limit down to its weight. When you read dp[c − weight], that smaller cell still holds the answer from earlier items, so the current item cannot be taken twice.','outer inner loop item capacity once backward descending subset sum',416],
  ['knapsack','Which loop goes inside when I can take an item again?','With items outside, scan capacities upward from the item’s weight. The smaller cell may already include that item. For weight 2 and value 3, capacity 2 becomes 3 before capacity 4 reads it and reaches 6.','unbounded unlimited repeat ascending forward inner loop',322],
  ['knapsack','What if I can take an item only two or three times?','This is bounded knapsack. Turn the stock into bundles and process each bundle like a single 0/1 item. For six copies, bundles of 1, 2 and 3 let you make every count from zero to six. Scan capacity down for each bundle.','bounded limited quantity stock binary splitting bundles'],
  ['knapsack','Why do coins go outside when I count combinations?','Finish all sums for one coin type before starting the next. With coins 1 and 2 and target 3, the combination containing both is built once, when you add coin 2 to a sum of 1. You get two combinations: 1+1+1 and 1+2.','coin change ii count ways unordered combinations outer loop order',518],
  ['knapsack','When should the sum go outside and the coins go inside?','Count sums upward when different orders are different answers. At each sum, try every possible last coin. For target 3 with coins 1 and 2, you count 1+1+1, 1+2 and 2+1.','ordered sequences permutations arrangement last coin outer inner loop combination sum iv',377],
  ['knapsack','Does loop order matter when I only want the minimum number of coins?','For unlimited positive coins, either nesting works when sums go upward. Multiple orders can reach the same minimum, but taking the minimum still returns the same number. Start with zero coins for sum zero and mark other sums unreachable.','minimum coins unbounded optimal optimization outer inner loop',322],
  ['knapsack','Can 0/1 knapsack scan upward with a 2D table?','Yes. If row i reads only row i−1, either capacity direction works. The downward rule is needed when you compress the two rows into one array and an update could overwrite a value you still need.','2d one dimension previous row rolling array space optimization loop direction',416],
  ['graph','How do I tell if a problem is a graph problem?','Name a state and one legal move. A state can be a cell, word, lock setting or course. If one state can lead to another, treat that move as an edge. In Word Ladder, a word is a node and changing one letter is an edge.','identify recognize model graph shape converting problem states edges grid lock words',127],
  ['graph','What is the difference between BFS and DFS?','BFS checks all states one move away before checking states two moves away. DFS follows one branch as far as it can before backing up. Use BFS for the fewest equal-cost moves. Either can find reachable nodes and count connected groups.','breadth first depth first traversal queue stack reachability islands compare',200],
  ['graph','When should I mark a node visited in BFS?','Mark it when you put it in the queue. If two nodes both discover the same neighbor, the second one sees the mark and skips it. With equal-cost edges, the first discovery already gives the shortest distance.','visited mark enqueue dequeue queue duplicate',1971],
  ['graph','What changes when a spread starts from several places?','Put all starting points in the same queue at distance zero. Then process one layer at a time. For rotting oranges, each layer is one minute, no matter how many oranges spread the rot that minute.','multi source bfs rot oranges nearest distance matrix level minutes spread',994],
  ['graph','How do I count islands or connected groups?','Scan for an unvisited node. Each time you find one, count a new group and use BFS or DFS to mark everything connected to it. In a grid, check whether diagonals count before listing neighbors.','connected components number islands grid flood fill bfs dfs',200],
  ['graph','What do I do with courses and prerequisites?','Draw an arrow from each prerequisite to the course it unlocks. Start with courses that have no remaining prerequisites. Each completed course can free others. If the queue empties before all courses finish, there is a cycle.','topological sort kahn indegree dag task dependency ordering directed cycle',207],
  ['graph','How do I spot a cycle with DFS in a directed graph?','Track three states: unseen, on the current DFS path, and finished. An edge back to a node on the current path closes a cycle. An edge to a finished node may simply lead to a branch you already explored.','directed graph cycle recursion stack three colors',207],
  ['graph','When should I use Union–Find?','Use it when connections are added and you repeatedly need to know whether two nodes now belong to the same group. If an undirected edge joins nodes already in the same group, it closes a cycle.','dsu disjoint set union incremental connectivity redundant edge undirected',684],
  ['graph','How do I know whether a graph can be split into two groups?','Give every discovered neighbor the opposite group from the current node. If an edge joins two nodes in the same group, the split is impossible. Start again from any unvisited component.','bipartite graph coloring two colors odd cycle divide',785],
  ['graph','What is the difference between a bridge and a cycle edge?','Removing a bridge disconnects its endpoints. Removing an edge on a cycle leaves an alternate route between them. In DFS, check whether a child can get back to its parent or an earlier ancestor without using the edge you just took.','critical connections tarjan low link discovery time bridge cycle',1192],
  ['graph','What should I use when every ticket or edge must be used once?','Think about an Euler trail. Follow unused outgoing edges and add a vertex to the answer when it has no edges left. Read that finishing order backward. This lets an early dead-end visit become the end of the final route.','eulerian path hierholzer itinerary all tickets lexical reconstruct',332],
  ['paths','When do I use BFS instead of Dijkstra?','Use BFS when every move costs the same and you want the fewest moves. If costs differ and are all nonnegative, use Dijkstra. A one-edge route costing 10 loses to a two-edge route costing 2+2.','fewest edges minimum moves weighted shortest path equal cost bfs dijkstra weighted graph',743],
  ['paths','When do I use 0–1 BFS?','Use it when each move costs exactly zero or one. Keep a queue that can accept entries at either end. Put an improved zero-cost move at the front, and a cost-one move at the back.','01 bfs deque free edge binary cost shortest path minimum obstacles',1368],
  ['paths','What does it mean to relax an edge?','Try reaching the neighbor through your current node. If your current cost plus the edge cost is smaller than the neighbor’s saved cost, replace it. For example, an old cost of 7 improves to 5 if you find a route costing 2+3.','dijkstra relaxation distance weighted priority queue shortest',743],
  ['paths','Can I use a regular visited flag in Dijkstra?','A node can first be found by an expensive route. Accept its distance when it comes out of the min-heap with the best known cost. If an older heap entry has a larger cost than the saved one, skip it.','dijkstra stale entries priority queue mark visited pop',743],
  ['paths','What should I use for negative edge weights?','Bellman–Ford can improve distances over repeated passes even with negative edges. A reachable negative cycle can keep lowering the cost, so check for another improvement after the normal passes. Dijkstra needs nonnegative weights.','negative weights bellman ford negative cycle relaxation shortest path'],
  ['paths','What changes when the route has a stop limit?','Cost alone is not enough. An inexpensive arrival that already used every flight may be useless. Track how many edges you used too. With one intermediate stop, you can take at most two flights.','cheapest flights k stops layered bellman ford edge limit budget',787],
  ['paths','When should I use Floyd–Warshall?','Use it when you need distances between many pairs and the graph is small enough for cubic time. Put the intermediate vertex in the outer loop. Each pass asks whether routes improve by going through that vertex.','floyd warshall all pairs shortest path outer loop intermediate vertex',1334],
  ['paths','How is a minimum spanning tree different from a shortest path?','A shortest-path algorithm finds the cheapest route from a starting point. A minimum spanning tree buys enough edges to connect every node for the smallest total cost. Kruskal considers the cheapest edges first and skips any that close a cycle.','mst kruskal prim union find spanning tree compare shortest',1584],
  ['windows','When do I use a fixed-size sliding window?','Use it when every candidate contains exactly k adjacent items. When shifting one step, remove the item leaving on the left and add the new one on the right. The middle items stay in the window.','contiguous k length fixed window moving average',643],
  ['windows','Can I shrink a window to find the shortest subarray with sum at least K?','Yes when all values are positive. Once the sum reaches K, move the left end forward while it still qualifies. Negative numbers break that reasoning. In [1, −1, 5] with K=5, shrinking past the first 1 briefly drops the sum, even though removing −1 next would reveal [5].','minimum shortest subarray sum at least k negative positive sliding window monotonic deque',862],
  ['windows','How can I count subarrays whose sum is exactly K?','Maintain a running sum. If it is S now, every earlier prefix equal to S−K marks a valid starting point. Store how many times each prefix has appeared. Start with one prefix of zero to count subarrays starting at index zero.','prefix sum hashmap exact count negative subarray equals k',560],
  ['windows','When should I choose a hash map over two pointers for pair sum?','With sorted values, two pointers can move based on whether the sum is too small or too large. With unsorted values and original indices to return, keep a map from seen values to their indices and look up the complement.','two sum sorted order original indices complement pair hashing',1],
  ['search','When can I binary search an answer that is not in the array?','Write a yes-or-no check for a guessed answer. If every guess below some point fails and every guess above it succeeds, binary search for the first success. For shipping capacity, increasing the limit cannot make a working plan fail.','binary search on answer minimum maximum monotonic feasible first true capacity days',1011],
  ['search','How do I choose between lower_bound and upper_bound?','lower_bound finds the first value at least x. upper_bound finds the first value greater than x. In [1, 2, 2, 4], lower_bound(2) is index 1 and upper_bound(2) is index 3, so there are two copies of 2.','lower upper bound duplicates ordered sorted array first last position',34],
  ['intervals','How do I decide what dp[i] means?','Finish the sentence “dp[i] is the answer for …” before coding. In House Robber, use the best total from the first i houses. Skipping the newest house uses dp[i−1]. Taking it adds its money to dp[i−2].','dp state define recurrence house robber skip take base case',198],
  ['intervals','How do I know which DP states to fill first?','List the cells that the current answer reads. Compute those first. A grid state reading above and left goes from top-left to bottom-right. An interval state reading smaller intervals goes from short intervals to long ones.','dynamic programming loop order dependency grid topological tabulation memoization',62],
  ['intervals','Why pick the last balloon to pop in Burst Balloons?','If you pick the first balloon, the other balloons’ neighbors change as you go. Pick the last balloon inside fixed boundaries instead. Its two neighbors are known, and the two smaller intervals can be solved separately.','interval dp choose last split boundaries burst balloons',312],
  ['intervals','What is the difference between a subsequence and a subarray?','A subarray must be one contiguous block. A subsequence may skip items while keeping their original order. In [1, 8, 2], [1, 2] is a subsequence. A sliding window only considers contiguous blocks.','subsequence contiguous substring lcs lis differences',1143],
  ['ranges','Should I use prefix sums or a Fenwick tree?','Use prefix sums when values stay fixed. Build once, then subtract two totals for a range sum. Use a Fenwick tree when values change and you still need range sums. It updates only a few stored totals per change.','bit binary indexed tree immutable mutable range sum point update',307],
  ['ranges','When do I need a segment tree?','Use one when each interval has an answer you can combine from its two halves, such as a sum or minimum, and values can change. When one position changes, recompute only the intervals above that position.','segment tree range min max point update query merge',307],
  ['ranges','What problem does lazy propagation solve?','It saves work on range updates. When an update covers a whole segment, fix that segment’s stored answer and remember what its children still need. Pass the change down only when a later operation visits those children.','lazy propagation segment tree range update flip range query',2569],
  ['strings','How do I choose between a trie and KMP?','Use a trie to store many words and answer prefix or full-word questions. Use KMP to find one pattern inside a text. It uses what has already matched to avoid starting over after a mismatch.','prefix tree string matching substring dictionary lps failure function',28],
  ['strings','Why does KMP retry the same text character after a mismatch?','The suffix already matched may also be a prefix of the pattern. Keep that shorter match and try the same character against its next letter. Advancing the text immediately could skip a match.','kmp prefix function lps fallback failure mismatch',28],
  ['strings','Why does a trie need an end-of-word flag?','A path can exist without being a stored word. Inserting “apple” creates the path for “app”. startsWith("app") is true, but search("app") becomes true only if “app” is inserted too.','trie terminal flag prefix complete word',208],
  ['structures','When is a monotonic stack useful?','Try one when each value is waiting for the next greater or smaller value. Keep unanswered values in order. When a new value answers the top, pop it and keep checking. Equal values matter when the problem says “strictly greater.”','monotonic stack daily temperatures next greater smaller element',739],
  ['structures','When should I use a heap for Top K?','If you need the k largest values, keep a min-heap of at most k entries. Its top is the weakest value you retained. A larger incoming value can replace it without sorting everything.','priority queue heap kth largest top k stream',215],
  ['structures','When should I traverse a tree level by level?','Use a queue for questions about depth, levels or the visible node at each level. At the start of a level, record how many nodes are in the queue. Process that many before moving on to their children.','binary tree bfs level order traversal right side view',102]
];

const savedRevisionKey = 'algoatlas-saved-revision-v1';
let savedRevision = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(savedRevisionKey) || '[]');
  if (Array.isArray(saved)) savedRevision = new Set(saved);
} catch {}

let revisionFilters = {query:'',topic:'',savedOnly:false,recall:false};

function revisionQuestionCards(questions,showTopic=false,recall=false) {
  return questions.map(([topic,question,answer,,problem])=>{
    const p=byId.get(problem);
    const title=revisionTopics.find(([key])=>key===topic)[1];
    const link=p?'<a class="revision-practice" href="#problem/'+p.id+'">Practice · '+esc(p.title)+'</a>':'';
    const saved=savedRevision.has(question);
    const save='<button type="button" class="revision-save" data-revision-question="'+esc(question)+'" aria-label="Save question: '+esc(question)+'" aria-pressed="'+saved+'" onclick="toggleSavedRevision(this)">'+
      (saved?'Saved':'Save')+'</button>';
    const main=recall?
      '<details><summary>'+esc(question)+'</summary><p>'+esc(answer)+'</p>'+link+'</details>':
      '<h3>'+esc(question)+'</h3><p>'+esc(answer)+'</p>'+link;
    return '<article class="card revision-answer"><div class="revision-answer-top">'+
      (showTopic?'<span class="small">'+esc(title)+'</span>':'')+save+'</div>'+main+'</article>';
  }).join('');
}

function toggleSavedRevision(button) {
  const question=button.dataset.revisionQuestion;
  const wasSaved=savedRevision.delete(question);
  if(!wasSaved)savedRevision.add(question);
  try { localStorage.setItem(savedRevisionKey,JSON.stringify([...savedRevision])); } catch {}
  button.textContent=wasSaved?'Save':'Saved';
  button.setAttribute('aria-pressed',String(!wasSaved));
  if(revisionFilters.savedOnly && $('revision-question-results')) {
    filterRevisionQuestions();
    ($('revision-question-results').querySelector('.revision-save')||$('revision-saved-only')).focus();
  }
}

function revisionSearch(questions,query,topic) {
  const normalize=value=>String(value||'').toLowerCase()
    .replace(/\b0\s*[-–]\s*1(?=\s+bfs\b)/g,'01').replace(/[^a-z0-9]+/g,' ').trim();
  const ignored=new Set(['a','an','the','do','does','should','i','we','use','to','is','in','for','of','and','or','how','when','which','what','can','goes','go','at','my','put','difference','between','versus','vs','with','algorithm','algorithms','one']);
  const phrase=normalize(query);
  const terms=[...new Set(phrase.split(' ').filter(word=>word&&!ignored.has(word)))];
  const topicNames=new Map(revisionTopics);
  const ranked=questions.filter(row=>!topic||row[0]===topic).map(row=>{
    const [key,question,answer,tags,id]=row;
    const heading=normalize(question);
    const keywords=normalize([topicNames.get(key),tags,id,byId.get(id)?.title].join(' '));
    const words=[heading,keywords,normalize(answer)].map(text=>new Set(text.split(' ')));
    let score=phrase&&heading.includes(phrase)?8:0;
    let matched=0;
    for(const word of terms) {
      const variants=[word,word.endsWith('s')?word.slice(0,-1):word+'s'];
      const index=words.findIndex(set=>variants.some(v=>set.has(v)));
      if(index===-1)continue;
      matched++;
      score+=[5,3,1][index];
    }
    return {row,score,matched};
  });
  const exact=ranked.filter(result=>result.matched===terms.length);
  const related=exact.length?exact:ranked.filter(result=>result.matched>=Math.max(2,Math.ceil(terms.length*0.6)));
  return {partial:!exact.length&&related.length>0,rows:related.sort((a,b)=>b.score-a.score).map(({row})=>row)};
}

function showRevisionTopic(topic) {
  $('revision-question-topic').value=topic;
  $('revision-question-search').value='';
  $('revision-saved-only').checked=false;
  filterRevisionQuestions();
}

function resetRevisionSearch() {
  showRevisionTopic('');
  $('revision-question-search').focus();
}

function filterRevisionQuestions() {
  revisionFilters={
    query:$('revision-question-search').value,
    topic:$('revision-question-topic').value,
    savedOnly:$('revision-saved-only').checked,
    recall:$('revision-recall-mode').checked
  };
  const {query,topic,savedOnly,recall}=revisionFilters;
  const available=savedOnly?revisionQuestions.filter(([,question])=>savedRevision.has(question)):revisionQuestions;
  const {rows,partial}=revisionSearch(available,query,topic);
  $('revision-question-count').textContent=rows.length+' '+(rows.length===1?'question':'questions')+(partial?' related to your search':'');
  $('revision-question-results').innerHTML=revisionQuestionCards(rows,!topic,recall)||
    '<div class="card"><p>'+(savedOnly&&!available.length?'Save a question to find it here later.':'No questions match these filters.')+
    '</p><button type="button" onclick="resetRevisionSearch()">Show all questions</button></div>';
}

function revisionHome() {
  const {query,topic,savedOnly,recall}=revisionFilters;
  return '<h1>Revision questions</h1><p class="lead">Find the rule you need, read why it works, then try it on a problem.</p>'+
    '<p><a href="#quant">Quant interview practice · visual worked examples</a></p>'+
    '<div class="card revision-controls"><div class="study-fields">'+
    '<label for="revision-question-search">Search by question or clue<input id="revision-question-search" type="search" value="'+esc(query)+'" placeholder="Try outer loop, fewest moves, or range sum" oninput="filterRevisionQuestions()"></label>'+
    '<label for="revision-question-topic">Topic<select id="revision-question-topic" onchange="filterRevisionQuestions()"><option value="">All topics</option>'+
    revisionTopics.map(([key,title])=>'<option value="'+key+'"'+(topic===key?' selected':'')+'>'+esc(title)+'</option>').join('')+'</select></label></div>'+
    '<div class="revision-shortcuts" aria-label="Popular topics">'+
    [['knapsack','Knapsack loops'],['graph','Graph traversal'],['paths','Shortest paths'],['windows','Sliding windows']].map(([key,title])=>
      '<button type="button" onclick="showRevisionTopic(\''+key+'\')">'+title+'</button>').join('')+'</div>'+
    '<div class="revision-options"><label><input id="revision-saved-only" type="checkbox" onchange="filterRevisionQuestions()"'+(savedOnly?' checked':'')+'> Saved only</label>'+
    '<label><input id="revision-recall-mode" type="checkbox" onchange="filterRevisionQuestions()"'+(recall?' checked':'')+'> Hide answers to test myself</label></div></div>'+
    '<p class="small" id="revision-question-count" aria-live="polite"></p>'+
    '<div class="revision-answer-list" id="revision-question-results"></div>'+
    '<details class="card"><summary>Browse topic guides</summary><div class="labgrid">'+revisionGuides.map(([key,title,intro])=>
      '<a class="lab-card" href="#revision/'+key+'"><strong>'+esc(title)+'</strong><span>'+esc(intro)+'</span></a>').join('')+'</div></details>'+
    '<details class="card"><summary>Browse all 28 curriculum chapters</summary><div class="labgrid">'+C.map(ch=>
      '<a class="lab-card" href="#revision/'+ch.n+'"><strong>'+esc(ch.name)+'</strong></a>').join('')+'</div></details>';
}

function revisionPage(key) {
  if (key === "quant" || key?.startsWith("quant-")) return quantPractice(key === "quant" ? undefined : key.slice(6));
  const guide=revisionGuides.find(row=>row[0]===key);
  if (guide) {
    const [,title,intro,choices,problem,lab]=guide;
    const p=byId.get(problem);
    const questions=revisionQuestions.filter(([topic])=>topic===key);
    const graphLink=key==='graph'?'<a href="#revision/paths">Read about graph shortest paths</a>':
      key==='paths'?'<a href="#revision/graph">Read about BFS, DFS and dependencies</a>':'';
    return '<div class="crumb"><a href="#revision">Revision questions</a></div><h1>'+esc(title)+'</h1><p class="lead">'+esc(intro)+'</p>'+
      '<div class="study-links">'+graphLink+'</div>'+
      '<div class="revision-answer-list">'+revisionQuestionCards(questions)+'</div>'+
      '<details class="card"><summary>Open comparison table and worked example</summary>'+
      '<div class="revision-table" tabindex="0" aria-label="Algorithm comparison"><table><thead><tr><th scope="col">When you see</th><th scope="col">Use</th><th scope="col">Remember why</th></tr></thead><tbody>'+
      choices.map(row=>'<tr>'+row.map(cell=>'<td>'+esc(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
      (key==='knapsack'?knapsackRevision():solutionVisual(p))+'</details>'+
      '<div class="study-links"><a href="#problem/'+p.id+'">Read the solution · '+esc(p.title)+'</a><a href="#lab/'+lab+'">Try your own input in the lab</a></div>';
  }
  const c=C[Number(key)-1];
  if (c) {
    const questions=revisionQuestions.filter(([, , , , id])=>byId.get(id)?.chapter===c.n);
    return '<div class="crumb"><a href="#revision">Revision questions</a></div><h1>'+esc(c.name)+'</h1>'+
      '<p class="lead">'+esc(c.concept)+'</p><div class="note"><strong>Rule to remember</strong>'+esc(c.rule)+'</div>'+
      '<h2>What common mistake should I watch for?</h2><p>'+esc(c.pit)+'</p>'+
      '<div class="revision-answer-list">'+revisionQuestionCards(questions)+'</div>'+
      '<details class="card"><summary>Open the worked example</summary>'+trace(c.trace,'Review the algorithm step by step')+'</details>'+
      '<div class="study-links"><a href="#templates/chapter-'+c.n+'">Open the C++ template</a><a href="#chapter/'+c.n+'">Review practice problems</a></div>';
  }
  return revisionHome();
}

function knapsackLoopOrder() {
  return '<h2>What goes in the outer loop?</h2>'+
    '<div class="revision-table" tabindex="0" aria-label="Knapsack and coin change loop nesting"><table><thead><tr><th scope="col">What the problem asks for</th><th scope="col">Outer loop</th><th scope="col">Inner loop</th></tr></thead><tbody>'+
    '<tr><td>0/1 max value, reachability, or subset count</td><td>Items</td><td>Capacity down. Each item is processed once.</td></tr>'+
    '<tr><td>Unbounded max value or minimum coins</td><td>Items or ascending capacities</td><td>Ascending capacities or items, respectively. These objectives keep the best result.</td></tr>'+
    '<tr><td>Unlimited coin combinations</td><td>Coins</td><td>Sums up. Finish adding one coin type before introducing the next.</td></tr>'+
    '<tr><td>Unlimited ordered sequences</td><td>Sums up</td><td>Coins. Try every possible last coin for that sum.</td></tr>'+
    '</tbody></table></div>'+
    '<p>Use distinct positive coin denominations <code>{1, 2}</code> and target <code>3</code>. Initialize <code>ways[0] = 1</code> for the empty choice. Both loops add <code>ways[s - coin]</code> to <code>ways[s]</code>.</p>'+
    codeBlock(`// Combinations: start with a fresh ways array and ways[0] = 1.
for (int coin : coins)
    for (int s = coin; s <= target; ++s)
        ways[s] += ways[s - coin];

// Ordered sequences: use a separate fresh ways array.
for (int s = 1; s <= target; ++s)
    for (int coin : coins)
        if (coin <= s)
            ways[s] += ways[s - coin];`,'C++17 · two alternative counting loops','Coin-first counts each combination once. Sum-first distinguishes sequences by their last coin.')+
    trace([
      pictureStep('Start with the same array','Each column is a sum. Sum zero has one way, the empty choice.',pictureRow('ways[0..3]',[1,0,0,0],[0],{indexed:true})),
      pictureStep('Coins outside: finish coin 1','With only coin 1, every sum has exactly one combination.',pictureRow('ways[0..3]',[1,1,1,1],[1,2,3],{indexed:true})),
      pictureStep('Coins outside: add coin 2','Adding coin 2 to the earlier sum 1 adds {1, 2} once. The other combination is {1, 1, 1}.',pictureRow('ways[0..3]',[1,1,2,2],[3],{indexed:true})),
      pictureStep('Sums outside: build through sum 2','Reset the array. Sum 2 has two sequences, [1, 1] and [2].',pictureRow('ways[0..3]',[1,1,2,0],[2],{indexed:true})),
      pictureStep('Sums outside: choose the last coin for sum 3','Ending in 1 gives [1, 1, 1] and [2, 1]. Ending in 2 gives [1, 2]. The order matters, so all three count.',pictureRow('ways[0..3]',[1,1,2,3],[3],{indexed:true}))
    ],'Compare both loop orders with coins 1 and 2');
}

function knapsackRevision() {
  const compare=[
    ['0/1 · start at capacity 4','0, so dp[4] becomes 3','Capacity 2 has not been updated for this item.'],
    ['Unlimited · start at capacity 2','3, so dp[4] becomes 6','Capacity 2 already used one copy of this item.']
  ];
  const explanation='<h2>Which end of the array do I start from?</h2>'+
    '<p>Scan the <strong>DP capacity array</strong>. When the item loop is outside, the inner loop visits capacities. For an item of weight <code>w</code>, the update always reads the smaller cell <code>dp[c - w]</code>. The direction decides whether that cell still belongs to the previous item or has already used the current one.</p>'+
    '<p>Start with the DP array initialized to zero, one item of weight 2 worth 3, and capacity 4. At capacity 4, both loops read <code>dp[2]</code>.</p>'+
    '<div class="revision-table" tabindex="0" aria-label="Knapsack loop direction"><table><thead><tr><th scope="col">Capacity loop</th><th scope="col">What dp[4] reads from dp[2]</th><th scope="col">Why</th></tr></thead><tbody>'+
    compare.map(row=>'<tr>'+row.map(cell=>'<td>'+esc(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
    codeBlock(`// 0/1: this item is available once.
for (int c = capacity; c >= w; --c)
    dp[c] = max(dp[c], dp[c - w] + value);

// Unbounded: the same item may be used again.
for (int c = w; c <= capacity; ++c)
    dp[c] = max(dp[c], dp[c - w] + value);`,'C++17 · alternative inner loops','Use one of these two loops for each item. Bounded stock can be split into bundles and processed with the descending loop.')+
    '<p><strong>With 2D DP:</strong> for 0/1 knapsack, read <code>dp[i - 1][c - w]</code> from the previous item row, so either capacity direction works. For unbounded knapsack, the take case reads <code>dp[i][c - w]</code> from the current row, so fill capacities upward.</p>'+
    knapsackLoopOrder();
  return explanation+trace([
    pictureStep('One item weighs 2 and is worth 3','The bag holds up to 6 weight units. Compare the same item under three quantity rules.',pictureRow('Capacity',[0,1,2,3,4,5,6])),
    pictureStep('At most one copy','Sweep down. At capacity 6, the old answer for capacity 4 has not used this item yet.',pictureRow('Best value by capacity',[0,0,3,3,3,3,3],[6],{indexed:true})),
    pictureStep('At most two copies','Bundle the available copies and spend each bundle at most once. Capacity 6 can hold the two copies, worth 6.',pictureRow('Best value by capacity',[0,0,3,3,6,6,6],[6],{indexed:true})),
    pictureStep('Unlimited copies','Sweep up. Capacity 6 can build from the already updated answer for capacity 4 and take a third copy.',pictureRow('Best value by capacity',[0,0,3,3,6,6,9],[6],{indexed:true}))
  ],'Compare the three knapsack rules');
}

solutionScenes[70]=[
  pictureStep('One way to stand at step 0','There is one way to climb zero stairs: take no steps.',pictureRow('Ways to reach each stair',[1,'?','?'],[0],{indexed:true})),
  pictureStep('One way to reach step 1','A single step reaches stair 1. A jump of two would overshoot.',pictureRow('Ways to reach each stair',[1,1,'?'],[1],{indexed:true})),
  pictureStep('Two ways to reach step 2','Arrive with a one-step move from stair 1 or a two-step move from stair 0.',pictureRow('Ways to reach each stair',[1,1,2],[0,1,2],{indexed:true}))
];

solutionScenes[198]=[
  pictureStep('Compare the first two houses','Only one can be taken. The best totals through each house are 1, then 2.',pictureRow('House values',[1,2,3,1],[0,1]),pictureRow('Best total through this house',[1,2,'?','?'])),
  pictureStep('Consider taking the house worth 3','Taking it skips its immediate neighbor and adds 3 to the best total through house 0.',pictureRow('House values',[1,2,3,1],[0,2]),pictureRow('Best total through this house',[1,2,4,'?'],[2])),
  pictureStep('Decide whether to take the final house','Taking the last 1 would add it to 2, making 3. Skipping it keeps the better total of 4.',pictureRow('House values',[1,2,3,1],[3]),pictureRow('Best total through this house',[1,2,4,4],[3]))
];

solutionScenes[733]=[
  pictureStep('Start with the original color','The selected pixel has color 1. Only connected pixels of color 1 should change.',pictureRow('Image',[1,1,1,1,1,0,1,0,1],[4],{columns:3})),
  pictureStep('Fill the first neighbors','From the middle pixel, the two eligible neighbors are above and to the left.',pictureRow('Image',[1,2,1,2,2,0,1,0,1],[1,3],{columns:3})),
  pictureStep('Finish the connected region','The bottom-right 1 is separated by zeros. It keeps its original color.',pictureRow('Image',[2,2,2,2,2,0,2,0,1],[0,2,6],{columns:3}))
];

solutionScenes[42]=(()=>{
  const heights=[0,1,0,2,1,0,1,3,2,1,2,1];
  const depth=[0,0,1,0,1,2,1,0,0,1,0,0];
  function skyline(title,note,active) {
    const cells=[3,2,1,0].flatMap(level=>heights.map((bar,i)=>level===0?i:level<=bar?'■':level<=bar+depth[i]?'≈':'·'));
    return pictureStep(title,note,pictureRow('Cross-section · ■ bar · ≈ water · bottom row is the index',cells,
      active.map(i=>(3-heights[i]-depth[i])*12+i),{columns:12}));
  }
  return [
    skyline('Find a low bar between two higher ones','At index 2, water is limited by the left wall of height 1. That gap holds 1 unit.',[2]),
    skyline('Look at the deepest pocket','At index 5, the lower enclosing wall has height 2. The bar there has height 0, so the pocket holds 2 units.',[5]),
    skyline('Add the pockets','The shaded positions hold 1 + 1 + 2 + 1 + 1 = 6 units in total.',[2,4,5,6,9])
  ];
})();

// Original examples for the subject areas in Zhou's 2020 quant interview guide.
const quantExamples = [
  ['parity','Brain teasers','Can the lights all go dark?',
    'Five lights show ON, ON, ON, OFF, OFF. Each move flips two different lights. Can you switch them all off?',
    [['Try a move','Turn off two lit lights. Three lit lights become one.','Lights',['On','Off','Off','Off','Off'],[1,2]],
     ['Try a different pair','Flip one lit light and one dark light. The light moves, but the count stays at one.','Lights',['Off','On','Off','Off','Off'],[0,1]],
     ['Count what can change','Every pair flip changes the number lit by −2, 0 or +2. An odd count always stays odd. Zero is even, so the target is unreachable.','Change in count',['−2','0','+2'],[0,1,2]]],
    'What if four lights start on?','Flip two lit lights twice. Four becomes two, then zero.'],
  ['bayes','Probability','Which feed sent the late quote?',
    'Feed A sends 80% of quotes and 1% of its quotes arrive late. Feed B sends the rest and 5% of its quotes arrive late. Given a late quote, how likely is B?',
    [['Build a batch','Use 1,000 quotes so the percentages turn into counts.','Quotes by feed',['A: 800','B: 200'],[]],
     ['Keep only late quotes','A contributes 800 × 0.01 = 8 late quotes. B contributes 200 × 0.05 = 10.','Late quotes',['A: 8','B: 10'],[0,1]],
     ['Choose the denominator','You already know the quote is late. Among the 18 late quotes, 10 came from B. The probability is 10/18, about 55.6%.','Late sample',['8 from A','10 from B'],[1]]],
    'If both feeds send half the quotes, what changes?','In 1,000 quotes, expect 5 late from A and 25 from B. B now accounts for 25/30, about 83.3%.'],
  ['optimize','Calculus','Where does revenue peak?',
    'At price p, demand is 60 − 2p units. For prices from 0 to 30, which price gives the largest revenue?',
    [['Write the objective','Revenue is price times units sold, so R(p) = 60p − 2p².','Price × demand',['0 × 60','15 × 30','30 × 0'],[]],
     ['Find the turning point','The slope is 60 − 4p. It becomes zero at p = 15 and changes from positive to negative there.','Slope at p = 10, 15, 20',['+20','0','−20'],[1]],
     ['Check the allowed prices','Revenue at either endpoint is zero. At 15 it is 450. The downward-opening curve makes 15 the maximum.','Revenue at p = 0, 15, 30',['0','450','0'],[1]]],
    'What if the price must be at least 20?','Revenue falls throughout [20,30], so choose the boundary price 20. Revenue is 400.'],
  ['covariance','Linear algebra','How risky is a two-asset mix?',
    'Two one-period returns have variances 4 and 9 in squared percentage points, with covariance zero. What is the variance if half the money goes into each?',
    [['Weight each return','The portfolio return is 0.5A + 0.5B. Scaling a return by half scales its variance by one quarter.','Squared weights',['A: 0.25','B: 0.25'],[0,1]],
     ['Collect the contributions','Multiply each variance by its squared weight. The cross term is 2 × 0.5 × 0.5 × covariance.','Variance terms',['A: 1','B: 2.25','Cross: 0'],[]],
     ['Add the terms','Portfolio variance is 3.25 squared percentage points. Its standard deviation is √3.25, about 1.80 percentage points.','Portfolio variance',['1 + 2.25 + 0','3.25'],[1]]],
    'If covariance rises to 2, what happens?','The cross term becomes 1. Portfolio variance rises to 4.25.'],
  ['walk','Stochastic processes','Which boundary wins?',
    'A fair walk starts at 1. Each step adds or subtracts 1. It stops at 0 or 3. What is the chance it reaches 3 first?',
    [['Fix the boundaries','Write h(i) for the chance of reaching 3 first from i. At 0 you have already lost. At 3 you have already won.','Position 0, 1, 2, 3',['0','?','?','1'],[0,3]],
     ['Condition on one move','From 1, the next position is 0 or 2 with equal probability. From 2, it is 1 or 3.','First-step equations',['h(1) = h(2)/2','h(2) = (h(1)+1)/2'],[0,1]],
     ['Substitute','Replace h(2) in the first equation. Then 4h(1) = h(1)+1, so h(1) = 1/3.','Chance from each position',['0','1/3','2/3','1'],[1]]],
    'What changes if the walk starts at 2?','Use the second equation. Half the time you win immediately, and half the time you return to 1. The result is 2/3.'],
  ['ito','Stochastic calculus','Why does a squared walk gain a time term?',
    'Let W be standard Brownian motion. At time t its observed value is x. What is the conditional mean of its square a short time h later?',
    [['Split off the new noise','Write the future value as x + Z. Given the current value, the independent increment Z has mean zero and variance h.','Increment facts',['E[Z] = 0','E[Z²] = h'],[]],
     ['Expand the square','The cross term averages to zero. The squared increment has positive mean h.','Conditional mean by term',['x²','2x E[Z] = 0','E[Z²] = h'],[2]],
     ['Put it together','The conditional mean is x² + h. This is the time contribution in the Itô rule d(W²) = 2W dW + dt.','Mean after time h',['Current square: x²','Gain: h'],[1]]],
    'If x = 2 and h = 0.25, what should you expect?','The mean of the future square is 4.25. The square of the future mean is only 4.'],
  ['replicate','Financial mathematics','Can you build the same payoff?',
    'In a one-period model a stock costs 10 and ends at 14 or 8. Cash earns zero interest. Assume frictionless trading and borrowing. What is a fair price for a claim paying 6 in the up state and 0 in the down state?',
    [['Match the gap','The two stock outcomes differ by 6. The two claim payments also differ by 6. One share supplies exactly the required difference.','Up and down stock values',['14','8'],[0,1]],
     ['Shift both outcomes','Borrow 8 and buy one share. Repaying 8 leaves exactly the promised payment in either state.','After repaying 8',['Up: 14 − 8 = 6','Down: 8 − 8 = 0'],[0,1]],
     ['Price the copy','The portfolio costs 10 − 8 = 2 today. Identical future cash flows must have the same price in this no-arbitrage model.','Cost today',['Share: +10','Borrow: −8','Net: 2'],[2]]],
    'What if the claim pays 3 up and 0 down?','Scale the portfolio by half. Buy half a share and borrow 4. Its cost is 1.'],
  ['stream','Programming','Can you sample a price with constant memory?',
    'Prices arrive one at a time. You cannot store the stream and you do not know when it ends. How can you keep one arrival uniformly at random?',
    [['Keep the first arrival','With just one price, keep it with probability one. Sample arrivals by position, even when prices repeat.','Arrival selected',['First: 1'],[0]],
     ['Choose on arrival','On the kth arrival, draw a uniform integer from 1 to k. Replace your sample exactly when the draw is 1.','At arrival 3',['Keep previous: 2/3','Replace: 1/3'],[1]],
     ['Check an old arrival','Before step k an old arrival has chance 1/(k−1). Multiply by its survival chance (k−1)/k to get 1/k. The new arrival has that same chance. One stored price and one counter suffice.','After three arrivals',['First: 1/3','Second: 1/3','Third: 1/3'],[0,1,2]]],
    'What goes wrong if you always replace with probability one half?','After three arrivals the chances are 1/4, 1/4 and 1/2. The newest price is favored.']
];

function quantPractice(key) {
  const item = quantExamples.find(([slug]) => key === slug);
  if (!item) {
    return '<div class="crumb"><a href="#home">AlgoAtlas</a></div><h1>Quant interviews</h1>' +
      '<p class="lead">Original visual exercises for readers of Xinfeng Zhou’s <em>A Practical Guide to Quantitative Finance Interviews</em> (2020). Pick a question, predict the next step, then try a variation.</p>' +
      '<h2>All quant problems (' + quantExamples.length + ')</h2><div class="labgrid">' + quantExamples.map(([slug,topic,title]) =>
        '<a class="lab-card" href="#quant/' + slug + '"><strong>' + esc(title) + '</strong><span>' + esc(topic) + '</span></a>').join('') + '</div>';
  }
  const [,topic,title,prompt,steps,variation,answer] = item;
  return '<div class="crumb"><a href="#quant">Quant interview practice</a> · '+esc(topic)+'</div><h1>'+esc(title)+'</h1><p class="lead">'+esc(prompt)+'</p>' +
    trace(steps.map(([heading,note,label,values,active]) => pictureStep(heading,note,pictureRow(label,values,active))), 'Work through the solution') +
    '<section class="card"><h2>Try a variation</h2><p>'+esc(variation)+'</p><details><summary>Check your reasoning</summary><p>'+esc(answer)+'</p></details></section>' +
    '<a href="#quant">Choose another quant question</a>';
}
