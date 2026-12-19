import {create} from 'zustand';
import {persist} from 'zustand/middleware';
export const usePreferences=create(persist((set)=>({
 theme:'light',favorites:[],
 toggleTheme:()=>set(s=>({theme:s.theme==='light'?'dark':'light'})),
 toggleFavorite:id=>set(s=>({favorites:s.favorites.includes(id)?s.favorites.filter(x=>x!==id):[...s.favorites,id]}))
}),{name:'carevista-preferences'}));
