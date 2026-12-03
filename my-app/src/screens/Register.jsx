import {useState} from 'react';
import {Screen,ErrorMessage} from '../components/Screen';
import Input from '../components/Input';
import Button from '../components/Button';
import {cadastro} from '../services/api';
export default function Register({navigation}) {
  const [data,setData]=useState({nome:'',email:'',username:'',senha:''}),[confirm,setConfirm]=useState(''),[error,setError]=useState(null),[fields,setFields]=useState({}),[busy,setBusy]=useState(false);
  const change=(key,value)=>setData(p=>({...p,[key]:value}));
  async function submit(){if(busy)return;setError(null);setFields({});if(data.senha!==confirm){setError('As senhas não coincidem.');return;}if(Object.values(data).some(v=>!v.trim())){setError('Preencha todos os campos.');return;}if(data.senha.length<8){setError('A senha deve ter pelo menos 8 caracteres.');return;}setBusy(true);try{await cadastro({...data,nome:data.nome.trim(),email:data.email.trim(),username:data.username.trim()});navigation.reset({index:0,routes:[{name:'login',params:{cadastrado:true,identificador:data.username.trim()}}]});}catch(e){setError(e.message);setFields(e.fieldErrors??{});}finally{setBusy(false);}}
  return <Screen title="Criar conta" subtitle="Comece sua jornada" back={()=>navigation.goBack()} keyboard>
    <Input label="Nome" value={data.nome} onChangeText={v=>change('nome',v)} error={fields.nome} maxLength={100}/>
    <Input label="E-mail" value={data.email} onChangeText={v=>change('email',v)} error={fields.email} autoCapitalize="none" keyboardType="email-address" maxLength={150}/>
    <Input label="Username" value={data.username} onChangeText={v=>change('username',v)} error={fields.username} autoCapitalize="none" autoCorrect={false} maxLength={50}/>
    <Input label="Senha (mínimo 8 caracteres)" value={data.senha} onChangeText={v=>change('senha',v)} error={fields.senha} secureTextEntry maxLength={128}/>
    <Input label="Confirmar senha" value={confirm} onChangeText={setConfirm} secureTextEntry maxLength={128}/>
    <ErrorMessage message={error}/><Button title="Cadastrar" loading={busy} onPress={submit}/>
  </Screen>;
}
