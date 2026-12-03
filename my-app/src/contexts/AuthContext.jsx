import { createContext, useContext, useState, useCallback } from 'react';
import * as api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({children}) {
  const [session,setSession]=useState(null);
  const entrar=async (dados)=>{const result=await api.login(dados);setSession(result);};
  const sair=async ()=>{try {if(session) await api.logout(session.token);} finally {setSession(null);}};
  const expirar=useCallback((token)=>setSession(current=>current?.token===token?null:current),[]);
  const atualizarPerfil=useCallback((token,usuario)=>setSession(current=>current?.token===token && usuario.xp>=current.usuario.xp?{...current,usuario}:current),[]);
  const refresh=useCallback(async (token)=>{
    try { const usuario=await api.getPerfil(token); atualizarPerfil(token,usuario); return usuario; }
    catch(e){if(e.status===401)expirar(token);throw e;}
  },[expirar,atualizarPerfil]);
  const selecionar=async id=>{const token=session.token;try{const usuario=await api.selectPersonagem(token,id);atualizarPerfil(token,usuario);}catch(e){if(e.status===401)expirar(token);throw e;}};
  return <AuthContext.Provider value={{session,entrar,sair,expirar,refresh,selecionar,atualizarPerfil}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
