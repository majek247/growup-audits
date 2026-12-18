type AuditPlaceholderProps = {
  title: string;
  description?: string;
};

export default function AuditPlaceholder({
  title,
  description = "This report is currently being prepared.",
}: AuditPlaceholderProps) {
  return (
    <main style={{ padding: "80px 40px", color: "#011522" }}>
      <h1 style={{ fontSize: "36px", fontWeight: 700 }}>
        {title}
      </h1>
      <p style={{ marginTop: "16px" }}>
        {description}
      </p>
    </main>
  );
}
