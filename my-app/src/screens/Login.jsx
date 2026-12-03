import {useState} from 'react';
import {Text,View,StyleSheet} from 'react-native';
import {useAuth} from '../contexts/AuthContext';
import {Screen,ErrorMessage,styles} from '../components/Screen';
import Input from '../components/Input';
import Button from '../components/Button';
import {colors} from '../theme/colors';
export default function Login({navigation,route}) {
  const {entrar}=useAuth();const [identificador,setIdentificador]=useState(route.params?.identificador??''),[senha,setSenha]=useState(''),[error,setError]=useState(null),[busy,setBusy]=useState(false);
  async function submit(){if(busy)return;if(!identificador.trim()||!senha){setError('Preencha o e-mail ou username e a senha.');return;}setBusy(true);setError(null);try{await entrar({identificador:identificador.trim(),senha});}catch(e){setError(e.message);}finally{setBusy(false);}}
  return <Screen keyboard><View style={s.brand}><Text style={s.logo}>MASTERMIND</Text><Text style={styles.muted}>Organize suas tarefas. Evolua a cada dia.</Text></View><Text style={styles.title}>Entrar</Text>{route.params?.cadastrado && <Text style={{color:colors.success}}>Conta criada! Faça login.</Text>}<Input label="E-mail ou username" value={identificador} onChangeText={setIdentificador} autoCapitalize="none" autoCorrect={false}/><Input label="Senha" value={senha} onChangeText={setSenha} secureTextEntry maxLength={128} onSubmitEditing={submit}/><ErrorMessage message={error}/><Button title="Entrar" loading={busy} onPress={submit}/><Button title="Criar uma conta" variant="secondary" disabled={busy} onPress={()=>navigation.navigate('register')}/></Screen>;
}
const s=StyleSheet.create({brand:{alignItems:'center',gap:10,paddingVertical:45},logo:{color:colors.primary,fontWeight:'900',fontSize:30,letterSpacing:3}});
