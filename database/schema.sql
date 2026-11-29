CREATE DATABASE IF NOT EXISTS undefinedsnotafunction
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE undefinedsnotafunction;

DROP TABLE IF EXISTS chat_messaggi;
DROP TABLE IF EXISTS iscrizioni;
DROP TABLE IF EXISTS messaggi;
DROP TABLE IF EXISTS utenti;
DROP TABLE IF EXISTS corsi;

CREATE TABLE corsi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(50) NOT NULL UNIQUE,
    titolo VARCHAR(150) NOT NULL,
    descrizione TEXT NOT NULL,
    immagine VARCHAR(255) NOT NULL,
    cartella_md VARCHAR(100) NOT NULL,
    ordine INT NOT NULL DEFAULT 0
);

CREATE TABLE utenti (
    id  INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    username VARCHAR(30) NOT NULL UNIQUE,
    avatar VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash CHAR(60) NOT NULL,
    ruolo ENUM('utente', 'partner') NOT NULL DEFAULT 'utente',
    corso_slug VARCHAR(50) NULL,
    data_creazione TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(corso_slug) REFERENCES corsi(slug)
    ON UPDATE CASCADE
    ON DELETE SET NULL
);

CREATE TABLE messaggi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utente_id INT NOT NULL,
    testo TEXT NOT NULL,
    allegato VARCHAR(255) NULL,
    data_creazione TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (utente_id) REFERENCES utenti(id)
    ON DELETE CASCADE
);

CREATE TABLE iscrizioni (
    utente_id INT NOT NULL,
    corso_slug VARCHAR(50) NOT NULL,
    data_iscrizione TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (utente_id, corso_slug),
    FOREIGN KEY (utente_id) REFERENCES utenti(id)
    ON DELETE CASCADE,
    FOREIGN KEY (corso_slug) REFERENCES corsi(slug)
    ON UPDATE CASCADE
    ON DELETE CASCADE
);

CREATE TABLE chat_messaggi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utente_id INT NOT NULL,
    testo VARCHAR(500) NOT NULL,
    data_creazione TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (utente_id) REFERENCES utenti(id)
    ON DELETE CASCADE
);

INSERT INTO corsi (slug,titolo,descrizione, immagine, cartella_md, ordine) VALUES
(
    'javascript',
    'JavaScript',
    'Il linguaggio del web: variabili, funzioni, array, oggetti e DOM per rendere le pagine interattive.',
    '/assets/javascript.webp',
    'javascript',
    1
),
(
    'css',
    'CSS',
    'Dare forma alle pagine: selettori, box model, Flexbox, Grid e design responsive',
    '/assets/css.webp',
    'css',
    2
),
(
    'database-relazionali',
    'Database Relazionali',
    'Progettare e interrogarei dati: tabelle,chiavi, relazioni e query SQL',
    '/assets/database.webp',
    'database-relazionali',
    3
);
