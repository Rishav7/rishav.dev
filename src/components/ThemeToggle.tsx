import {useState} from 'react';
export default function ThemeToggle(){
  const [mode,setMode]=useState(()=>document.documentElement.dataset.mode==='light'?'light':'dark');
  const next=mode==='dark'?'light':'dark';
  const toggle=()=>{document.documentElement.dataset.mode=next;try{localStorage.setItem('mode',next)}catch{}setMode(next)};
  return <button type="button" onClick={toggle} aria-label={`Switch to ${next} theme`} className="min-w-16 border border-rule px-2 py-1 hover:border-ink">{next.toUpperCase()}</button>;
}
