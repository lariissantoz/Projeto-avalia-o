export const metadata = {
  title: "Sistema Acadêmico",
  description: "Projeto Integrado Backend + Frontend",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: "Arial, sans-serif", margin: 0, backgroundColor: "#f9fafb", color: "#111827" }}>
        {children}
      </body>
    </html>
  );
}
