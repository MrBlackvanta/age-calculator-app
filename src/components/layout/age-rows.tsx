import { countUnits, type Age } from "@/lib";

export default function AgeRows({ age }: { age: Age | null }) {
  return (
    <div
      aria-hidden="true"
      className="mt-8 font-italic text-age-sm whitespace-nowrap italic md:mt-0 md:text-age"
    >
      {countUnits(age).map(({ unit, count, label }) => (
        <p key={unit} className="flex gap-2.5 md:gap-2.75">
          <span className="text-purple">{count ?? "- -"}</span>
          {label}
        </p>
      ))}
    </div>
  );
}
