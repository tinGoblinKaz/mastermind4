package com.mastermind.api.service;
import com.mastermind.api.model.*;
import com.mastermind.api.model.TarefaDtos.*;
import com.mastermind.api.exception.ApiException;
import java.time.*;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service
public class TarefaService {
    private final UsuarioRepository usuarios; private final DiaRepository dias; private final TarefaRepository tarefas; private final GamificacaoService gamificacao;
    public TarefaService(UsuarioRepository usuarios,DiaRepository dias,TarefaRepository tarefas,GamificacaoService gamificacao) { this.usuarios=usuarios;this.dias=dias;this.tarefas=tarefas;this.gamificacao=gamificacao; }
    @Transactional(readOnly=true) public List<Resposta> listar(Integer usuario,LocalDate data) {
        return tarefas.findByUsuario_IdAndDia_DataOrderByHorarioAscIdAsc(usuario,data).stream().map(Resposta::de).toList();
    }
    @Transactional(readOnly=true) public Resposta detalhe(Integer usuario,Integer id) { return Resposta.de(buscar(usuario,id)); }
    @Transactional public Resposta criar(Integer usuario,Dados d) {
        Usuario u=bloquear(usuario); Dia dia=dia(u,d.data()); Tarefa t=new Tarefa(); t.setUsuario(u); aplicar(t,d,dia);
        tarefas.saveAndFlush(t); atualizarDia(usuario,dia); return Resposta.de(t);
    }
    @Transactional public Resposta alterar(Integer usuario,Integer id,Dados d) {
        Usuario u=bloquear(usuario); Tarefa t=buscar(usuario,id); Dia antigo=t.getDia(); Dia novo=dia(u,d.data());
        aplicar(t,d,novo); tarefas.saveAndFlush(t); atualizarDia(usuario,antigo); if(antigo==null||!antigo.getId().equals(novo.getId())) atualizarDia(usuario,novo);
        return Resposta.de(t);
    }
    @Transactional public Resposta concluir(Integer usuario,Integer id) {
        Usuario u=bloquear(usuario); Tarefa t=buscar(usuario,id);
        if(t.getProgresso()==100) return Resposta.de(t).comPerfil(gamificacao.perfil(u));
        t.setXp(t.getDificuldade().xp()); t.setProgresso(100);
        gamificacao.recompensar(u,t);
        tarefas.saveAndFlush(t); atualizarDia(usuario,t.getDia()); return Resposta.de(t).comPerfil(gamificacao.perfil(u));
    }
    @Transactional public void excluir(Integer usuario,Integer id) {
        bloquear(usuario); Tarefa t=buscar(usuario,id); Dia dia=t.getDia(); tarefas.delete(t); tarefas.flush(); atualizarDia(usuario,dia);
    }
    @Transactional(readOnly=true) public List<ResumoDia> calendario(Integer usuario,LocalDate inicio,LocalDate fim) {
        if(fim.isBefore(inicio)||fim.isAfter(inicio.plusDays(365))) throw new ApiException(HttpStatus.BAD_REQUEST,"Informe um intervalo de até 366 dias.");
        Map<LocalDate,long[]> totais=new TreeMap<>();
        for(Tarefa t:tarefas.findByUsuario_IdAndDia_DataBetweenOrderByDia_DataAscIdAsc(usuario,inicio,fim)) {
            long[] v=totais.computeIfAbsent(t.getDia().getData(),k->new long[2]); v[0]++; if(t.getProgresso()==100) v[1]++;
        }
        List<ResumoDia> resposta=new ArrayList<>();
        for(LocalDate data=inicio;!data.isAfter(fim);data=data.plusDays(1)) {
            long[] v=totais.getOrDefault(data,new long[2]); resposta.add(new ResumoDia(data,v[0],v[1],percentual(v[0],v[1])));
        }
        return resposta;
    }
    private Tarefa buscar(Integer usuario,Integer id) { return tarefas.findByIdAndUsuario_Id(id,usuario).orElseThrow(()->new ApiException(HttpStatus.NOT_FOUND,"Tarefa não encontrada.")); }
    private Usuario bloquear(Integer id) { return usuarios.bloquear(id).orElseThrow(()->new ApiException(HttpStatus.UNAUTHORIZED,"Usuário não encontrado.")); }
    private Dia dia(Usuario u,LocalDate data) { return dias.findByUsuario_IdAndData(u.getId(),data).orElseGet(()->{Dia d=new Dia();d.setData(data);d.setUsuario(u);return dias.saveAndFlush(d);}); }
    private void aplicar(Tarefa t,Dados d,Dia dia) { t.setNome(d.nome().trim());t.setDescricao(d.descricao());t.setHorario(d.horario());t.setDificuldade(d.dificuldade());if(t.getProgresso()!=100) t.setXp(d.dificuldade().xp());t.setDia(dia); }
    private void atualizarDia(Integer usuario,Dia dia) { if(dia!=null) {long total=tarefas.countByUsuario_IdAndDia_Id(usuario,dia.getId());long feitas=tarefas.countByUsuario_IdAndDia_IdAndProgresso(usuario,dia.getId(),100);dia.setProgresso(percentual(total,feitas));dias.save(dia);} }
    private int percentual(long total,long feitas) { return total==0?0:(int)Math.round(100.0*feitas/total); }
}
