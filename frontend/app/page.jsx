import Link from "next/link";

export default function HomePage() {
  const secoes = [
    { titulo: "ALUNOS", href: "/alunos" },
    { titulo: "CURSOS", href: "/cursos" },
    { titulo: "PROFESSORES", href: "/professores" },
  ];

  return (
    <main style={{ maxWidth: "900px", margin: "40px auto", padding: "0 16px" }}>
      <h1 style={{ marginBottom: "24px" }}>SISTEMA ACADÊMICO</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        {secoes.map((secao) => (
          <div
            key={secao.href}
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #d1d5db",
              borderRadius: "8px",
              padding: "20px",
            }}
          >
            <h2 style={{ marginTop: 0, marginBottom: "12px" }}>{secao.titulo}</h2>
            <Link
              href={secao.href}
              style={{
                display: "inline-block",
                padding: "8px 14px",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                borderRadius: "6px",
                textDecoration: "none",
              }}
            >
              Visualizar
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
