
let labTimer;
function stopLabPlayback(){if(labTimer)clearInterval(labTimer);labTimer=undefined;}
function visualLegend() {
  return '<div class="lab-key"><span><i class="is-current"></i>Current step</span><span><i class="is-changed"></i>Value changed</span></div>';
}
function labRow(r, before) {
  const cols=r.columns||Math.max(1,Math.min(10,r.values.length));
  const indexed=r.indexed!==false;
  const balloons=r.label==='Values with boundary sentinels';
  return '<section class="lab-state-row'+(balloons?' lab-balloons':'')+'"><h3>'+esc(r.label)+'</h3><div class="lab-cells" style="--columns:'+cols+'">'+
   (r.values.length?r.values.map((value,i)=>{
     const selected=r.active.includes(i),changed=before&&before.values[i]!==undefined&&before.values[i]!==value;
     const index=r.columns?Math.floor(i/cols)+','+i%cols:i+(r.firstIndex||0);
     return '<div class="lab-tile'+(selected?' is-current':'')+(changed?' is-changed':'')+'">'+
       (indexed?'<small>'+index+(r.tags?.[i]?' · '+esc(r.tags[i]):'')+'</small>':'')+'<strong>'+esc(value)+'</strong>'+(changed?'<span class="lab-changed-dot" title="Value changed" aria-label="Value changed"></span>':'')+'</div>';
   }).join(''):'<p class="lab-empty-state">Empty</p>')+'</div></section>';
}
function labFrame(rows,previous=[]) {
  const graph=rows.find(r=>r.graph);
  const state=rows.filter(r=>!r.graph);
  const stateHtml=state.map(r=>labRow(r,previous.find(p=>p.label===r.label))).join('');
  return graph?'<div class="lab-graph-view"><div class="lab-graph-panel">'+graphMarkup(graph)+'</div>'+
    (stateHtml?'<div class="lab-graph-state" aria-label="Algorithm state">'+stateHtml+'</div>':'')+'</div>':stateHtml;
}
function graphMarkup(g) {
  const n=g.labels.length;
  const circularWidth=620;
  const levels=g.levels,linear=g.linear;
  const width=levels?Math.max(570,n*27):linear?Math.max(560,n*76):circularWidth;
  const height=levels?120+Math.max(...levels)*78:linear?185:375;
  const radius=25;
  const points=g.labels.map((_,i)=>n===1?[width/2,height/2]:[width/2+215*Math.cos(-Math.PI/2+2*Math.PI*i/n),height/2+127*Math.sin(-Math.PI/2+2*Math.PI*i/n)]);
  if(levels){
    const children=g.labels.map(()=>[]);
    for(const [u,v] of g.edges)children[u].push(v);
    const leafCount=children.filter(c=>!c.length).length;
    let leaf=0;
    function place(u) {
      const positions=children[u].map(place);
      const x=positions.length?(positions[0]+positions.at(-1))/2:48+(width-96)*(++leaf)/(leafCount+1);
      points[u]=[x,52+78*levels[u]];return x;
    }
    place(0);
  }
  if(linear)for(let i=0;i<n;i++)points[i]=[n===1?width/2:49+i*(width-98)/(n-1),101];

  const series=new Map();
  for(const [u,v] of g.edges){
    const pair=Math.min(u,v)+':'+Math.max(u,v);
    series.set(pair,(series.get(pair)||0)+1);
  }
  const taken=new Map();
  const active=g.highlights||[];
  const focus=g.focus||((active.length===2&&g.edges.some(([a,b])=>(a===active[0]&&b===active[1]||!g.directed&&b===active[0]&&a===active[1])))?active:null);
  const pathEdges=[],weights=[];
  const arrow=(tip,tangent,variant)=>{
    if(!g.directed)return '';
    const len=Math.hypot(...tangent),dx=tangent[0]/len,dy=tangent[1]/len,[x,y]=tip;
    return '<path class="lab-edge-head '+variant+'" d="M'+x+' '+y+' L'+(x-12*dx+5*dy)+' '+(y-12*dy-5*dx)+' L'+(x-12*dx-5*dy)+' '+(y-12*dy+5*dx)+' Z"/>';
  };
  g.edges.forEach(([u,v,weight],i)=>{
    const [x,y]=points[u],[a,b]=points[v];
    const main=g.focusIndex!==undefined?g.focusIndex===i:focus&&(u===focus[0]&&v===focus[1]||!g.directed&&u===focus[1]&&v===focus[0]);
    const variant=main?'edge-focus':g.chosen?.includes(i)?'edge-chosen':'';
    const pair=Math.min(u,v)+':'+Math.max(u,v),k=taken.get(pair)||0;
    taken.set(pair,k+1);
    let path,tip,tangent,wx,wy;
    if(u===v){
      const rise=51+16*k;
      tip=[x+16,y-20];tangent=[-10,30];
      path='M'+(x-16)+' '+(y-20)+' C'+(x-46-k*8)+' '+(y-rise)+' '+(x+46+k*8)+' '+(y-rise)+' '+tip.join(' ');
      wx=x;wy=y-rise-4;
    }else{
      const d=Math.hypot(a-x,b-y),nx=(y-b)/d,ny=(a-x)/d;
      const symmetric=(k-(series.get(pair)-1)/2)*(u<v?1:-1)*59;
      const rise=linear&&Math.abs(u-v)>1?-84:0;
      const control=[(x+a)/2+nx*symmetric,(y+b)/2+ny*symmetric+rise];
      const outgoing=[control[0]-x,control[1]-y];tangent=[a-control[0],b-control[1]];
      const m=Math.hypot(...outgoing),l=Math.hypot(...tangent),offset=radius+4;
      const start=[x+radius*outgoing[0]/m,y+radius*outgoing[1]/m];
      tip=[a-offset*tangent[0]/l,b-offset*tangent[1]/l];
      path='M'+start.join(' ')+' Q'+control.join(' ')+' '+tip.join(' ');
      wx=(start[0]+2*control[0]+tip[0])/4+nx*11;
      wy=(start[1]+2*control[1]+tip[1])/4+ny*11;
    }
    pathEdges.push([main?1:0,'<path class="lab-edge '+variant+'" d="'+path+'"/>'+arrow(tip,tangent,variant)]);
    if(weight!==undefined) {
      const half=Math.max(11,String(weight).length*4.8+6);
      weights.push('<g class="lab-edge-weight '+variant+'"><rect x="'+(wx-half)+'" y="'+(wy-11)+'" width="'+(half*2)+'" height="22" rx="7"/><text x="'+wx+'" y="'+(wy+5)+'">'+esc(weight)+'</text></g>');
    }
  });
  const nodes=g.labels.map((label,i)=>{
    const [x,y]=points[i],status=g.status?.[i]||'',detail=g.details?.[i];
    const shape=levels&&String(label).length>3?'<rect x="'+(x-31)+'" y="'+(y-21)+'" width="62" height="42" rx="12"/>':'<circle cx="'+x+'" cy="'+y+'" r="'+radius+'"/>';
    return '<g class="lab-vertex '+status+(active.includes(i)?' is-current':'')+'">'+shape+
     '<text x="'+x+'" y="'+(y+6)+'">'+esc(label)+'</text>'+
     (detail!==undefined?'<text class="lab-vertex-detail" x="'+x+'" y="'+(y+45)+'">'+esc(detail)+'</text>':'')+'</g>';
  }).join('');
  const kind=levels?'Tree':linear?'Linked nodes':g.directed?'Directed graph':'Undirected graph';
  const legend=g.legend?.map(([cls,name])=>'<span><i class="'+cls+'"></i>'+esc(name)+'</span>').join('')||'';
  return '<div class="lab-graph-heading"><strong>'+kind+'</strong><span>'+n+' '+(levels||linear?'nodes':'vertices')+' · '+g.edges.length+' '+(linear?'links':'edges')+'</span></div>'+
    '<div class="lab-svg-scroll"><svg class="lab-network" role="img" aria-label="'+kind+' with '+n+' nodes" viewBox="0 0 '+width+' '+height+'">'+pathEdges.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')+weights.join('')+nodes+'</svg></div>'+
    (legend?'<div class="lab-key lab-graph-key">'+legend+'</div>':'')+
    '<details class="lab-edge-list"><summary>View '+(linear?'links':'edges')+' as text</summary><p>'+esc(g.edges.map(([u,v,w])=>g.labels[u]+(g.directed?' → ':' — ')+g.labels[v]+(w===undefined?'':' (weight '+w+')')).join(', ')||'No edges')+'</p></details>';
}
const legacyPlayer = {
  segment:['ss','sprev','snext','segdesc'],sudoku:['sds','sdprev','sdnext','sdnote'],
  window:['wins','winprev','winnext','winnote'],bfs:['bfsstep','bfprev','bfnext','bfsnote']
};
function enhanceLabPlayer(key,newLab) {
  const ids=newLab?['studyStep','studyPrev','studyNext','studyMessage']:(legacyPlayer[key]||['xstep','xprev','xnext','xnote']);
  const [slider,previous,next,note]=ids.map($);
  if(!slider||!previous||!next||!note)return;
  const controls=slider.closest('.controls');
  const panel=controls.closest('.diagram');
  controls.classList.add('lab-player');
  panel.classList.add('lab-stage');
  const canvas=panel.querySelector('.canvas');
  if(canvas)canvas.before(controls,note);
  if(!panel.querySelector('.lab-stage-head')){
    const header=document.createElement('div');
    header.className='lab-stage-head';
    header.innerHTML='<h2>Walkthrough</h2><p>Play the trace or move one step at a time.</p>';
    panel.prepend(header);
  }
  const play=document.createElement('button');
  play.type='button';play.textContent='Play';
  const restart=document.createElement('button');
  restart.type='button';restart.textContent='Restart';
  const finish=document.createElement('button');
  finish.type='button';finish.textContent='Last step';
  controls.prepend(restart,play);
  controls.append(finish);
  previous.setAttribute('aria-label','Previous step');
  next.setAttribute('aria-label','Next step');
  note.setAttribute('aria-live','polite');
  function pause(){
    stopLabPlayback();
    play.textContent='Play';
    play.setAttribute('aria-pressed','false');
    note.setAttribute('aria-live','polite');
  }
  function goTo(value) {
    slider.value=String(value);
    slider.dispatchEvent(new Event('input',{bubbles:true}));
  }
  function sync() {
    const max=Number(slider.max),current=Number(slider.value);
    slider.style.setProperty('--trace-position',(max?100*current/max:0)+'%');
    slider.setAttribute('aria-valuetext','Step '+(current+1)+' of '+(max+1));
    play.disabled=max===0;
    if(current===max&&labTimer)pause();
  }
  restart.onclick=()=>{pause();goTo(0);};
  finish.onclick=()=>{pause();goTo(Number(slider.max));};
  play.onclick=()=>{
    if(labTimer){pause();return;}
    if(Number(slider.value)>=Number(slider.max))goTo(0);
    play.textContent='Pause';play.setAttribute('aria-pressed','true');
    note.setAttribute('aria-live','off');
    labTimer=setInterval(()=>{
      if(!slider.isConnected||next.disabled){pause();return;}
      goTo(Number(slider.value)+1);
    },1050);
  };
  panel.addEventListener('change',pause);
  panel.addEventListener('click',e=>{if(e.target!==play&&e.target!==restart)pause();});
  const observer=new MutationObserver(sync);
  observer.observe(note,{childList:true,characterData:true,subtree:true});
  sync();
}
