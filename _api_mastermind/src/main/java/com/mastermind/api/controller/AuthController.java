package com.mastermind.api.controller;
import com.mastermind.api.model.AuthDtos.*;
import com.mastermind.api.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/auth")
public class AuthController {
    private final AuthService auth;
    public AuthController(AuthService auth) { this.auth=auth; }
    @PostMapping("/cadastro") @ResponseStatus(HttpStatus.CREATED) public Perfil cadastrar(@Valid @RequestBody Cadastro d) { return auth.cadastrar(d); }
    @PostMapping("/login") public Sessao entrar(@Valid @RequestBody Login d) { return auth.entrar(d); }
    @GetMapping("/me") public Perfil perfil(@RequestHeader(value="Authorization",required=false) String token) { return auth.perfil(token); }
    @PutMapping("/personagens/{id}/selecionar") public Perfil selecionar(@RequestHeader(value="Authorization",required=false) String token,@PathVariable Integer id) { return auth.selecionar(token,id); }
    @PostMapping("/logout") @ResponseStatus(HttpStatus.NO_CONTENT) public void sair(@RequestHeader(value="Authorization",required=false) String token) { auth.sair(token); }
}
