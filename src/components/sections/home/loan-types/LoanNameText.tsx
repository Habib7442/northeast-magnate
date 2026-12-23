import type { LoanName } from "@/content/site";

/** A loan's name with its accent word in italic gold: "Construction *Equipment* Loan". */
export function LoanNameText({ name }: { name: LoanName }) {
  return (
    <>
      {name.plain} <span className="accent">{name.accent}</span>
      {name.after ? ` ${name.after}` : null}
    </>
  );
}
