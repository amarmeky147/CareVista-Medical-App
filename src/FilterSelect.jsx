import React,{useEffect,useId,useRef,useState} from 'react';
import {Check,ChevronDown} from 'lucide-react';

export default function FilterSelect({label,icon:Icon,value,onChange,options,placeholder}){
 const [open,setOpen]=useState(false),[active,setActive]=useState(0);
 const root=useRef(null),trigger=useRef(null),id=useId();
 const items=[{value:'',label:placeholder},...options.map(v=>({value:v,label:v}))];
 const selected=items.find(x=>x.value===value)||items[0];
 const show=()=>{setActive(Math.max(0,items.findIndex(x=>x.value===value)));setOpen(true)};
 const choose=i=>{onChange(items[i].value);setOpen(false);trigger.current?.focus()};
 useEffect(()=>{if(!open)return;const outside=e=>{if(!root.current?.contains(e.target))setOpen(false)};document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[open]);
 useEffect(()=>{if(open)document.getElementById(id+'-'+active)?.scrollIntoView({block:'nearest'})},[open,active,id]);
 const key=e=>{
  if(e.key==='Escape'&&open){e.preventDefault();setOpen(false);return}
  if(e.key==='Tab'){setOpen(false);return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!open)show();else setActive(i=>(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length);return}
  if(e.key==='Home'&&open){e.preventDefault();setActive(0)}
  if(e.key==='End'&&open){e.preventDefault();setActive(items.length-1)}
  if((e.key==='Enter'||e.key===' ')&&open){e.preventDefault();choose(active)}
 };
 return <div className={'filterselect'+(open?' is-open':'')} ref={root} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
  <button ref={trigger} type="button" role="combobox" className="selecttrigger" aria-label={label+': '+selected.label} aria-haspopup="listbox" aria-expanded={open} aria-controls={open?id:undefined} aria-activedescendant={open?id+'-'+active:undefined} onKeyDown={key} onClick={()=>open?setOpen(false):show()}>
   <Icon size={18}/><span>{selected.label}</span><ChevronDown className="chevron" size={17}/>
  </button>
  {open&&<div className="selectmenu" id={id} role="listbox" aria-label={label}>
   <div className="menuheading" aria-hidden="true">{label}</div>
   {items.map((item,i)=><div key={item.value} id={id+'-'+i} role="option" aria-selected={value===item.value} className={'selectoption'+(active===i?' is-active':'')} onMouseEnter={()=>setActive(i)} onMouseDown={e=>e.preventDefault()} onClick={()=>choose(i)}>
    <span>{item.label}</span>{value===item.value&&<Check size={16}/>}
   </div>)}
  </div>}
 </div>
}
