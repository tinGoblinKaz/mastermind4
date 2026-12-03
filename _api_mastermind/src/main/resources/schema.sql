-- Modelo fornecido, adaptado ao H2 (MODE=MySQL). Dificuldade acrescentada para o formulário.
CREATE TABLE IF NOT EXISTS usuario (
 id_usuario INT AUTO_INCREMENT PRIMARY KEY, usuario_nome VARCHAR(100) NOT NULL,
 usuario_email VARCHAR(150) NOT NULL UNIQUE, usuario_username VARCHAR(50) NOT NULL UNIQUE,
 usuario_senha VARCHAR(255) NOT NULL, usuario_xp INT NOT NULL DEFAULT 0 CHECK(usuario_xp >= 0),
 usuario_nivel INT NOT NULL DEFAULT 1 CHECK(usuario_nivel >= 1)
);
CREATE TABLE IF NOT EXISTS administrador (
 id_administrador INT AUTO_INCREMENT PRIMARY KEY, administrador_nome VARCHAR(100) NOT NULL,
 administrador_email VARCHAR(150) NOT NULL UNIQUE, administrador_username VARCHAR(50) NOT NULL UNIQUE,
 administrador_senha VARCHAR(255) NOT NULL
);
CREATE TABLE IF NOT EXISTS categoria (id_categoria INT AUTO_INCREMENT PRIMARY KEY, categoria_nome VARCHAR(100) NOT NULL);
CREATE TABLE IF NOT EXISTS materia (id_materia INT AUTO_INCREMENT PRIMARY KEY, materia_nome VARCHAR(100) NOT NULL);
CREATE TABLE IF NOT EXISTS dia (
 id_dia INT AUTO_INCREMENT PRIMARY KEY, data_dia DATE NOT NULL, dia_eventos TEXT,
 dia_progresso TINYINT NOT NULL DEFAULT 0 CHECK(dia_progresso BETWEEN 0 AND 100), id_usuario INT NOT NULL,
 CONSTRAINT fk_dia_usuario FOREIGN KEY(id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT uq_usuario_data UNIQUE(id_usuario, data_dia)
);
CREATE TABLE IF NOT EXISTS meta (
 id_meta INT AUTO_INCREMENT PRIMARY KEY, meta_progresso TINYINT NOT NULL DEFAULT 0 CHECK(meta_progresso BETWEEN 0 AND 100),
 meta_xp INT NOT NULL DEFAULT 0 CHECK(meta_xp >= 0), meta_nivel INT NOT NULL DEFAULT 1 CHECK(meta_nivel >= 1),
 id_materia INT NOT NULL UNIQUE, CONSTRAINT fk_meta_materia FOREIGN KEY(id_materia) REFERENCES materia(id_materia) ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE TABLE IF NOT EXISTS personagem (
 id_personagem INT AUTO_INCREMENT PRIMARY KEY, personagem_nome VARCHAR(100) NOT NULL, personagem_imagem VARCHAR(255),
 nivel_desbloqueio INT NOT NULL DEFAULT 1 CHECK(nivel_desbloqueio >= 1), xp_desbloqueio INT NOT NULL DEFAULT 0 CHECK(xp_desbloqueio >= 0),
 id_administrador INT, CONSTRAINT fk_personagem_administrador FOREIGN KEY(id_administrador) REFERENCES administrador(id_administrador) ON DELETE SET NULL ON UPDATE CASCADE
);
CREATE TABLE IF NOT EXISTS tarefa (
 id_tarefa INT AUTO_INCREMENT PRIMARY KEY, tarefa_nome VARCHAR(150) NOT NULL, tarefa_horario TIME,
 tarefa_duracao INT CHECK(tarefa_duracao IS NULL OR tarefa_duracao > 0), tarefa_xp INT NOT NULL DEFAULT 0 CHECK(tarefa_xp >= 0),
 tarefa_frequencia VARCHAR(100), tarefa_progresso TINYINT NOT NULL DEFAULT 0 CHECK(tarefa_progresso BETWEEN 0 AND 100),
 tarefa_descricao TEXT, tarefa_prioridade VARCHAR(20), tarefa_dificuldade VARCHAR(20),
 id_usuario INT NOT NULL, id_materia INT, id_categoria INT, id_dia INT,
 CONSTRAINT fk_tarefa_usuario FOREIGN KEY(id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_tarefa_materia FOREIGN KEY(id_materia) REFERENCES materia(id_materia) ON DELETE SET NULL ON UPDATE CASCADE,
 CONSTRAINT fk_tarefa_categoria FOREIGN KEY(id_categoria) REFERENCES categoria(id_categoria) ON DELETE SET NULL ON UPDATE CASCADE,
 CONSTRAINT fk_tarefa_dia FOREIGN KEY(id_dia) REFERENCES dia(id_dia) ON DELETE SET NULL ON UPDATE CASCADE,
 CONSTRAINT chk_tarefa_dificuldade CHECK(tarefa_dificuldade IN ('FACIL','NORMAL','MEDIO','DIFICIL','MUITO_DIFICIL'))
);
CREATE TABLE IF NOT EXISTS usuario_personagem (
 id_usuario INT NOT NULL, id_personagem INT NOT NULL, data_desbloqueio DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 personagem_selecionado BOOLEAN NOT NULL DEFAULT FALSE, PRIMARY KEY(id_usuario,id_personagem),
 CONSTRAINT fk_up_usuario FOREIGN KEY(id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE,
 CONSTRAINT fk_up_personagem FOREIGN KEY(id_personagem) REFERENCES personagem(id_personagem) ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_tarefa_usuario ON tarefa(id_usuario);
CREATE INDEX IF NOT EXISTS idx_tarefa_materia ON tarefa(id_materia);
CREATE INDEX IF NOT EXISTS idx_tarefa_categoria ON tarefa(id_categoria);
CREATE INDEX IF NOT EXISTS idx_tarefa_dia ON tarefa(id_dia);
CREATE INDEX IF NOT EXISTS idx_dia_usuario ON dia(id_usuario);
CREATE INDEX IF NOT EXISTS idx_dia_data ON dia(data_dia);
CREATE INDEX IF NOT EXISTS idx_meta_materia ON meta(id_materia);
CREATE INDEX IF NOT EXISTS idx_personagem_administrador ON personagem(id_administrador);
