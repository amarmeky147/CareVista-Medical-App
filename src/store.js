import { create } from 'zustand';
import { api } from './api';
export const useClinic = create((set,get)=>({
 doctors: [], appointments: [], doctorsStatus:'idle', appointmentsStatus:'idle', doctorsError:'', appointmentsError:'',
 loadDoctors: async()=>{if(get().doctorsStatus==='loading')return;set({doctorsStatus:'loading',doctorsError:''});try{const {data}=await api.get('/doctors');set({doctors:data,doctorsStatus:'success'});}catch{set({doctorsStatus:'error',doctorsError:'Could not load doctors. Please try again.'});}},
 loadAppointments: async()=>{if(get().appointmentsStatus==='loading')return;set({appointmentsStatus:'loading',appointmentsError:''});try{const {data}=await api.get('/appointments');set({appointments:data,appointmentsStatus:'success'});}catch{set({appointmentsStatus:'error',appointmentsError:'Could not load appointments. Please try again.'});}},
 saveAppointment: async(data,id)=>{const response=id?await api.put('/appointments/'+id,{...data,id}):await api.post('/appointments',data);set({appointments:id?get().appointments.map(a=>a.id===id?response.data:a):[...get().appointments,response.data]});return response.data;},
 cancelAppointment: async(id)=>{await api.delete('/appointments/'+id);set({appointments:get().appointments.filter(a=>a.id!==id)});}
}));
