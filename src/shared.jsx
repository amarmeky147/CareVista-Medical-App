import React from 'react';
import {UserRound} from 'lucide-react';
import {Link} from 'react-router-dom';
export function State({status,error,retry,empty}){if(status==='loading'||status==='idle')return <div className="state" role="status"><span className="spinner"/> Loading...</div>;if(status==='error')return <div className="state" role="alert">{error} <button onClick={retry}>Try again</button></div>;if(empty)return <div className="state">{empty}</div>;return null}
export function Avatar({doctor}){return <div className="avatar"><UserRound size={36}/><img loading="lazy" decoding="async" src={doctor.photo} alt="" onError={e=>{e.currentTarget.style.display='none'}}/></div>}
export function NotFound(){return <main className="wrap content"><div className="state"><h1>404</h1><p>Page not found.</p><Link className="primary" to="/">Back to doctors</Link></div></main>}
