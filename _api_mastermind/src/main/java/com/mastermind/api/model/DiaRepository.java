package com.mastermind.api.model;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.Optional;
public interface DiaRepository extends JpaRepository<Dia,Integer> {
    Optional<Dia> findByUsuario_IdAndData(Integer usuario, LocalDate data);
}
