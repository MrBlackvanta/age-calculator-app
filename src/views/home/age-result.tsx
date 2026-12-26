import type { Age } from "@/lib";

const UNITS = [
  { singular: "year", plural: "years" },
  { singular: "month", plural: "months" },
  { singular: "day", plural: "days" },
] as const;

export default function AgeResult({ age }: { age: Age | null }) {
  const rows = UNITS.map(({ singular, plural }) => {
    const count = age?.[plural];
    return { unit: plural, count, label: count === 1 ? singular : plural };
  });
  const [years, months, days] = rows.map(
    ({ count, label }) => `${count} ${label}`,
  );

  return (
    <>
      <output className="sr-only">
        {age && `Age: ${years}, ${months} and ${days}`}
      </output>
      <div
        aria-hidden="true"
        className="mt-8 font-italic text-age-sm whitespace-nowrap italic md:mt-0 md:text-age"
      >
        {rows.map(({ unit, count, label }) => (
          <p key={unit} className="flex gap-2.5 md:gap-2.75">
            <span className="text-purple">{count ?? "- -"}</span>
            {label}
          </p>
        ))}
      </div>
    </>
  );
}
