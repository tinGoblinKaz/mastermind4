package com.mastermind.api.model;
import java.time.*;
import jakarta.validation.constraints.*;
public final class TarefaDtos {
    private TarefaDtos() {}
    public record Dados(@NotBlank @Size(max=150) String nome,@Size(max=5000) String descricao,
        @NotNull LocalDate data,LocalTime horario,@NotNull Dificuldade dificuldade) {}
    public record Resposta(Integer id,String nome,String descricao,LocalDate data,LocalTime horario,Dificuldade dificuldade,int progresso,int xp,AuthDtos.Perfil perfil) {
        public static Resposta de(Tarefa t) { return new Resposta(t.getId(),t.getNome(),t.getDescricao(),t.getDia()==null?null:t.getDia().getData(),t.getHorario(),t.getDificuldade(),t.getProgresso(),t.getXp(),null); }
        public Resposta comPerfil(AuthDtos.Perfil p) { return new Resposta(id,nome,descricao,data,horario,dificuldade,progresso,xp,p); }
    }
    public record ResumoDia(LocalDate data,long total,long concluidas,int progresso) {}
}
