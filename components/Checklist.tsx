import type { CheckItem } from "@/lib/content";

export function Checklist({ items }: { items: CheckItem[] }) {
  return (
    <ul>
      {items.map((it) => (
        <li key={it.text}>
          <span className={`box${it.done ? " done" : ""}`} aria-hidden="true" />
          {it.done ? (
            <s>
              <span className="sr-only">Done: </span>
              {it.text}
            </s>
          ) : (
            <span>
              <span className="sr-only">To do: </span>
              {it.text}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
