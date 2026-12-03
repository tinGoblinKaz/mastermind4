import {useCallback} from 'react';
import {Text,View,Image,StyleSheet,Pressable} from 'react-native';
import {useAuth} from '../contexts/AuthContext';
import {useTasks} from '../contexts/TasksContext';
import {useLoad} from '../utils/useLoad';
import {dateKey,displayDate} from '../utils/dates';
import {Screen,Card,Section,LoadState,styles} from '../components/Screen';
import ProgressBar from '../components/ProgressBar';
import TaskList from '../components/TaskList';
import Button from '../components/Button';
import {colors} from '../theme/colors';
import {characterImage} from '../utils/characters';
export default function Home({navigation}) {
  const {session}=useAuth(),{list,revision}=useTasks();const today=dateKey();const loader=useCallback(()=>list(today),[list,today]);const state=useLoad(loader,revision);const tasks=state.data??[],done=tasks.filter(t=>t.progresso===100).length,progress=tasks.length?Math.round(done/tasks.length*100):0;
  return <Screen><Text style={styles.muted}>Olá,</Text><Text style={s.name}>{session.usuario.nome}</Text>
    <View style={s.hero}><Image source={characterImage(session.usuario.personagens?.find(p=>p.selecionado)?.imagem)} style={s.avatar} resizeMode="contain" accessibilityLabel="Ilustração de personagem"/><Card style={{flex:1}}><Text style={s.level}>NÍVEL {session.usuario.nivel}</Text><Text style={styles.muted}>{session.usuario.xp} XP acumulado</Text><ProgressBar value={session.usuario.xp%100}/><Text style={styles.muted}>{session.usuario.xp%100}/100 XP · próximo nível</Text></Card></View>
    <Card><View style={[styles.row,{justifyContent:'space-between'}]}><Text style={styles.body}>Progresso de hoje</Text><Text style={s.level}>{state.data?`${progress}%`:'—'}</Text></View><ProgressBar value={progress}/><Text style={styles.muted}>{state.data?`${done} de ${tasks.length} tarefas concluídas`:'Consultando tarefas…'}</Text></Card>
    <View style={[styles.row,{justifyContent:'space-between'}]}><Section>Tarefas de hoje · {displayDate(today)}</Section><Pressable onPress={()=>navigation.navigate('tasks',{data:today,requestId:Date.now()})}><Text style={styles.link}>Ver todas ›</Text></Pressable></View>
    <LoadState {...state}/>{state.data && <TaskList tasks={tasks} navigation={navigation}/>}
    <Button title="+ Nova tarefa" onPress={()=>navigation.navigate('taskForm',{data:today})}/>
  </Screen>;
}
const s=StyleSheet.create({name:{color:colors.text,fontWeight:'900',fontSize:29,letterSpacing:1},hero:{flexDirection:'row',alignItems:'center',gap:14},avatar:{width:105,height:105},level:{color:colors.primary,fontWeight:'800',fontSize:17}});
