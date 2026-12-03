import { createContext,useContext,useState,useCallback } from 'react';
import {useAuth} from './AuthContext';
import * as api from '../services/api';
const TasksContext=createContext(null);
export function TasksProvider({children}) {
  const {session,expirar,atualizarPerfil}=useAuth(); const token=session?.token;
  const [revision,setRevision]=useState(0);
  const execute=useCallback(async (fn,...args)=>{
    try {return await fn(token,...args);} catch(e){if(e.status===401) expirar(token);throw e;}
  },[token,expirar]);
  const list=useCallback(data=>execute(api.getTarefas,data),[execute]);
  const detail=useCallback(id=>execute(api.getTarefa,id),[execute]);
  const calendar=useCallback((inicio,fim)=>execute(api.getCalendario,inicio,fim),[execute]);
  const mutate=useCallback(async (fn,...args)=>{const result=await execute(fn,...args);setRevision(n=>n+1);return result;},[execute]);
  const create=useCallback(data=>mutate(api.createTarefa,data),[mutate]);
  const update=useCallback((id,data)=>mutate(api.updateTarefa,id,data),[mutate]);
  const complete=useCallback(async id=>{const result=await mutate(api.concluirTarefa,id);if(result.perfil) atualizarPerfil(token,result.perfil);return result;},[mutate,atualizarPerfil,token]);
  const remove=useCallback(id=>mutate(api.deleteTarefa,id),[mutate]);
  return <TasksContext.Provider value={{revision,list,detail,calendar,create,update,complete,remove}}>{children}</TasksContext.Provider>;
}
export const useTasks=()=>useContext(TasksContext);
