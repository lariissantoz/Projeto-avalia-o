import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Arrays de dados em memória
let alunos = [
  { id: 1, nome: "Ana", curso: "Sistemas de Informação" },
  { id: 2, nome: "Carlos", curso: "ADS" },
];

let cursos = [
  { id: 1, nome: "Sistemas de Informação", duracao: "4 anos" },
  { id: 2, nome: "ADS", duracao: "2,5 anos" },
];

let professores = [
  { id: 1, nome: "Marcos", area: "Desenvolvimento Web" },
  { id: 2, nome: "Juliana", area: "Banco de Dados" },
];

let proximoIdAluno = 3;
let proximoIdCurso = 3;
let proximoIdProfessor = 3;

app.get("/", (req, res) => {
  res.json({ mensagem: "API Sistema Acadêmico rodando na porta 3001" });
});

// ==================== ALUNOS (CRUD completo) ====================

// GET /alunos - Listar
app.get("/alunos", (req, res) => {
  res.json(alunos);
});

// GET /alunos/:id - Buscar por ID
app.get("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((item) => item.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  res.json(aluno);
});

// POST /alunos - Cadastrar
app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;

  if (!nome || !curso) {
    return res.status(400).json({ erro: "Informe 'nome' e 'curso'" });
  }

  const novoAluno = {
    id: proximoIdAluno++,
    nome,
    curso,
  };

  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

// PUT /alunos/:id - Atualizar
app.put("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((item) => item.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const { nome, curso } = req.body;
  if (nome !== undefined) aluno.nome = nome;
  if (curso !== undefined) aluno.curso = curso;

  res.json(aluno);
});

// DELETE /alunos/:id - Excluir
app.delete("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = alunos.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const removido = alunos.splice(indice, 1)[0];
  res.json({ mensagem: "Aluno removido com sucesso", aluno: removido });
});

// ==================== CURSOS (GET, GET/:id, POST) ====================

app.get("/cursos", (req, res) => {
  res.json(cursos);
});

app.get("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find((item) => item.id === id);

  if (!curso) {
    return res.status(404).json({ erro: "Curso não encontrado" });
  }

  res.json(curso);
});

app.post("/cursos", (req, res) => {
  const { nome, duracao } = req.body;

  if (!nome || !duracao) {
    return res.status(400).json({ erro: "Informe 'nome' e 'duracao'" });
  }

  const novoCurso = {
    id: proximoIdCurso++,
    nome,
    duracao,
  };

  cursos.push(novoCurso);
  res.status(201).json(novoCurso);
});

// ==================== PROFESSORES (GET, GET/:id, POST) ====================

app.get("/professores", (req, res) => {
  res.json(professores);
});

app.get("/professores/:id", (req, res) => {
  const id = Number(req.params.id);
  const professor = professores.find((item) => item.id === id);

  if (!professor) {
    return res.status(404).json({ erro: "Professor não encontrado" });
  }

  res.json(professor);
});

app.post("/professores", (req, res) => {
  const { nome, area } = req.body;

  if (!nome || !area) {
    return res.status(400).json({ erro: "Informe 'nome' e 'area'" });
  }

  const novoProfessor = {
    id: proximoIdProfessor++,
    nome,
    area,
  };

  professores.push(novoProfessor);
  res.status(201).json(novoProfessor);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
