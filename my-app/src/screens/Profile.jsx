import {useState} from 'react';
import {Text,Image,View} from 'react-native';
import {useAuth} from '../contexts/AuthContext';
import {Screen,Card,Section,ErrorMessage,styles} from '../components/Screen';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import {characterImage} from '../utils/characters';
export default function Profile(){
  const {session,sair,selecionar,refresh}=useAuth();const [busy,setBusy]=useState(false),[error,setError]=useState(null);const u=session?.usuario;if(!u)return null;
  async function action(fn){if(busy)return;setBusy(true);setError(null);try{await fn();}catch(e){setError(e.message);}finally{setBusy(false);}}
  const personagens=u.personagens??[];
  return <Screen title="Perfil"><Card style={{alignItems:'center'}}><Image source={characterImage(personagens.find(p=>p.selecionado)?.imagem)} style={{width:100,height:100}} resizeMode="contain"/><Text style={styles.title}>{u.nome}</Text><Text style={styles.muted}>@{u.username}</Text><Text style={styles.body}>{u.email}</Text><Text style={styles.body}>Nível {u.nivel} · {u.xp} XP</Text><View style={{width:'100%'}}><ProgressBar value={u.xp%100}/></View><Text style={styles.muted}>{100-u.xp%100} XP para o próximo nível</Text></Card>
    <Section>Personagens · {personagens.filter(p=>p.desbloqueado).length}/{personagens.length}</Section>
    {personagens.map(p=><Card key={p.id}><View style={{flexDirection:'row',alignItems:'center',gap:12}}><Image source={characterImage(p.imagem)} style={{width:64,height:64,opacity:p.desbloqueado?1:0.35}} resizeMode="contain"/><View style={{flex:1}}><Text style={styles.body}>{p.nome}</Text><Text style={styles.muted}>{p.selecionado?'Selecionado':p.desbloqueado?'Desbloqueado':`Bloqueado · Nível ${p.nivelDesbloqueio} · ${p.xpDesbloqueio} XP`}</Text></View></View>{p.desbloqueado&&!p.selecionado&&<Button title="Selecionar" disabled={busy} onPress={()=>action(()=>selecionar(p.id))}/>}</Card>)}
    <ErrorMessage message={error}/><Button title="Atualizar perfil" variant="secondary" disabled={busy} onPress={()=>action(()=>refresh(session.token))}/><Button title="Sair da conta" variant="secondary" disabled={busy} onPress={()=>action(sair)}/></Screen>;
}
