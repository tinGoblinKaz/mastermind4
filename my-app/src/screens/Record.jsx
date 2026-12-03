import {useState,useCallback} from 'react';
import {Text,View} from 'react-native';
import {useTasks} from '../contexts/TasksContext';
import {useLoad} from '../utils/useLoad';
import {dateKey,monthRange,displayDate} from '../utils/dates';
import {Screen,Section,Card,LoadState,styles} from '../components/Screen';
import Calendar from '../components/Calendar';
import TaskList from '../components/TaskList';
import {colors} from '../theme/colors';
export default function Record({navigation}) {
  const [month,setMonth]=useState(dateKey()),[selected,setSelected]=useState(dateKey());const {calendar,list,revision}=useTasks();const [start,end]=monthRange(month);
  const loadMonth=useCallback(()=>calendar(start,end),[calendar,start,end]),loadDay=useCallback(()=>list(selected),[list,selected]);
  const summary=useLoad(loadMonth,revision),daily=useLoad(loadDay,revision);const days=summary.data??[],total=days.reduce((n,d)=>n+d.total,0),done=days.reduce((n,d)=>n+d.concluidas,0);
  return <Screen title="Registro" subtitle="Calendário e progresso das tarefas"><View style={{flexDirection:'row',gap:8}}><Card style={{flex:1}}><Text style={{color:colors.primary,fontSize:23,fontWeight:'800'}}>{summary.data?total:'—'}</Text><Text style={styles.muted}>Tarefas no mês</Text></Card><Card style={{flex:1}}><Text style={{color:colors.success,fontSize:23,fontWeight:'800'}}>{summary.data?done:'—'}</Text><Text style={styles.muted}>Concluídas</Text></Card></View>
    <Section>Calendário de atividades</Section><Calendar month={month} onMonth={m=>{setMonth(m);setSelected(monthRange(m)[0]);}} days={days} selected={selected} onSelect={setSelected} loading={summary.loading}/><LoadState {...summary}/>
    <Section>Tarefas · {displayDate(selected)}</Section><LoadState {...daily}/>{daily.data && <TaskList tasks={daily.data} navigation={navigation}/>}
  </Screen>;
}
