import {useState} from 'react';
export const EMAIL='rajrishav381.rr@gmail.com';
export default function CopyEmail({label='COPY EMAIL'}:{label?:string}){
  const [status,set]=useState('');
  const copy=async()=>{try{await navigator.clipboard.writeText(EMAIL);set('COPIED')}catch{set(EMAIL)}setTimeout(()=>set(''),3000)};
  return <button className="btn" onClick={copy} aria-live="polite">{status||label}</button>;
}
