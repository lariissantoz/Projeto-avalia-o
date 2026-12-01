"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CursoCard from "../../components/CursoCard";

export default function CursosPage() {
  const [cursos, setCursos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/cursos")
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao buscar cursos");
        return res.json();
      })
      .then((data) => {
        setCursos(data);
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
      <h1>Cursos</h1>

      {carregando && <p>Carregando cursos...</p>}
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
          marginTop: "20px",
        }}
      >
        {cursos.map((curso) => (
          <CursoCard key={curso.id} curso={curso} />
        ))}
      </div>
    </main>
  );
}
