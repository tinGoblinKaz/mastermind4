import {useState,useCallback} from 'react';
import {Text,View,Pressable,StyleSheet} from 'react-native';
import {MaterialIcons} from '@expo/vector-icons';
import {Screen,ErrorMessage,styles} from '../components/Screen';
import Input from '../components/Input';
import Button from '../components/Button';
import Calendar from '../components/Calendar';
import {useTasks} from '../contexts/TasksContext';
import {dateKey,validDate,validTime,displayDate} from '../utils/dates';
import {colors,difficulties} from '../theme/colors';
export default function TaskForm({navigation,route}) {
  const existing=route.params?.task, initialDate=existing?.data??route.params?.data??dateKey();
  const [form,setForm]=useState({nome:existing?.nome??'',descricao:existing?.descricao??'',data:initialDate,horario:existing?.horario?.slice(0,5)??'',dificuldade:existing?.dificuldade??''});
  const [month,setMonth]=useState(initialDate),[showCalendar,setShowCalendar]=useState(false),[showDifficulty,setShowDifficulty]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(null),[fields,setFields]=useState({});
  const {create,update}=useTasks();const change=(key,value)=>setForm(p=>({...p,[key]:value}));
  async function submit(){if(busy)return;setError(null);setFields({});if(!form.nome.trim()||!form.dificuldade||!validDate(form.data)){setError('Informe título, dificuldade e data válidos.');return;}if(form.horario&&!validTime(form.horario)){setError('Horário inválido. Use HH:mm (ex.: 14:30).');return;}setBusy(true);try{const payload={...form,nome:form.nome.trim(),descricao:form.descricao.trim()||null,horario:form.horario?`${form.horario}:00`:null};if(existing)await update(existing.id,payload);else await create(payload);navigation.goBack();}catch(e){setError(e.message);setFields(e.fieldErrors??{});}finally{setBusy(false);}}
  const selected=difficulties.find(d=>d.value===form.dificuldade);
  return <Screen title={existing?'Editar tarefa':'Nova tarefa'} back={()=>navigation.goBack()} keyboard>
    <Input label="Título da tarefa" value={form.nome} onChangeText={v=>change('nome',v)} placeholder="Digite o nome da tarefa…" maxLength={150} error={fields.nome}/>
    <Input label="Descrição" value={form.descricao} onChangeText={v=>change('descricao',v)} placeholder="Adicione uma descrição…" multiline maxLength={5000} style={{minHeight:88,textAlignVertical:'top',paddingTop:12}} error={fields.descricao}/>
    <Text style={s.label}>Dificuldade</Text><Pressable accessibilityRole="button" accessibilityState={{expanded:showDifficulty}} onPress={()=>setShowDifficulty(v=>!v)} style={s.select}><MaterialIcons name="bar-chart" color={selected?.color??colors.textMuted} size={23}/><Text style={{color:selected?.color??colors.textMuted,flex:1}}>{selected?.label??'Selecione a dificuldade'}</Text><MaterialIcons name="expand-more" size={22} color={colors.textMuted}/></Pressable>
    {showDifficulty && <View style={s.options}>{difficulties.map(d=><Pressable key={d.value} onPress={()=>{change('dificuldade',d.value);setShowDifficulty(false);}} style={s.option} accessibilityRole="button"><Text style={{color:d.color,fontWeight:'600'}}>{d.label}</Text></Pressable>)}</View>}
    <Text style={s.label}>Data de vencimento</Text><Pressable accessibilityRole="button" accessibilityState={{expanded:showCalendar}} onPress={()=>{setMonth(form.data);setShowCalendar(v=>!v);}} style={s.select}><MaterialIcons name="calendar-today" color={colors.textMuted} size={20}/><Text style={[styles.body,{flex:1}]}>{displayDate(form.data)}</Text><MaterialIcons name="expand-more" color={colors.textMuted} size={22}/></Pressable>
    {showCalendar && <Calendar month={month} onMonth={setMonth} selected={form.data} onSelect={d=>{change('data',d);setShowCalendar(false);}}/>}
    <Input label="Horário (opcional)" placeholder="HH:mm" value={form.horario} onChangeText={v=>change('horario',v)} maxLength={5} error={fields.horario}/>
    <ErrorMessage message={error}/><Button title={existing?'Atualizar tarefa':'+ Criar tarefa'} loading={busy} onPress={submit}/>
  </Screen>;
}
const s=StyleSheet.create({label:{color:colors.text,fontSize:14,fontWeight:'600'},select:{minHeight:48,backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,borderRadius:12,flexDirection:'row',alignItems:'center',paddingHorizontal:14,gap:10},options:{borderWidth:1,borderColor:colors.border,borderRadius:10,backgroundColor:colors.surface},option:{padding:14,borderBottomColor:colors.border,borderBottomWidth:1}});
