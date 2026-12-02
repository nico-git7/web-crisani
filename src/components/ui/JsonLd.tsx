export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Se escapa "<" para que ningún valor pueda cerrar la etiqueta <script>.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
