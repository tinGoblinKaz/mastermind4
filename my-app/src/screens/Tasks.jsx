import {useState,useCallback,useEffect} from 'react';
import {View,Text,Pressable} from 'react-native';
import {MaterialIcons} from '@expo/vector-icons';
import {useTasks} from '../contexts/TasksContext';
import {useLoad} from '../utils/useLoad';
import {dateKey,addDays,displayDate} from '../utils/dates';
import {Screen,Section,LoadState,styles} from '../components/Screen';
import TaskList from '../components/TaskList';
import {colors} from '../theme/colors';
import Button from '../components/Button';
export default function Tasks({navigation,route}) {
  const [data,setData]=useState(route.params?.data??dateKey());
  useEffect(()=>{if(route.params?.data)setData(route.params.data);},[route.params?.data,route.params?.requestId]);
  const {list,revision}=useTasks(),loader=useCallback(()=>list(data),[list,data]);const state=useLoad(loader,revision);
  return <Screen title="Tarefas" right={<Button title="+ Nova" style={{minHeight:38,paddingHorizontal:12}} onPress={()=>navigation.navigate('taskForm',{data})}/> }>
    <View style={[styles.row,{justifyContent:'space-between'}]}><Pressable accessibilityLabel="Dia anterior" accessibilityRole="button" onPress={()=>setData(d=>addDays(d,-1))} hitSlop={10}><MaterialIcons name="chevron-left" color={colors.primary} size={28}/></Pressable><Text style={styles.body}>{displayDate(data)}{data===dateKey()?' · Hoje':''}</Text><Pressable accessibilityLabel="Próximo dia" accessibilityRole="button" onPress={()=>setData(d=>addDays(d,1))} hitSlop={10}><MaterialIcons name="chevron-right" color={colors.primary} size={28}/></Pressable></View>
    <Section>{data===dateKey()?'Tarefas de hoje':'Tarefas do dia'}</Section><LoadState {...state}/>{state.data && <TaskList tasks={state.data} navigation={navigation}/>}
  </Screen>;
}
