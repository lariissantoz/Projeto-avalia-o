export default function AlunoCard({ aluno }) {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        padding: "16px",
      }}
    >
      <h3 style={{ margin: "0 0 8px 0" }}>{aluno.nome}</h3>
      <p style={{ margin: 0, color: "#4b5563" }}>{aluno.curso}</p>
    </div>
  );
}
