import {View,Text,Pressable,StyleSheet} from 'react-native';
import {MaterialIcons} from '@expo/vector-icons';
import {colors} from '../theme/colors';
import {monthCells,monthLabel,changeMonth,displayDate} from '../utils/dates';
export default function Calendar({month,onMonth,days=[],selected,onSelect,loading}) {
  const cells=monthCells(month),lookup=new Map(days.map(d=>[d.data,d]));
  return <View style={s.card}>
    <View style={s.heading}><Pressable accessibilityRole="button" accessibilityLabel="Mês anterior" onPress={()=>onMonth(changeMonth(month,-1))} hitSlop={8}><MaterialIcons name="chevron-left" color={colors.primary} size={27}/></Pressable><Text style={s.title}>{monthLabel(month)}</Text><Pressable accessibilityRole="button" accessibilityLabel="Próximo mês" onPress={()=>onMonth(changeMonth(month,1))} hitSlop={8}><MaterialIcons name="chevron-right" color={colors.primary} size={27}/></Pressable></View>
    <View style={s.grid}>{['D','S','T','Q','Q','S','S'].map((d,i)=><View key={i} style={s.cell}><Text style={s.label}>{d}</Text></View>)}
      {cells.map((key,i)=>{if(!key)return <View key={`empty-${i}`} style={s.cell}/>;const d=lookup.get(key);const progress=d?.progresso??0;const bg=progress===100?'#397C4C':progress>50?'#2C603F':progress>0?'#22452D':d?.total?'#273544':colors.surface;return <View key={key} style={s.cell}><Pressable accessibilityRole="button" accessibilityLabel={`${displayDate(key)}, ${d?.concluidas??0} de ${d?.total??0} tarefas concluídas`} accessibilityState={{selected:key===selected}} onPress={()=>onSelect(key)} style={[s.day,{backgroundColor:bg,borderColor:key===selected?colors.primary:colors.border,borderWidth:key===selected?2:1}]}><Text style={s.number}>{Number(key.slice(-2))}</Text>{!!d?.total && !loading && <Text style={s.count}>{d.concluidas}/{d.total}</Text>}</Pressable></View>;})}
    </View><Text style={s.label}>Mais verde = maior proporção de tarefas concluídas.</Text>
  </View>;
}
const s=StyleSheet.create({card:{padding:12,gap:12,backgroundColor:colors.surface,borderRadius:12,borderWidth:1,borderColor:colors.border},heading:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},title:{color:colors.text,fontWeight:'700',fontSize:16,textTransform:'capitalize'},grid:{flexDirection:'row',flexWrap:'wrap'},cell:{width:'14.2857%',padding:2,alignItems:'center'},day:{width:'100%',minHeight:43,alignItems:'center',justifyContent:'center',borderRadius:7},number:{color:colors.text,fontWeight:'600'},count:{color:'#D0EBD8',fontSize:10},label:{color:colors.textMuted,fontSize:11}});
