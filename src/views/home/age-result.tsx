import type { Age, DatePart } from "@/lib";

const UNITS = [
  { singular: "year", plural: "years" },
  { singular: "month", plural: "months" },
  { singular: "day", plural: "days" },
] as const;

const LIST = new Intl.ListFormat("en-GB");

type AgeResultProps = {
  age: Age | null;
  attempt: number;
  invalidParts: DatePart[];
};

export default function AgeResult({
  age,
  attempt,
  invalidParts,
}: AgeResultProps) {
  const rows = UNITS.map(({ singular, plural }) => {
    const count = age?.[plural];
    return { unit: plural, count, label: count === 1 ? singular : plural };
  });
  const announcement = age
    ? `Age: ${LIST.format(rows.map(({ count, label }) => `${count} ${label}`))}`
    : `Not calculated. Check the ${LIST.format(invalidParts)}.`;

  return (
    <>
      <output className="sr-only">
        {attempt > 0 && <span key={attempt}>{announcement}</span>}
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
