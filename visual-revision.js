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

function revisionPage(key) {
  const guide=revisionGuides.find(row=>row[0]===key);
  if (guide) {
    const [,title,intro,choices,problem,lab]=guide;
    const p=byId.get(problem);
    return '<div class="crumb"><a href="#revision">Visual revision</a></div><h1>'+esc(title)+'</h1><p class="lead">'+esc(intro)+'</p>'+
      '<div class="revision-table" tabindex="0" aria-label="Algorithm comparison"><table><thead><tr><th scope="col">When you see</th><th scope="col">Use</th><th scope="col">Remember why</th></tr></thead><tbody>'+
      choices.map(row=>'<tr>'+row.map(cell=>'<td>'+esc(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
      (key==='knapsack'?knapsackRevision():solutionVisual(p))+
      '<div class="study-links"><a href="#problem/'+p.id+'">Read the solution · '+esc(p.title)+'</a><a href="#lab/'+lab+'">Try your own input in the lab</a></div>';
  }
  const c=C[Number(key)-1];
  if (c) {
    return '<div class="crumb"><a href="#revision">Visual revision</a></div><h1>'+esc(c.name)+'</h1>'+
      '<p class="lead">'+esc(c.concept)+'</p><div class="note"><strong>Rule to remember</strong>'+esc(c.rule)+'</div>'+
      trace(c.trace,'Review the algorithm step by step')+
      prediction('What common mistake should you watch for?',c.pit)+
      '<div class="study-links"><a href="#templates/chapter-'+c.n+'">Open the C++ template</a><a href="#chapter/'+c.n+'">Review practice problems</a></div>';
  }
  return '<h1>Visual revision</h1><p class="lead">Pick a topic, review the rule that makes it work, then play a short example.</p>'+
    '<h2>Choose between similar algorithms</h2><div class="labgrid">'+revisionGuides.map(([key,title,intro])=>
      '<a class="lab-card" href="#revision/'+key+'"><strong>'+esc(title)+'</strong><span>'+esc(intro)+'</span></a>').join('')+'</div>'+
    '<h2>Review a curriculum chapter</h2><div class="labgrid">'+C.map(ch=>
      '<a class="lab-card" href="#revision/'+ch.n+'"><strong>'+esc(ch.name)+'</strong></a>').join('')+'</div>';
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
