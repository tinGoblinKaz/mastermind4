import {useState} from 'react';
import {Text,View} from 'react-native';
import {useTasks} from '../contexts/TasksContext';
import {ErrorMessage,styles} from './Screen';
import TaskCard from './TaskCard';
export default function TaskList({tasks,navigation}) {
  const {complete}=useTasks();const [busy,setBusy]=useState(false),[error,setError]=useState(null);
  async function concluir(id){if(busy)return;setBusy(true);setError(null);try{await complete(id);}catch(e){setError(e.message);}finally{setBusy(false);}}
  return <View style={{gap:10}}><ErrorMessage message={error}/>{tasks.length===0?<Text style={styles.muted}>Nenhuma tarefa cadastrada nesta data.</Text>:tasks.map(t=><TaskCard key={t.id} task={t} disabled={busy} onComplete={()=>concluir(t.id)} onPress={()=>navigation.navigate('taskDetail',{id:t.id})}/>)}</View>;
}
