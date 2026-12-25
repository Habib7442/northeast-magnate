import { privacyPage } from "@/content/site";

const { columns, rows } = privacyPage.collection;

/**
 * What we collect, and when. From sm a two-column table; on phones each row stacks
 * (the roles keep it a table for screen readers when CSS changes its display).
 */
export function CollectionTable() {
  return (
    <table role="table" className="w-full border-collapse text-left text-[1rem] leading-[1.6] max-sm:block">
      <thead role="rowgroup" className="max-sm:sr-only">
        <tr role="row" className="border-b border-gold-500/40 text-[14px] text-text-md">
          <th role="columnheader" scope="col" className="w-[38%] py-3 pr-6 font-medium">
            {columns.when}
          </th>
          <th role="columnheader" scope="col" className="py-3 font-medium">
            {columns.what}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-sm:block max-sm:border-t max-sm:border-gold-line">
        {rows.map((row) => (
          <tr key={row.when} role="row" className="border-b border-gold-line align-top max-sm:block max-sm:py-5">
            <th role="rowheader" scope="row" className="font-semibold text-text-hi max-sm:block sm:py-5 sm:pr-6">
              {row.when}
            </th>
            <td role="cell" className="max-sm:mt-1.5 max-sm:block sm:py-5">
              {row.what}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
