package com.mastermind.api;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.junit.jupiter.api.Assertions.*;
import com.jayway.jsonpath.JsonPath;
import com.mastermind.api.model.UsuarioRepository;
import com.mastermind.api.model.DiaRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import java.time.LocalDate;
import java.util.UUID;
@SpringBootTest(properties="spring.datasource.url=jdbc:h2:mem:mastermind-test;MODE=MySQL;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
class MastermindControllerTests {
    @Autowired MockMvc mvc;
    @Autowired UsuarioRepository usuarios;
    @Autowired DiaRepository dias;
    private record Conta(String username, String email, String bearer, Integer id) {}
    private Conta conta() throws Exception {
        String username="u"+UUID.randomUUID().toString().replace("-", ""), email=username+"@example.test";
        String body=""" 
            {"nome":"Teste","email":"%s","username":"%s","senha":"senha12345"}
            """.formatted(email,username);
        String response=mvc.perform(post("/api/auth/cadastro").contentType(MediaType.APPLICATION_JSON).content(body))
            .andExpect(status().isCreated()).andExpect(jsonPath("$.senha").doesNotExist()).andReturn().getResponse().getContentAsString();
        Integer id=JsonPath.read(response,"$.id");
        mvc.perform(post("/api/auth/cadastro").contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isConflict());
        assertNotEquals("senha12345",usuarios.findById(id).orElseThrow().getSenha());
        String login=mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content("{\"identificador\":\""+username+"\",\"senha\":\"senha12345\"}"))
            .andExpect(status().isOk()).andExpect(jsonPath("$.usuario.senha").doesNotExist()).andReturn().getResponse().getContentAsString();
        return new Conta(username,email,"Bearer "+JsonPath.read(login,"$.token"),id);
    }
    private String tarefa(String nome,String data) {return """
        {"nome":"%s","descricao":"Revisar","data":"%s","horario":"14:00:00","dificuldade":"DIFICIL"}
        """.formatted(nome,data);}
    @Test void fluxoCompletoEIsolamento() throws Exception {
        Conta a=conta(),b=conta(); String auth=a.bearer();
        mvc.perform(get("/api/tarefas").param("data","2026-12-03")).andExpect(status().isUnauthorized());
        String t=mvc.perform(post("/api/tarefas").header("Authorization",auth).contentType(MediaType.APPLICATION_JSON).content(tarefa("Estudar","2026-12-03")))
            .andExpect(status().isCreated()).andExpect(jsonPath("$.progresso").value(0)).andReturn().getResponse().getContentAsString();
        Integer id=JsonPath.read(t,"$.id");
        mvc.perform(get("/api/tarefas").header("Authorization",auth).param("data","2026-12-03")).andExpect(status().isOk()).andExpect(jsonPath("$[0].id").value(id));
        mvc.perform(get("/api/tarefas").header("Authorization",b.bearer()).param("data","2026-12-03")).andExpect(status().isOk()).andExpect(jsonPath("$").isEmpty());
        mvc.perform(get("/api/tarefas/{id}",id).header("Authorization",b.bearer())).andExpect(status().isNotFound());
        mvc.perform(put("/api/tarefas/{id}/concluir",id).header("Authorization",b.bearer())).andExpect(status().isNotFound());
        mvc.perform(delete("/api/tarefas/{id}",id).header("Authorization",b.bearer())).andExpect(status().isNotFound());
        mvc.perform(put("/api/tarefas/{id}",id).header("Authorization",b.bearer()).contentType(MediaType.APPLICATION_JSON).content(tarefa("Invasão","2026-12-04"))).andExpect(status().isNotFound());
        mvc.perform(put("/api/tarefas/{id}",id).header("Authorization",auth).contentType(MediaType.APPLICATION_JSON).content(tarefa("Estudar Java","2026-12-04")))
            .andExpect(status().isOk()).andExpect(jsonPath("$.nome").value("Estudar Java")).andExpect(jsonPath("$.data").value("2026-12-04"));
        mvc.perform(get("/api/tarefas/{id}",id).header("Authorization",auth)).andExpect(status().isOk()).andExpect(jsonPath("$.id").value(id));
        for(int i=0;i<2;i++) mvc.perform(put("/api/tarefas/{id}/concluir",id).header("Authorization",auth)).andExpect(status().isOk()).andExpect(jsonPath("$.progresso").value(100)).andExpect(jsonPath("$.xp").value(40));
        assertEquals(100,dias.findByUsuario_IdAndData(a.id(),LocalDate.parse("2026-12-04")).orElseThrow().getProgresso());
        mvc.perform(get("/api/tarefas/calendario").header("Authorization",auth).param("inicio","2026-12-03").param("fim","2026-12-04"))
            .andExpect(status().isOk()).andExpect(jsonPath("$[0].total").value(0)).andExpect(jsonPath("$[1].total").value(1)).andExpect(jsonPath("$[1].concluidas").value(1));
        mvc.perform(delete("/api/tarefas/{id}",id).header("Authorization",auth)).andExpect(status().isNoContent());
        mvc.perform(get("/api/tarefas/{id}",id).header("Authorization",auth)).andExpect(status().isNotFound());
        assertEquals(0,dias.findByUsuario_IdAndData(a.id(),LocalDate.parse("2026-12-04")).orElseThrow().getProgresso());
        mvc.perform(post("/api/auth/logout").header("Authorization",auth)).andExpect(status().isNoContent());
        mvc.perform(get("/api/auth/me").header("Authorization",auth)).andExpect(status().isUnauthorized());
        mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content("{\"identificador\":\""+a.email()+"\",\"senha\":\"senha12345\"}"))
            .andExpect(status().isOk());
    }
    @Test void xpNiveisPersonagens() throws Exception {
        Conta a=conta(), b=conta(); String auth=a.bearer();
        String perfil=mvc.perform(get("/api/auth/me").header("Authorization",auth))
            .andExpect(status().isOk()).andExpect(jsonPath("$.xp").value(0)).andExpect(jsonPath("$.nivel").value(1))
            .andExpect(jsonPath("$.personagens[0].desbloqueado").value(true)).andExpect(jsonPath("$.personagens[0].selecionado").value(true))
            .andExpect(jsonPath("$.personagens[1].desbloqueado").value(false)).andReturn().getResponse().getContentAsString();
        Integer segundo=JsonPath.read(perfil,"$.personagens[1].id");
        mvc.perform(put("/api/auth/personagens/{id}/selecionar",segundo).header("Authorization",auth)).andExpect(status().isNotFound());
        String[] dificuldades={"FACIL","NORMAL","MEDIO","DIFICIL","MUITO_DIFICIL"}; int total=0;
        Integer ultimo=null;
        for(int i=0;i<dificuldades.length;i++) {
            int xp=(i+1)*10;
            String body=tarefa("Tarefa "+i,"2026-12-03").replace("DIFICIL",dificuldades[i]);
            String t=mvc.perform(post("/api/tarefas").header("Authorization",auth).contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated()).andExpect(jsonPath("$.xp").value(xp)).andReturn().getResponse().getContentAsString();
            ultimo=JsonPath.read(t,"$.id");
            assertEquals(total,usuarios.findById(a.id()).orElseThrow().getXp()); total+=xp;
            for(int repeticao=0;repeticao<2;repeticao++) mvc.perform(put("/api/tarefas/{id}/concluir",ultimo).header("Authorization",auth))
                .andExpect(status().isOk()).andExpect(jsonPath("$.xp").value(xp)).andExpect(jsonPath("$.perfil.xp").value(total))
                .andExpect(jsonPath("$.perfil.nivel").value(1+total/100));
        }
        mvc.perform(get("/api/auth/me").header("Authorization",auth)).andExpect(jsonPath("$.xp").value(150))
            .andExpect(jsonPath("$.nivel").value(2)).andExpect(jsonPath("$.personagens[0].selecionado").value(true))
            .andExpect(jsonPath("$.personagens[1].desbloqueado").value(true)).andExpect(jsonPath("$.personagens[2].desbloqueado").value(false));
        mvc.perform(put("/api/auth/personagens/{id}/selecionar",segundo).header("Authorization",auth)).andExpect(status().isOk())
            .andExpect(jsonPath("$.personagens[0].selecionado").value(false)).andExpect(jsonPath("$.personagens[1].selecionado").value(true));
        mvc.perform(put("/api/auth/personagens/{id}/selecionar",segundo).header("Authorization",b.bearer())).andExpect(status().isNotFound());
        mvc.perform(put("/api/tarefas/{id}",ultimo).header("Authorization",auth).contentType(MediaType.APPLICATION_JSON).content(tarefa("Editada","2026-12-04").replace("DIFICIL","FACIL")))
            .andExpect(status().isOk()).andExpect(jsonPath("$.xp").value(50));
        mvc.perform(put("/api/tarefas/{id}/concluir",ultimo).header("Authorization",auth)).andExpect(jsonPath("$.perfil.xp").value(150));
        mvc.perform(delete("/api/tarefas/{id}",ultimo).header("Authorization",auth)).andExpect(status().isNoContent());
        assertEquals(150,usuarios.findById(a.id()).orElseThrow().getXp()); assertEquals(0,usuarios.findById(b.id()).orElseThrow().getXp());
    }
    @Test void validacoes() throws Exception {
        Conta a=conta();
        mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content("{\"identificador\":\""+a.username()+"\",\"senha\":\"errada\"}"))
            .andExpect(status().isUnauthorized());
        mvc.perform(post("/api/tarefas").header("Authorization",a.bearer()).contentType(MediaType.APPLICATION_JSON).content("{}"))
            .andExpect(status().isBadRequest());
        mvc.perform(get("/api/tarefas/calendario").header("Authorization",a.bearer()).param("inicio","2026-12-05").param("fim","2026-12-03"))
            .andExpect(status().isBadRequest());
        mvc.perform(options("/api/tarefas").header("Origin","http://localhost:8081").header("Access-Control-Request-Method","GET").header("Access-Control-Request-Headers","authorization"))
            .andExpect(status().isOk());
    }
}
