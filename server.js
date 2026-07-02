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
        <title>${oficina.nome} - SEPEX</title>
        <link rel="stylesheet" href="/index.css">
      </head>
      <body>
        <header>
          <h1>Feira de Ciências SEPEX</h1>
          <p>Portal Acadêmico</p>
        </header>

        <nav>
          <a href="/index.html">Início</a>
          <a href="/palestras.html">Palestras</a>
          <a href="/oficinas.html">Oficinas</a>
          <a href="/contato.html">Contato</a>
        </nav>

        <main>
          <h2>${oficina.nome}</h2>

          <p>${oficina.descricao}</p>

          <section class="info">
            <p><strong>Professor:</strong> ${oficina.nome_professor}</p>
            <p><strong>Vagas:</strong> ${oficina.vagas}</p>
            <p><strong>Data:</strong> ${new Date(oficina.data_oficina).toLocaleString("pt-BR")}</p>
          </section>

          <br>

          <a class="btnVoltar" href="/oficinas.html">← Voltar para oficinas</a>
        </main>

        <footer>
          CEFET-RJ - Portal Acadêmico SEPEX
        </footer>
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
<title>${palestra.nome}</title>

<link rel="stylesheet" href="/index.css">

</head>

<body>

<header>
<h1>Feira de Ciências SEPEX</h1>
<p>Portal Acadêmico</p>
</header>

<nav>
<a href="/index.html">Início</a>
<a href="/palestras.html">Palestras</a>
<a href="/oficinas.html">Oficinas</a>
<a href="/contato.html">Contato</a>
</nav>

<main>

<h2>${palestra.nome}</h2>

<p class="descricao-detalhe">
${palestra.descricao}
</p>

<section class="info">

<p><strong>Palestrante:</strong> ${palestra.nome_palestrante}</p>

<p><strong>Vagas:</strong> ${palestra.vagas}</p>

<p><strong>Data:</strong>
${new Date(palestra.data_palestra).toLocaleString("pt-BR")}
</p>

</section>

<a class="btnVoltar" href="/palestras.html">
← Voltar para palestras
</a>

</main>

<footer>
CEFET-RJ - Portal Acadêmico SEPEX
</footer>

</body>
</html>
`);

  });

});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});