import Link from "next/link";
import { Fragment } from "react";

/** Renders [label](/path) links inside a plain string. */
export function RichText({ text, dark = false }: { text: string; dark?: boolean }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <Link key={i} href={m[2]} className={dark ? "font-semibold text-white underline underline-offset-4" : "link"}>
            {m[1]}
          </Link>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}
