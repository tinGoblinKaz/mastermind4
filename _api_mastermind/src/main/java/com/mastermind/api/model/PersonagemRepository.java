package com.mastermind.api.model;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
@Repository
public class PersonagemRepository {
    public record Personagem(Integer id,String nome,String imagem,int nivelDesbloqueio,int xpDesbloqueio,boolean desbloqueado,boolean selecionado) {}
    private final JdbcTemplate jdbc;
    public PersonagemRepository(JdbcTemplate jdbc) { this.jdbc=jdbc; }
    public List<Personagem> listar(Integer usuario) {
        return jdbc.query("""
            SELECT p.id_personagem,p.personagem_nome,p.personagem_imagem,p.nivel_desbloqueio,p.xp_desbloqueio,
                   CASE WHEN up.id_usuario IS NULL THEN FALSE ELSE TRUE END AS desbloqueado,
                   COALESCE(up.personagem_selecionado,FALSE) AS selecionado
            FROM personagem p LEFT JOIN usuario_personagem up ON p.id_personagem=up.id_personagem AND up.id_usuario=?
            ORDER BY p.nivel_desbloqueio,p.id_personagem
            """, (rs,i)->new Personagem(rs.getInt(1),rs.getString(2),rs.getString(3),rs.getInt(4),rs.getInt(5),rs.getBoolean(6),rs.getBoolean(7)),usuario);
    }
    public void desbloquear(Integer usuario,int nivel,int xp) {
        jdbc.update("""
            INSERT INTO usuario_personagem (id_usuario,id_personagem)
            SELECT ?,p.id_personagem FROM personagem p
            WHERE p.nivel_desbloqueio<=? AND p.xp_desbloqueio<=?
              AND NOT EXISTS (SELECT 1 FROM usuario_personagem up WHERE up.id_usuario=? AND up.id_personagem=p.id_personagem)
            """,usuario,nivel,xp,usuario);
        List<Personagem> itens=listar(usuario);
        if(itens.stream().noneMatch(Personagem::selecionado))
            itens.stream().filter(Personagem::desbloqueado).findFirst().ifPresent(p->selecionar(usuario,p.id()));
    }
    public void selecionar(Integer usuario,Integer personagem) {
        jdbc.update("UPDATE usuario_personagem SET personagem_selecionado=FALSE WHERE id_usuario=?",usuario);
        jdbc.update("UPDATE usuario_personagem SET personagem_selecionado=TRUE WHERE id_usuario=? AND id_personagem=?",usuario,personagem);
    }
}
