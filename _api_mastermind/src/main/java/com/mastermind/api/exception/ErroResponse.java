package com.mastermind.api.exception;
import java.util.Map;
public record ErroResponse(String mensagem, Map<String,String> erros) {
    public ErroResponse(String mensagem) { this(mensagem, Map.of()); }
}
