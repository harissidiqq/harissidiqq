type Props = {
  id: string;
  className?: string;
  children: React.ReactNode;
};

// id = tujuan tautan menu (#about -> id="about")
// scroll-mt-24 = jarak atas agar judul tidak tertutup navbar yang sticky
export default function Section({ id, className = "", children }: Props) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 rounded-3xl border border-line/40 bg-surface/80 p-6 transition-colors hover:border-accent/100 sm:p-10 lg:p-14 ${className}`}
    > 
      {children}
    </section>
  );
}
