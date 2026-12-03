package com.mastermind.api.model;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.*;
public interface TarefaRepository extends JpaRepository<Tarefa,Integer> {
    Optional<Tarefa> findByIdAndUsuario_Id(Integer id, Integer usuario);
    List<Tarefa> findByUsuario_IdAndDia_DataOrderByHorarioAscIdAsc(Integer usuario, LocalDate data);
    List<Tarefa> findByUsuario_IdAndDia_DataBetweenOrderByDia_DataAscIdAsc(Integer usuario, LocalDate inicio, LocalDate fim);
    long countByUsuario_IdAndDia_Id(Integer usuario, Integer dia);
    long countByUsuario_IdAndDia_IdAndProgresso(Integer usuario, Integer dia, int progresso);
}
