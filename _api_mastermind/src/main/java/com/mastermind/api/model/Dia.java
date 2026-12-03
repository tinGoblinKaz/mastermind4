package com.mastermind.api.model;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;
@Getter @Setter @Entity @Table(name="dia")
public class Dia {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) @Column(name="id_dia") private Integer id;
    @Column(name="data_dia", nullable=false) private LocalDate data;
    @Column(name="dia_progresso", nullable=false) private int progresso;
    @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="id_usuario") private Usuario usuario;
}
