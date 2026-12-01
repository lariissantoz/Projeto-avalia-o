"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AlunoCard from "../../components/AlunoCard";

export default function AlunosPage() {
  const [alunos, setAlunos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/alunos")
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao buscar alunos");
        return res.json();
      })
      .then((data) => {
        setAlunos(data);
        setCarregando(false);
      })
      .catch((err) => {
        setErro(err.message);
        setCarregando(false);
      });
  }, []);

  return (
    <main style={{ maxWidth: "900px", margin: "40px auto", padding: "0 16px" }}>
      <Link href="/">← Voltar para Home</Link>
      <h1>Alunos</h1>

      {carregando && <p>Carregando alunos...</p>}
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
          marginTop: "20px",
        }}
      >
        {alunos.map((aluno) => (
          <AlunoCard key={aluno.id} aluno={aluno} />
        ))}
      </div>
    </main>
  );
}
