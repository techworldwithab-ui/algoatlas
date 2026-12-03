const traces = new Map();
let pausePlayingTrace;

function stopSolutionPlayback() {
  pausePlayingTrace?.();
}

function trace(frames, label='Step-by-step walkthrough', matrix=false) {
  const id='trace-'+(++traceCounter);
  traces.set(id,{frames,matrix});
  return `<section class="diagram solution-player" id="${id}">
    <div class="dhead"><h3>${esc(label)}</h3></div>
    <div class="controls">
      <button type="button" data-play aria-pressed="false">Play</button>
      <button type="button" data-prev>Previous</button>
      <button type="button" data-next>Next</button>
      <button type="button" data-restart>Restart</button>
      <input type="range" min="0" max="${frames.length-1}" value="0" aria-label="Walkthrough step">
      <span class="small" data-count></span>
    </div>
    <figure class="solution-frame">
      <figcaption aria-live="polite"><strong class="trace-title"></strong><p class="trace-note"></p></figcaption>
      <div data-picture></div>
    </figure>
  </section>`;
}

function initTraces(container=document) {
  for (const el of container.querySelectorAll('.solution-player')) {
    const {frames,matrix}=traces.get(el.id);
    const slider=el.querySelector('input');
    const play=el.querySelector('[data-play]');
    const prev=el.querySelector('[data-prev]');
    const next=el.querySelector('[data-next]');
    const caption=el.querySelector('figcaption');
    const picture=el.querySelector('[data-picture]');
    let index=0,timer;
    function pause() {
      clearInterval(timer);
      timer=undefined;
      if (pausePlayingTrace===pause) pausePlayingTrace=undefined;
      play.textContent='Play';
      play.setAttribute('aria-pressed','false');
      caption.setAttribute('aria-live','polite');
    }
    function paint() {
      const [title,values,active,note,diagram]=frames[index];
      const [,,,,previousDiagram]=frames[index-1]||[];
      const columns=matrix&&values.length===9?3:0;
      const state={label:'State',values,active,columns,indexed:!matrix};
      const rows=diagram||[state];
      const prior=previousDiagram||(index && !diagram ? [{label:'State',values:frames[index-1][1]}] : []);
      picture.innerHTML=labFrame(rows,prior.filter(before=>before.graph || rows.some(row=>row.label===before.label && row.values.length===before.values.length)))+visualLegend();
      caption.querySelector('strong').textContent=title;
      caption.querySelector('p').textContent=note;
      const count='Step '+(index+1)+' of '+frames.length;
      el.querySelector('[data-count]').textContent=count;
      slider.value=index;
      slider.setAttribute('aria-valuetext',count);
      prev.disabled=index===0;
      next.disabled=index===frames.length-1;
      if (next.disabled && timer!==undefined) pause();
    }
    function seek(position) {
      pause();
      index=position;
      paint();
    }
    play.disabled=frames.length<2;
    play.onclick=()=>{
      if (timer!==undefined) { pause(); return; }
      stopSolutionPlayback();
      if (index===frames.length-1) { index=0; paint(); }
      play.textContent='Pause';
      play.setAttribute('aria-pressed','true');
      caption.setAttribute('aria-live','off');
      pausePlayingTrace=pause;
      timer=setInterval(()=>{ index++; paint(); },2100);
    };
    prev.onclick=()=>seek(index-1);
    next.onclick=()=>seek(index+1);
    el.querySelector('[data-restart]').onclick=()=>seek(0);
    slider.oninput=()=>seek(Number(slider.value));
    paint();
  }
}

function solutionVisual(p) {
  const guided=readingLessons.get(p.id)?.walk;
  const frames=solutionScenes[p.id]||(guided ? guided.map(([before,decision,after],i)=>
    pictureStep('Decision '+(i+1),decision,pictureRow('Before',[before]),pictureRow('After',[after],[0]))
  ) : p.solution?.trace);
  return frames ? trace(frames,'Play the solution walkthrough',[36,48,54,73,289,59].includes(p.id)) : '';
}

function pictureStep(title,note,...rows) { return [title,[],[],note,rows]; }
function pictureRow(label,values,active=[],options={}) {return {label,values,active,indexed:false,...options};}
function pictureGraph(labels,edges,highlights,options={}) {
  return {graph:true,labels,edges,highlights,directed:true,...options};
}

const listNodes=['1','2','3','∅'];
const listStep=(title,note,edges,active,details)=>pictureStep(title,note,
  pictureGraph(listNodes,edges,[active],{linear:true,details}));

function segmentScene(title,note,totals,active) {
  return pictureStep(title,note,pictureGraph(totals,[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]],active,
    {levels:[0,1,1,2,2,2,2],details:['[0,3]','[0,1]','[2,3]','[0]','[1]','[2]','[3]'],directed:false}));
}
function balloonScene(title,note,values,active,reward,total) {
  return pictureStep(title,note,
    pictureRow('Values with boundary sentinels',values,active),
    pictureRow('Coins from this pop',[reward]),
    pictureRow('Total coins',[total]));
}
function graphCourseStep(title,note,active,counts,ready) {
  return pictureStep(title,note,pictureGraph(['0','1','2','3'],[[0,1],[0,2],[1,3],[2,3]],active,
    {details:counts.map(n=>'needs '+n)}),pictureRow('Ready queue',ready));
}
function trieStep(title,note,active,apple=false) {
  const labels=['root','a','p','p',...(apple?['l','e']:[])];
  return pictureStep(title,note,pictureGraph(labels,labels.slice(1).map((_,i)=>[i,i+1]),active,
    {linear:true,details:['','','','word: app','','word: apple']}));
}

const solutionScenes = {
  217: [
    pictureStep('Read the first 1','The set is empty. Insert 1 and advance.',pictureRow('Input',[1,2,3,1],[0],{indexed:true}),pictureRow('Seen values',[1])),
    pictureStep('Remember 2 and 3','Both values are new. Now the set contains 1, 2 and 3.',pictureRow('Input',[1,2,3,1],[1,2],{indexed:true}),pictureRow('Seen values',[1,2,3],[1,2])),
    pictureStep('Find the second 1','The earlier 1 already occupies a place in the set. Return true.',pictureRow('Input',[1,2,3,1],[3],{indexed:true}),pictureRow('Seen values',[1,2,3],[0]))
  ],
  206: [
    listStep('Start at the head','prev is empty. cur points to 1. Save the next node before changing any link.',[[0,1],[1,2],[2,3]],0,['cur','','','prev']),
    listStep('Reverse the link out of 1','1 now points to null. Move prev to 1 and cur to the saved node 2.',[[0,3],[1,2],[2,3]],1,['prev','cur','','']),
    listStep('Reverse the link out of 2','Point 2 back to 1. The saved successor 3 is the next node to process.',[[0,3],[1,0],[2,3]],2,['','prev','cur','']),
    listStep('Reverse the link out of 3','3 now points to 2. cur has reached null, so prev is the new head.',[[0,3],[1,0],[2,1]],2,['','','new head','cur'])
  ],
  312: [
    balloonScene('Start with boundary 1s','The boundary 1s stay in place. The optimal order shown here is 1, 5, 3, then 8.',[1,3,1,5,8,1],[2],'—',0),
    balloonScene('Pop the interior 1','The remaining 5 now has 3 and 8 as its neighbors.',[1,3,5,8,1],[1,2,3],'3 × 1 × 5 = 15',15),
    balloonScene('Pop 5 between 3 and 8','Choosing 5 last inside the interval (3, 8) fixes both of its neighbors.',[1,3,8,1],[1,2],'3 × 5 × 8 = 120',135),
    balloonScene('Pop 3','Only 8 remains between the boundary 1s.',[1,8,1],[1],'1 × 3 × 8 = 24',159),
    balloonScene('Pop the last balloon','The last balloon has a boundary 1 on each side.',[1,1],[],'1 × 8 × 1 = 8',167)
  ],
  307: [
    segmentScene('Build the range-sum tree','Each internal node adds its two children. The full range sums to 16.',[16,6,10,2,4,3,7],[0]),
    segmentScene('Assign index 1 the value 5','The updated leaf changes its parent from 6 to 7 and the root from 16 to 17.',[17,7,10,2,5,3,7],[4,1,0]),
    segmentScene('Query indices 1 through 2','Only the two highlighted leaves fit the query. Add 5 + 3 = 8.',[17,7,10,2,5,3,7],[4,5])
  ],
  210: [
    graphCourseStep('Find a course with no prerequisites','Only course 0 is ready.',[0],[0,1,1,2],[0]),
    graphCourseStep('Complete course 0','Removing its outgoing prerequisites frees courses 1 and 2.',[1,2],[0,0,0,2],[1,2]),
    graphCourseStep('Complete course 1','Course 3 still has an unmet prerequisite from course 2.',[3],[0,0,0,1],[2]),
    graphCourseStep('Complete course 2','Course 3 can now be completed. One valid order is 0, 1, 2, 3.',[3],[0,0,0,0],[3])
  ],
  208: [
    trieStep('Insert app','Follow or create each letter. Mark the last p as a complete word.',[3]),
    trieStep('Insert apple','Reuse the first three edges. Add l and e, and mark e as a second word ending.',[3,5],true),
    trieStep('Look up ap','The p node exists, so ap is a prefix. It has no word marker, so search for ap returns false.',[2],true)
  ],
  200: [
    pictureStep('Spot the first island','Begin at the top-left land cell and follow horizontal or vertical land neighbors.',pictureRow('Map · 1 is land, 0 is water',[1,1,0,0,1,0,0,0,1],[0],{columns:3})),
    pictureStep('Mark its connected land','All three highlighted cells belong to one island. Diagonal adjacency does not connect the bottom-right cell.',pictureRow('Map · 1 is land, 0 is water',[1,1,0,0,1,0,0,0,1],[0,1,4],{columns:3})),
    pictureStep('Find the remaining island','The bottom-right cell is unvisited land, so the island count increases to 2.',pictureRow('Map · 1 is land, 0 is water',[1,1,0,0,1,0,0,0,1],[8],{columns:3}))
  ],
  994: [
    pictureStep('Minute 0: begin at the rotten orange','The top-left orange can spread to its two fresh neighbors.',pictureRow('Orchard · 2 rotten, 1 fresh, 0 empty',[2,1,1,1,1,0],[0],{columns:3})),
    pictureStep('Minute 1: spread one edge','Only the new rotten oranges can spread farther next minute.',pictureRow('Orchard · 2 rotten, 1 fresh, 0 empty',[2,2,1,2,1,0],[1,3],{columns:3})),
    pictureStep('Minute 2: finish this example','Both remaining fresh oranges rot. The answer is 2 minutes.',pictureRow('Orchard · 2 rotten, 1 fresh, 0 empty',[2,2,2,2,2,0],[2,4],{columns:3}))
  ],
  1649: [
    pictureStep('Before inserting a second 3','Existing values are 1, 3 and 5. Two prefix counts tell us how many values are strictly smaller or greater.',pictureRow('Existing values',[1,3,5],[1])),
    pictureStep('Count values strictly below 3','The Fenwick tree gives prefix(2) = 1. The existing 3 does not count as smaller.',pictureRow('Value buckets',[1,0,1,0,1],[0,1],{indexed:true,firstIndex:1}),pictureRow('Smaller',[1])),
    pictureStep('Count values strictly above 3','Prefix(3) is 2, so 3 − 2 = 1 value is greater. Pay min(1, 1) = 1, then update the tree.',pictureRow('Value buckets',[1,0,1,0,1],[0,1,2],{indexed:true,firstIndex:1}),pictureRow('Greater · insertion cost',[1,1]))
  ],
  743: [
    pictureStep('Compare the direct routes','From node 1, the direct arrival times are 5 at node 2 and 1 at node 3.',pictureGraph(['1','2','3'],[[0,1,5],[0,2,1],[2,1,2]],[0],{details:['time 0','time 5','time 1']})),
    pictureStep('Follow the shorter route through 3','Reaching node 3 takes 1 unit. The edge to node 2 takes 2 more, improving the arrival from 5 to 3.',pictureGraph(['1','2','3'],[[0,1,5],[0,2,1],[2,1,2]],[2,1],{details:['time 0','time 3','time 1'],focusIndex:2})),
    pictureStep('The last signal arrives at time 3','Node 2 is the last to hear the signal. The network delay is the largest shortest arrival time.',pictureGraph(['1','2','3'],[[0,1,5],[0,2,1],[2,1,2]],[1],{details:['time 0','time 3','time 1'],chosen:[1,2]}))
  ],
  704: [
    pictureStep('Check the middle','Search for 9 in the active range. Index 2 holds 3, so indices 0 through 2 can be dropped.',pictureRow('Sorted array',[-1,0,3,5,9,12],[2],{indexed:true})),
    pictureStep('Narrow to indices 3–5','The new middle is index 4. Its value is 9, so return index 4.',pictureRow('Sorted array',[-1,0,3,5,9,12],[4],{indexed:true}))
  ]
};
