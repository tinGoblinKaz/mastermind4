package com.mastermind.api.model;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
@Getter @Setter @Entity @Table(name="usuario")
public class Usuario {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) @Column(name="id_usuario") private Integer id;
    @Column(name="usuario_nome", nullable=false, length=100) private String nome;
    @Column(name="usuario_email", nullable=false, unique=true, length=150) private String email;
    @Column(name="usuario_username", nullable=false, unique=true, length=50) private String username;
    @Column(name="usuario_senha", nullable=false, length=255) private String senha;
    @Column(name="usuario_xp", nullable=false) private int xp = 0;
    @Column(name="usuario_nivel", nullable=false) private int nivel = 1;
}
