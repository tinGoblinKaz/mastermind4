import {View,Text,Pressable,StyleSheet} from 'react-native';
import {MaterialIcons} from '@expo/vector-icons';
import {colors,difficulties} from '../theme/colors';
export default function TaskCard({task,onPress,onComplete,disabled}) {
  const done=task.progresso===100, difficulty=difficulties.find(x=>x.value===task.dificuldade);
  return <View style={s.card}>
    <Pressable accessibilityRole="checkbox" accessibilityLabel={`Concluir ${task.nome}`} accessibilityState={{checked:done,disabled:done||disabled}} onPress={onComplete} disabled={done||disabled} hitSlop={8} style={s.check}><MaterialIcons name={done?'check-circle':'radio-button-unchecked'} color={done?colors.success:colors.textMuted} size={24}/></Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel={`Detalhes de ${task.nome}`} onPress={onPress} style={s.content}>
      <Text style={s.title}>{task.nome}</Text>
      {!!task.descricao && <Text style={s.muted} numberOfLines={1}>{task.descricao}</Text>}
      <View style={s.row}>{difficulty && <Text style={[s.badge,{color:difficulty.color,backgroundColor:difficulty.color+'18'}]}>{difficulty.label}</Text>}<Text style={{color:colors.primary,fontSize:12}}>+{task.xp} XP</Text>{task.horario && <Text style={s.muted}>{task.horario.slice(0,5)}</Text>}{done && <Text style={{color:colors.success,fontSize:11}}>Concluída</Text>}</View>
    </Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel="Abrir detalhes" onPress={onPress} hitSlop={8}><MaterialIcons name="chevron-right" size={22} color={colors.textMuted}/></Pressable>
  </View>;
}
const s=StyleSheet.create({card:{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,borderRadius:12,padding:14},check:{paddingVertical:6},content:{flex:1,gap:6},title:{color:colors.text,fontSize:16,fontWeight:'700'},muted:{color:colors.textMuted,fontSize:12},row:{flexDirection:'row',alignItems:'center',gap:8,flexWrap:'wrap'},badge:{fontSize:11,fontWeight:'700',paddingHorizontal:7,paddingVertical:3,borderRadius:5}});
