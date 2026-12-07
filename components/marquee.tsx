const WORDS = [
  "Strength",
  "Conditioning",
  "Discipline",
  "Consistency",
  "Community",
  "Results",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {WORDS.map((word) => (
        <li
          key={word}
          className="flex items-center gap-8 pr-8 font-heading text-xl font-bold tracking-wide uppercase sm:text-2xl"
        >
          {word}
          <span aria-hidden className="size-2 rotate-45 bg-gold-foreground" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <div className="overflow-hidden bg-gold py-4 text-gold-foreground">
      <div className="flex w-max animate-marquee">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
