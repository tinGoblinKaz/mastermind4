package com.mastermind.api.model;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import jakarta.persistence.LockModeType;
import java.util.Optional;
public interface UsuarioRepository extends JpaRepository<Usuario,Integer> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Usuario> findByEmail(String email);
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Usuario> findByUsername(String username);
    boolean existsByEmail(String email);
    boolean existsByUsername(String username);
    @Lock(LockModeType.PESSIMISTIC_WRITE) @Query("select u from Usuario u where u.id = :id")
    Optional<Usuario> bloquear(@Param("id") Integer id);
}
