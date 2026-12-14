type Props = {
  title: string;
  description?: string | string[];
};

export default function PageHeader({ title, description }: Props) {
  const paragraphs =
    description === undefined
      ? []
      : Array.isArray(description)
        ? description
        : [description];

  return (
    <header className="lg:sticky lg:top-28 lg:self-start">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>

      {paragraphs.length > 0 && (
        <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
          {paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
      )}
    </header>
  );
}