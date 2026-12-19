import React,{useEffect,useLayoutEffect,useRef,useState,lazy,Suspense} from 'react';
import {Routes,Route,Link,NavLink,useLocation} from 'react-router-dom';
import {useForm} from 'react-hook-form';
import {Activity,ArrowLeft,ArrowRight,CalendarDays,Check,Clock,MapPin,Search,SlidersHorizontal,Star,Stethoscope,UserRound, Heart, Moon, Sun} from 'lucide-react';
import {useClinic} from './store';
import {usePreferences} from './preferences';
import {State,Avatar,NotFound} from './shared';
import FilterSelect from './FilterSelect';
const loadPages=()=>import('./ClinicPages');
const Detail=lazy(()=>loadPages().then(m=>({default:m.Detail})));
const AppointmentFormCore=lazy(()=>loadPages().then(m=>({default:m.AppointmentFormCore})));
const Appointments=lazy(()=>loadPages().then(m=>({default:m.Appointments})));
const Edit=lazy(()=>loadPages().then(m=>({default:m.Edit})));


function Header(){const {theme,toggleTheme}=usePreferences();useEffect(()=>{document.documentElement.dataset.theme=theme},[theme]);return <header><div className="nav wrap"><Link className="brand" to="/"><span className="brandmark"><Activity size={25}/></span>CareVista<span className="dot">.</span></Link><nav><NavLink to="/" end>Doctors</NavLink><NavLink to="/appointments">Appointments</NavLink><NavLink to="/favorites">Favorites</NavLink><button className="iconbutton" onClick={toggleTheme} aria-label="Toggle color theme">{theme==='light'?<Moon size={18}/>:<Sun size={18}/>}</button></nav></div></header>}
function Footer(){return <footer><div className="wrap">CareVista <span>·</span> Your care, made simple.</div></footer>}
function Card({doctor:d}){const {favorites,toggleFavorite}=usePreferences();const saved=favorites.includes(d.id);return <article className="card"><div className="cardtop"><Avatar doctor={d}/><div className="cardcontrols"><span className="rating"><Star size={15} fill="currentColor"/> {d.rating}</span><button className="iconbutton" aria-label={saved?'Remove favorite':'Add favorite'} aria-pressed={saved} onClick={()=>toggleFavorite(d.id)}><Heart size={17} fill={saved?'currentColor':'none'}/></button></div></div><span className="special">{d.specialty}</span><h2>{d.name}</h2><div className="meta"><MapPin size={16}/> {d.city}</div><div className="meta"><Stethoscope size={16}/> {d.experience} years experience</div><Link className="cardlink" to={'/doctors/'+d.id}>View profile <ArrowRight size={17}/></Link></article>}
function DoctorSkeleton(){return <div className="grid" role="status" aria-label="Loading doctors">{Array.from({length:8},(_,i)=><div className="card skeleton" key={i} aria-hidden="true"><div className="sk-top"><div className="sk-avatar"/><div className="sk-pill"/></div><div className="sk-line short"/><div className="sk-line"/><div className="sk-line medium"/><div className="sk-line short"/><div className="sk-divider"/><div className="sk-line medium"/></div>)}</div>}
function Doctors({favoritesOnly=false}){const favorites=usePreferences(s=>s.favorites);const {doctors,doctorsStatus,doctorsError,loadDoctors}=useClinic();const [query,Q]=useState(''),[special,S]=useState(''),[city,C]=useState('');const [debounced,D]=useState('');useEffect(()=>{const timer=setTimeout(()=>D(query),300);return ()=>clearTimeout(timer)},[query]);useEffect(()=>{if(doctorsStatus==='idle')loadDoctors()},[doctorsStatus,loadDoctors]);const specs=[...new Set(doctors.map(d=>d.specialty))].sort(),cities=[...new Set(doctors.map(d=>d.city))].sort();const [page,P]=useState(1);useEffect(()=>P(1),[debounced,special,city,favorites]);const list=doctors.filter(d=>(d.name+' '+d.specialty).toLowerCase().includes(debounced.trim().toLowerCase())&&(!favoritesOnly||favorites.includes(d.id))&&(!special||d.specialty===special)&&(!city||d.city===city));const pageSize=8;const pageCount=Math.max(1,Math.ceil(list.length/pageSize));const currentPage=Math.min(page,pageCount);const visible=list.slice((currentPage-1)*pageSize,currentPage*pageSize);return <><section className="hero"><div className="wrap hero-inner"><div className="hero-copy"><div className="eyebrow"><Activity size={16}/> CARE DIRECTORY</div><h1>{favoritesOnly?'Favorite doctors':'Find the right doctor.'}</h1><p>{favoritesOnly?'Your saved specialists are here.':'Explore specialists, compare profiles and book your next appointment.'}</p></div>{doctorsStatus==='success'&&<div className="directory-summary" aria-label="Directory overview"><span className="summary-label">{favoritesOnly?'YOUR COLLECTION':'DIRECTORY OVERVIEW'}</span><div className="summary-values"><div><strong>{favoritesOnly?favorites.length:doctors.length}</strong><span>{favoritesOnly?'Saved doctors':'Doctors'}</span></div><div><strong>{specs.length}</strong><span>Specialties</span></div></div></div>}</div></section><main className="wrap content"><div className="filters"><label className="search"><Search size={19}/><input placeholder="Search by doctor or specialty" value={query} onChange={e=>Q(e.target.value)}/></label><FilterSelect label="Specialty" icon={SlidersHorizontal} value={special} onChange={S} options={specs} placeholder="All specialties"/><FilterSelect label="City" icon={MapPin} value={city} onChange={C} options={cities} placeholder="All cities"/></div><div className="sectionhead"><h2>{favoritesOnly?'Saved doctors':'Our doctors'}</h2><span>{list.length} specialists</span></div>{doctorsStatus==='loading'||doctorsStatus==='idle'?<DoctorSkeleton/>:doctorsStatus!=='success'||!list.length?<State status={doctorsStatus} error={doctorsError} retry={loadDoctors} empty={!list.length?(favoritesOnly?'No saved doctors match your filters.':'No doctors match your filters.'):''}/>:<><div className="grid">{visible.map(d=><Card key={d.id} doctor={d}/>)}</div>{pageCount>1&&<div className="pagination" aria-label="Doctor pages"><button disabled={currentPage===1} onClick={()=>P(currentPage-1)}>Previous</button><span aria-live="polite">Page {currentPage} of {pageCount}</span><button disabled={currentPage===pageCount} onClick={()=>P(currentPage+1)}>Next</button></div>}</>}</main></>}
export default function App(){
 const location=useLocation();
 const [shown,setShown]=useState(location);
 const [leaving,setLeaving]=useState(false);
 const current=useRef(location);
 useLayoutEffect(()=>{
  if(current.current.pathname===location.pathname){
   current.current=location;setShown(location);setLeaving(false);return;
  }
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setLeaving(true);
  const timer=window.setTimeout(()=>{
   current.current=location;setShown(location);setLeaving(false);window.scrollTo(0,0);
  },reduce?0:170);
  return ()=>window.clearTimeout(timer);
 },[location]);
 return <><Header/><div className={'routeenter'+(leaving?' routeleave':'')} key={shown.pathname} aria-busy={leaving}>
 <Suspense fallback={<main className="wrap content"><State status="loading"/></main>}>
<Routes location={shown}><Route path="/doctors/:id" element={<Detail/>}/><Route path="/doctors/:id/book" element={<AppointmentFormCore/>}/><Route path="/favorites" element={<Doctors key="favorites" favoritesOnly/>}/><Route path="/" element={<Doctors/>}/><Route path="/appointments" element={<Appointments/>}/><Route path="/appointments/:id/edit" element={<Edit/>}/><Route path="*" element={<NotFound/>}/></Routes>
 </Suspense></div><Footer/></>;
}
