package com.mastermind.api.service;
import com.mastermind.api.model.*;
import com.mastermind.api.model.AuthDtos.*;
import com.mastermind.api.exception.ApiException;
import java.security.SecureRandom;
import java.time.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
@Service
public class AuthService {
    private final UsuarioRepository usuarios;
    private final Senhas senhas;
    private final GamificacaoService gamificacao; private final PersonagemRepository personagens;
    private final SecureRandom random = new SecureRandom();
    private record Token(Integer usuario, Instant expira) {}
    private final Map<String,Token> sessoes = new ConcurrentHashMap<>();
    public AuthService(UsuarioRepository usuarios,Senhas senhas,GamificacaoService gamificacao,PersonagemRepository personagens) { this.usuarios=usuarios; this.senhas=senhas;this.gamificacao=gamificacao;this.personagens=personagens; }
    @Transactional public Perfil cadastrar(Cadastro d) {
        String email=d.email().trim().toLowerCase(Locale.ROOT), username=d.username().toLowerCase(Locale.ROOT);
        if(usuarios.existsByEmail(email)||usuarios.existsByUsername(username)) throw new ApiException(HttpStatus.CONFLICT,"E-mail ou username já cadastrado.");
        Usuario u=new Usuario(); u.setNome(d.nome().trim()); u.setEmail(email); u.setUsername(username); u.setSenha(senhas.hash(d.senha()));
        usuarios.saveAndFlush(u); gamificacao.sincronizar(u); return perfilDe(u);
    }
    @Transactional public Sessao entrar(Login d) {
        String identificador=d.identificador().trim().toLowerCase(Locale.ROOT);
        Usuario u=(identificador.contains("@")?usuarios.findByEmail(identificador):usuarios.findByUsername(identificador)).orElseThrow(this::credenciais);
        if(!senhas.confere(d.senha(),u.getSenha())) throw credenciais();
        gamificacao.sincronizar(u);
        Instant agora=Instant.now(); sessoes.entrySet().removeIf(e->!e.getValue().expira().isAfter(agora));
        byte[] bytes=new byte[32]; random.nextBytes(bytes); String token=Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        sessoes.put(token,new Token(u.getId(),agora.plus(Duration.ofHours(12)))); return new Sessao(token,perfilDe(u));
    }
    public Integer usuario(String header) {
        String chave=chave(header); Token token=sessoes.get(chave);
        if(token==null||!token.expira().isAfter(Instant.now())) { sessoes.remove(chave); throw new ApiException(HttpStatus.UNAUTHORIZED,"Sessão inválida ou expirada. Faça login novamente."); }
        return token.usuario();
    }
    @Transactional(readOnly=true) public Perfil perfil(String header) { return perfilDe(usuarios.findById(usuario(header)).orElseThrow(this::credenciais)); }
    @Transactional public Perfil selecionar(String header,Integer id) {
        Usuario u=usuarios.bloquear(usuario(header)).orElseThrow(this::credenciais);
        if(personagens.listar(u.getId()).stream().noneMatch(p->p.id().equals(id)&&p.desbloqueado()))
            throw new ApiException(HttpStatus.NOT_FOUND,"Personagem não desbloqueado.");
        personagens.selecionar(u.getId(),id); return perfilDe(u);
    }
    private Perfil perfilDe(Usuario u) { return Perfil.de(u,personagens.listar(u.getId())); }
    public void sair(String header) { sessoes.remove(chave(header)); }
    private String chave(String header) {
        if(header==null||!header.startsWith("Bearer ")||header.length()<=7) throw new ApiException(HttpStatus.UNAUTHORIZED,"Faça login para continuar.");
        return header.substring(7);
    }
    private ApiException credenciais() { return new ApiException(HttpStatus.UNAUTHORIZED,"Credenciais inválidas."); }
}
