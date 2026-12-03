import { ScrollView,View,Text,StyleSheet,Pressable,ActivityIndicator,KeyboardAvoidingView,Platform } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {MaterialIcons} from '@expo/vector-icons';
import {colors} from '../theme/colors';
import Button from './Button';
export function Screen({children,title,subtitle,back,right,keyboard=false}) {
  return <SafeAreaView style={styles.safe} edges={['top','left','right','bottom']}>
    <KeyboardAvoidingView style={styles.flex} behavior={keyboard && Platform.OS==='ios'?'padding':undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        {title && <View style={styles.header}>
          {back && <Pressable accessibilityRole="button" accessibilityLabel="Voltar" onPress={back} hitSlop={12}><MaterialIcons name="chevron-left" size={28} color={colors.textMuted}/></Pressable>}
          <View style={styles.flex}><Text style={styles.title}>{title}</Text>{subtitle && <Text style={styles.muted}>{subtitle}</Text>}</View>{right}
        </View>}
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}
export function Section({children}) {return <Text style={styles.section}>{children}</Text>;}
export function Card({children,style}) {return <View style={[styles.card,style]}>{children}</View>;}
export function ErrorMessage({message}) {return message?<Text accessibilityRole="alert" style={styles.error}>{message}</Text>:null;}
export function LoadState({loading,error,reload}) {return loading?<ActivityIndicator color={colors.primary} style={{margin:20}}/>:error?<View style={{gap:10}}><ErrorMessage message={error}/><Button title="Tentar novamente" variant="secondary" onPress={reload}/></View>:null;}
export const styles=StyleSheet.create({safe:{flex:1,backgroundColor:colors.background},flex:{flex:1},content:{paddingHorizontal:18,paddingTop:18,paddingBottom:24,gap:14,maxWidth:640,width:'100%',alignSelf:'center'},header:{flexDirection:'row',alignItems:'center',gap:10,marginBottom:8},title:{color:colors.text,fontSize:26,fontWeight:'800'},muted:{color:colors.textMuted,fontSize:13},section:{fontSize:12,color:colors.textMuted,fontWeight:'700',letterSpacing:1,textTransform:'uppercase'},card:{backgroundColor:colors.surface,borderColor:colors.border,borderWidth:1,borderRadius:12,padding:14,gap:8},error:{color:colors.danger,fontSize:14},body:{color:colors.text,fontSize:15},row:{flexDirection:'row',alignItems:'center',gap:10},link:{color:colors.primary,fontWeight:'600'}});
