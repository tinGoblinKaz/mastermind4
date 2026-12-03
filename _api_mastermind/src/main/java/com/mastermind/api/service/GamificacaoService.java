package com.mastermind.api.service;
import com.mastermind.api.model.*;
import org.springframework.stereotype.Service;
@Service
public class GamificacaoService {
    public static final int XP_POR_NIVEL=100;
    private final PersonagemRepository personagens;
    public GamificacaoService(PersonagemRepository personagens) { this.personagens=personagens; }
    // Chamado dentro da transação, com o usuário bloqueado para escrita (ou recém-criado).
    public void sincronizar(Usuario u) {
        u.setNivel(1+u.getXp()/XP_POR_NIVEL);
        personagens.desbloquear(u.getId(),u.getNivel(),u.getXp());
    }
    public AuthDtos.Perfil perfil(Usuario u) { return AuthDtos.Perfil.de(u,personagens.listar(u.getId())); }
    public void recompensar(Usuario u,Tarefa t) {
        u.setXp(Math.addExact(u.getXp(),t.getXp()));
        sincronizar(u);
    }
}
