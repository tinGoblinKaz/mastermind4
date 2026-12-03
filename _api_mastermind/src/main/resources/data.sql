-- Catálogo inicial; não duplica personagens em reinicializações.
INSERT INTO personagem (personagem_nome,personagem_imagem,nivel_desbloqueio,xp_desbloqueio) SELECT 'Slime','slime',1,0 WHERE NOT EXISTS (SELECT 1 FROM personagem WHERE personagem_imagem='slime');
INSERT INTO personagem (personagem_nome,personagem_imagem,nivel_desbloqueio,xp_desbloqueio) SELECT 'Arqueira','arqueira',2,100 WHERE NOT EXISTS (SELECT 1 FROM personagem WHERE personagem_imagem='arqueira');
INSERT INTO personagem (personagem_nome,personagem_imagem,nivel_desbloqueio,xp_desbloqueio) SELECT 'Cavaleiro','cavaleiro',3,200 WHERE NOT EXISTS (SELECT 1 FROM personagem WHERE personagem_imagem='cavaleiro');
INSERT INTO personagem (personagem_nome,personagem_imagem,nivel_desbloqueio,xp_desbloqueio) SELECT 'Guerreira','guerreira',4,300 WHERE NOT EXISTS (SELECT 1 FROM personagem WHERE personagem_imagem='guerreira');
INSERT INTO personagem (personagem_nome,personagem_imagem,nivel_desbloqueio,xp_desbloqueio) SELECT 'Vampira','vampira',5,400 WHERE NOT EXISTS (SELECT 1 FROM personagem WHERE personagem_imagem='vampira');
INSERT INTO personagem (personagem_nome,personagem_imagem,nivel_desbloqueio,xp_desbloqueio) SELECT 'Espadachim','espadachim',6,500 WHERE NOT EXISTS (SELECT 1 FROM personagem WHERE personagem_imagem='espadachim');
INSERT INTO personagem (personagem_nome,personagem_imagem,nivel_desbloqueio,xp_desbloqueio) SELECT 'Necromante','necromante',7,600 WHERE NOT EXISTS (SELECT 1 FROM personagem WHERE personagem_imagem='necromante');
-- Atualiza apenas recompensas de tarefas pendentes da versão anterior.
UPDATE tarefa SET tarefa_xp=CASE tarefa_dificuldade WHEN 'FACIL' THEN 10 WHEN 'NORMAL' THEN 20 WHEN 'MEDIO' THEN 30 WHEN 'DIFICIL' THEN 40 WHEN 'MUITO_DIFICIL' THEN 50 ELSE tarefa_xp END WHERE tarefa_progresso<>100;
