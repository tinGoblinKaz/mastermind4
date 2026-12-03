import {useCallback,useState} from 'react';
import {Text,View} from 'react-native';
import {useTasks} from '../contexts/TasksContext';
import {useLoad} from '../utils/useLoad';
import {Screen,Card,LoadState,ErrorMessage,styles} from '../components/Screen';
import Button from '../components/Button';
import ConfirmDialog from '../components/ConfirmDialog';
import {displayDate} from '../utils/dates';
import {colors,difficulties} from '../theme/colors';
export default function TaskDetail({navigation,route}) {
  const {detail,complete,remove,revision}=useTasks(),id=route.params.id;const loader=useCallback(()=>detail(id),[detail,id]);const state=useLoad(loader,revision),task=state.data;
  const [confirm,setConfirm]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(null);
  async function action(fn,goBack=false){if(busy)return;setBusy(true);setError(null);try{await fn(id);if(goBack){setConfirm(false);navigation.goBack();}}catch(e){setError(e.message);}finally{setBusy(false);}}
  const diff=difficulties.find(d=>d.value===task?.dificuldade);
  return <Screen title="Detalhes da tarefa" back={()=>navigation.goBack()}><LoadState {...state}/>{task && <><Card><Text style={styles.title}>{task.nome}</Text><Text style={styles.muted}>{task.descricao||'Sem descrição'}</Text><Text style={styles.body}>Dificuldade: <Text style={{color:diff?.color??colors.text}}>{diff?.label??'—'}</Text></Text><Text style={styles.body}>{task.progresso===100?'XP recebido':'Recompensa'}: {task.xp} XP</Text><Text style={styles.body}>Data: {displayDate(task.data)}</Text><Text style={styles.body}>Horário: {task.horario?.slice(0,5)??'Não informado'}</Text><Text style={{color:task.progresso===100?colors.success:colors.textMuted}}>{task.progresso===100?'Concluída':'Pendente'}</Text></Card>
    <ErrorMessage message={!confirm?error:null}/><Button title={task.progresso===100?'Tarefa concluída':'Marcar como concluída'} disabled={task.progresso===100||busy} onPress={()=>action(complete)}/><View style={{flexDirection:'row',gap:10}}><Button title="Editar" variant="secondary" disabled={busy} style={{flex:1}} onPress={()=>navigation.navigate('taskForm',{task})}/><Button title="Excluir" variant="danger" disabled={busy} style={{flex:1}} onPress={()=>{setError(null);setConfirm(true);}}/></View></>}
    <ConfirmDialog visible={confirm} title="Excluir tarefa?" message="A tarefa será removida definitivamente." confirmLabel="Excluir" loading={busy} error={error} onCancel={()=>{if(!busy)setConfirm(false);}} onConfirm={()=>action(remove,true)}/>
  </Screen>;
}
