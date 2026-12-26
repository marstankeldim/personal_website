import { ceta } from "@/data/research";

export function CetaCitation() {
  return (
    <div className="space-y-1 text-sm leading-relaxed text-muted">
      <p>
        <strong className="font-semibold text-fg">{ceta.authors[0]}</strong> and {ceta.authors[1]}
      </p>
      <p>
        <cite>{ceta.journal}</cite> · {ceta.issue}
      </p>
      <a
        href={`https://doi.org/${ceta.doi}`}
        className="link-underline inline-block font-mono text-xs text-accent"
      >
        DOI {ceta.doi}
      </a>
    </div>
  );
}
