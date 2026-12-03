import {View,StyleSheet} from 'react-native';
import {colors} from '../theme/colors';
export default function ProgressBar({value,color=colors.primary}) {return <View accessibilityRole="progressbar" accessibilityValue={{min:0,max:100,now:value}} style={s.track}><View style={[s.fill,{width:`${Math.max(0,Math.min(100,value))}%`,backgroundColor:color}]}/></View>;}
const s=StyleSheet.create({track:{height:7,backgroundColor:'#292F3D',borderRadius:6,overflow:'hidden'},fill:{height:'100%',borderRadius:6}});
