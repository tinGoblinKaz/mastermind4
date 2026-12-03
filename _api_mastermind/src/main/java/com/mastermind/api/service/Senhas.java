package com.mastermind.api.service;
import java.security.*;
import java.util.Base64;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;
import org.springframework.stereotype.Component;
@Component
public class Senhas {
    private static final int ITERACOES = 600_000;
    private final SecureRandom random = new SecureRandom();
    public String hash(String senha) {
        byte[] salt = new byte[16]; random.nextBytes(salt);
        return "pbkdf2$"+ITERACOES+"$"+Base64.getEncoder().encodeToString(salt)+"$"+Base64.getEncoder().encodeToString(derivar(senha,salt,ITERACOES));
    }
    public boolean confere(String senha,String armazenada) {
        String[] p = armazenada.split("\\$");
        if (p.length!=4 || !p[0].equals("pbkdf2")) return false;
        return MessageDigest.isEqual(Base64.getDecoder().decode(p[3]), derivar(senha,Base64.getDecoder().decode(p[2]),Integer.parseInt(p[1])));
    }
    private byte[] derivar(String senha,byte[] salt,int iteracoes) {
        PBEKeySpec spec = new PBEKeySpec(senha.toCharArray(),salt,iteracoes,256);
        try { return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).getEncoded(); }
        catch (GeneralSecurityException e) { throw new IllegalStateException("Falha ao proteger senha.",e); }
        finally { spec.clearPassword(); }
    }
}
