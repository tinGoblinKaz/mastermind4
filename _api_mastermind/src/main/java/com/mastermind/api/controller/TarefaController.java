package com.mastermind.api.controller;
import com.mastermind.api.model.TarefaDtos.*;
import com.mastermind.api.service.*;
import java.time.LocalDate;
import java.util.List;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/tarefas")
public class TarefaController {
    private final AuthService auth; private final TarefaService service;
    public TarefaController(AuthService auth,TarefaService service) {this.auth=auth;this.service=service;}
    @GetMapping public List<Resposta> listar(@RequestHeader(value="Authorization",required=false) String token,@RequestParam @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate data) {return service.listar(auth.usuario(token),data);}
    @GetMapping("/{id}") public Resposta detalhe(@RequestHeader(value="Authorization",required=false) String token,@PathVariable Integer id) {return service.detalhe(auth.usuario(token),id);}
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Resposta criar(@RequestHeader(value="Authorization",required=false) String token,@Valid @RequestBody Dados dados) {return service.criar(auth.usuario(token),dados);}
    @PutMapping("/{id}") public Resposta alterar(@RequestHeader(value="Authorization",required=false) String token,@PathVariable Integer id,@Valid @RequestBody Dados dados) {return service.alterar(auth.usuario(token),id,dados);}
    @PutMapping("/{id}/concluir") public Resposta concluir(@RequestHeader(value="Authorization",required=false) String token,@PathVariable Integer id) {return service.concluir(auth.usuario(token),id);}
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void excluir(@RequestHeader(value="Authorization",required=false) String token,@PathVariable Integer id) {service.excluir(auth.usuario(token),id);}
    @GetMapping("/calendario") public List<ResumoDia> calendario(@RequestHeader(value="Authorization",required=false) String token,@RequestParam @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate inicio,@RequestParam @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate fim) {return service.calendario(auth.usuario(token),inicio,fim);}
}
