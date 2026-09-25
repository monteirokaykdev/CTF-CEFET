require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error("Erro ao conectar no banco:", err);
    return;
  }

  console.log("Conectado ao banco");
});

app.get("/api/oficinas", (req, res) => {
  const sql = `
    SELECT id, nome, descricao, vagas, data_oficina, nome_professor
    FROM oficinas
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Erro ao buscar oficinas:", err);
      return res.status(500).send("Erro no banco");
    }

    res.json(results);
  });
});

app.get("/oficina", (req, res) => {
  const id = req.query.id;

  const sql = `
    SELECT id, nome, descricao, vagas, data_oficina, nome_professor
    FROM oficinas
    WHERE id = '${id}'
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Erro ao buscar oficina:", err);
      return res.status(500).send("Erro no banco");
    }

    const oficina = results[0];

    if (!oficina) {
      return res.send("Oficina não encontrada");
    }

    res.send(`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${oficina.nome} — SEPEX 2026</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="/index.css">
      </head>
      <body>
        <header class="site-header">
          <div class="header-inner">
            <a class="brand" href="/index.html">
              <span class="brand-mark">SX</span>
              <span class="brand-text">
                <h1>SEPEX 2026</h1>
                <p>Semana de Ensino, Pesquisa e Extensão · CEFET-RJ</p>
              </span>
            </a>
            <button class="nav-toggle" aria-label="Abrir menu" aria-expanded="false"><span></span></button>
            <nav class="site-nav">
              <a href="/index.html">Início</a>
              <a href="/oficinas.html">Oficinas</a>
              <a href="/palestras.html">Palestras</a>
              <a href="/contato.html">Contato</a>
            </nav>
          </div>
        </header>

        <main class="detail-page animate-in">
          <div class="detail-header">
            <span class="badge teal">Oficina</span>
            <h2>${oficina.nome}</h2>
            <p class="lead">${oficina.descricao}</p>
          </div>

          <section class="detail-meta info">
            <div class="info-row">
              <span class="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
              <div>
                <p class="label">Professor</p>
                <p class="value">${oficina.nome_professor}</p>
              </div>
            </div>
            <div class="info-row">
              <span class="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
              </span>
              <div>
                <p class="label">Vagas</p>
                <p class="value">${oficina.vagas} disponíveis</p>
              </div>
            </div>
            <div class="info-row">
              <span class="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              </span>
              <div>
                <p class="label">Data</p>
                <p class="value">${new Date(oficina.data_oficina).toLocaleString("pt-BR")}</p>
              </div>
            </div>
          </section>

          <a class="btnVoltar" href="/oficinas.html">← Voltar para oficinas</a>
        </main>

        <footer class="site-footer">
          <div class="footer-inner">
            <span><strong>CEFET-RJ</strong> · Portal Acadêmico SEPEX</span>
            <span class="footer-badge">SEPEX 2026</span>
          </div>
        </footer>
        <script src="/site.js"></script>
      </body>
      </html>
    `);
  });
});

app.get("/api/palestras", (req, res) => {

  const sql = `
    SELECT
      id,
      nome,
      descricao,
      vagas,
      data_palestra,
      nome_palestrante
    FROM palestras
  `;

  db.query(sql, (err, results) => {

    if (err) {
      console.error(err);
      return res.status(500).send("Erro no banco");
    }

    res.json(results);

  });

});

app.get("/palestra", (req, res) => {

  const id = req.query.id;

  const sql = `
    SELECT
      id,
      nome,
      descricao,
      vagas,
      data_palestra,
      nome_palestrante
    FROM palestras
    WHERE id='${id}'
  `;

  db.query(sql, (err, results) => {

    if (err)
      return res.status(500).send("Erro no banco");

    const palestra = results[0];

    if (!palestra)
      return res.send("Palestra não encontrada");

    res.send(`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${palestra.nome} — SEPEX 2026</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="/index.css">
      </head>
      <body>
        <header class="site-header">
          <div class="header-inner">
            <a class="brand" href="/index.html">
              <span class="brand-mark">SX</span>
              <span class="brand-text">
                <h1>SEPEX 2026</h1>
                <p>Semana de Ensino, Pesquisa e Extensão · CEFET-RJ</p>
              </span>
            </a>
            <button class="nav-toggle" aria-label="Abrir menu" aria-expanded="false"><span></span></button>
            <nav class="site-nav">
              <a href="/index.html">Início</a>
              <a href="/oficinas.html">Oficinas</a>
              <a href="/palestras.html">Palestras</a>
              <a href="/contato.html">Contato</a>
            </nav>
          </div>
        </header>

        <main class="detail-page animate-in">
          <div class="detail-header">
            <span class="badge">Palestra</span>
            <h2>${palestra.nome}</h2>
            <p class="descricao-detalhe">${palestra.descricao}</p>
          </div>

          <section class="detail-meta info">
            <div class="info-row">
              <span class="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
              <div>
                <p class="label">Palestrante</p>
                <p class="value">${palestra.nome_palestrante}</p>
              </div>
            </div>
            <div class="info-row">
              <span class="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
              </span>
              <div>
                <p class="label">Vagas</p>
                <p class="value">${palestra.vagas} disponíveis</p>
              </div>
            </div>
            <div class="info-row">
              <span class="icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              </span>
              <div>
                <p class="label">Data</p>
                <p class="value">${new Date(palestra.data_palestra).toLocaleString("pt-BR")}</p>
              </div>
            </div>
          </section>

          <a class="btnVoltar" href="/palestras.html">← Voltar para palestras</a>
        </main>

        <footer class="site-footer">
          <div class="footer-inner">
            <span><strong>CEFET-RJ</strong> · Portal Acadêmico SEPEX</span>
            <span class="footer-badge">SEPEX 2026</span>
          </div>
        </footer>
        <script src="/site.js"></script>
      </body>
      </html>
    `);

  });

});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});