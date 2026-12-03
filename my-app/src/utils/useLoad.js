import {useState,useCallback} from 'react';
import {useFocusEffect} from '@react-navigation/native';
// Cancelamento lógico impede que uma resposta antiga sobrescreva a data atual.
export function useLoad(loader, revision=0) {
  const [state,setState]=useState({data:null,error:null,loading:true});
  const [retry,setRetry]=useState(0);
  useFocusEffect(useCallback(()=>{
    let alive=true;setState({data:null,error:null,loading:true});
    (async()=>{try {const data=await loader();if(alive)setState({data,error:null,loading:false});}
      catch(e){if(alive)setState({data:null,error:e.message,loading:false});}})();
    return ()=>{alive=false;};
  },[loader,revision,retry]));
  return {...state,reload:()=>setRetry(n=>n+1)};
}
