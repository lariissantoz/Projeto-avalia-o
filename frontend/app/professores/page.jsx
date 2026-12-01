"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProfessorCard from "../../components/ProfessorCard";

export default function ProfessoresPage() {
  const [professores, setProfessores] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/professores")
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao buscar professores");
        return res.json();
      })
      .then((data) => {
        setProfessores(data);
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
      <h1>Professores</h1>

      {carregando && <p>Carregando professores...</p>}
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
          marginTop: "20px",
        }}
      >
        {professores.map((professor) => (
          <ProfessorCard key={professor.id} professor={professor} />
        ))}
      </div>
    </main>
  );
}
