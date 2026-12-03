package com.mastermind.api.model;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalTime;
@Getter @Setter @Entity @Table(name="tarefa")
public class Tarefa {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) @Column(name="id_tarefa") private Integer id;
    @Column(name="tarefa_nome", nullable=false, length=150) private String nome;
    @Column(name="tarefa_descricao", columnDefinition="TEXT") private String descricao;
    @Column(name="tarefa_horario") private LocalTime horario;
    @Enumerated(EnumType.STRING) @Column(name="tarefa_dificuldade", length=20) private Dificuldade dificuldade;
    @Column(name="tarefa_xp", nullable=false) private int xp;
    @Column(name="tarefa_progresso", nullable=false) private int progresso;
    @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="id_usuario") private Usuario usuario;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="id_dia") private Dia dia;
}
