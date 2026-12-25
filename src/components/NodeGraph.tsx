import {useRef,useState,type PointerEvent} from 'react';
type Node={id:string;label:string;x:number;y:number;spec:string};
const W=150,H=48;
const INITIAL:Node[]=[
 {id:'ui',label:'React 18 UI',x:20,y:30,spec:'Custom React Flow nodes and edges, memoized with React.memo, useMemo and useCallback.'},
 {id:'state',label:'Redux / State',x:230,y:120,spec:'Redux Toolkit with a reusable component architecture around it.'},
 {id:'api',label:'Node.js REST',x:40,y:220,spec:'Express APIs with caching, pagination and query optimization.'},
 {id:'ai',label:'RAG / MCP Agent',x:220,y:320,spec:'RAG and MCP integrations wired into workflow steps.'}];
export default function NodeGraph(){
  const [nodes,setNodes]=useState(INITIAL);
  const [active,setActive]=useState('ui');
  const drag=useRef<{id:string;dx:number;dy:number}|null>(null);
  const svg=useRef<SVGSVGElement>(null);
  const point=(e:PointerEvent)=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.current!.getScreenCTM()!.inverse());return{x:p.x,y:p.y}};
  const move=(e:PointerEvent)=>{const d=drag.current;if(!d)return;const p=point(e);
    setNodes(ns=>ns.map(n=>n.id===d.id?{...n,x:Math.min(400-W,Math.max(0,p.x-d.dx)),y:Math.min(400-H,Math.max(0,p.y-d.dy))}:n))};
  const stop=()=>{drag.current=null};
  const current=nodes.find(n=>n.id===active)!;
  return(
  <div className="flex flex-col border-t border-rule lg:border-l lg:border-t-0">
    <svg ref={svg} viewBox="0 0 400 400" className="w-full [background-image:linear-gradient(var(--rule)_1px,transparent_1px),linear-gradient(90deg,var(--rule)_1px,transparent_1px)] [background-size:32px_32px]" onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} aria-label="Draggable workflow pipeline">
      {nodes.slice(1).map((b,i)=>{const a=nodes[i],x1=a.x+W/2,y1=a.y+H,x2=b.x+W/2,y2=b.y,m=(y1+y2)/2;
        return <path key={b.id} d={`M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`} fill="none" stroke="var(--ink)" strokeDasharray="4 4"/>})}
      {nodes.map(n=><g key={n.id} transform={`translate(${n.x} ${n.y})`} tabIndex={0} role="button" aria-pressed={n.id===active} className="cursor-grab touch-none select-none"
        onFocus={()=>setActive(n.id)} onPointerDown={e=>{const p=point(e);drag.current={id:n.id,dx:p.x-n.x,dy:p.y-n.y};svg.current!.setPointerCapture(e.pointerId);setActive(n.id)}}>
        <rect width={W} height={H} fill="var(--paper)" stroke={n.id===active?'var(--signal)':'var(--ink)'} strokeWidth={n.id===active?2:1}/>
        <text x={W/2} y={29} textAnchor="middle" className="fill-ink font-mono text-[12px]">{n.label}</text></g>)}
    </svg>
    <p className="min-h-24 border-t border-rule p-5 text-sm" aria-live="polite"><b className="block font-mono text-xs">{current.label}</b>{current.spec}</p>
  </div>);
}
