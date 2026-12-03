package com.mastermind.api.model;
import jakarta.validation.constraints.*;
public final class AuthDtos {
    private AuthDtos() {}
    public record Cadastro(@NotBlank @Size(max=100) String nome,
        @NotBlank @Email @Size(max=150) String email,
        @NotBlank @Pattern(regexp="[A-Za-z0-9_.-]{3,50}", message="Use 3 a 50 letras, números, ponto, hífen ou sublinhado.") String username,
        @NotBlank @Size(min=8,max=128) String senha) {}
    public record Login(@NotBlank @Size(max=150) String identificador, @NotBlank @Size(max=128) String senha) {}
    public record Perfil(Integer id,String nome,String email,String username,int xp,int nivel,java.util.List<PersonagemRepository.Personagem> personagens) {
        public static Perfil de(Usuario u,java.util.List<PersonagemRepository.Personagem> personagens) { return new Perfil(u.getId(),u.getNome(),u.getEmail(),u.getUsername(),u.getXp(),u.getNivel(),personagens); }
    }
    public record Sessao(String token, Perfil usuario) {}
}
