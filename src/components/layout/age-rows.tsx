import { countUnits, type Age } from "@/lib";

type AgeRowsProps = {
  age: Age | null;
  ref?: React.Ref<HTMLDivElement>;
};

function AgeCount({ count }: { count?: number }) {
  const isEmpty = count === undefined;

  return (
    <span
      data-empty={isEmpty || undefined}
      className="v-count relative text-purple"
      style={{ "--count": count ?? 0 } as React.CSSProperties}
    >
      {isEmpty ? "- -" : <span className="opacity-0">{count}</span>}
    </span>
  );
}

export default function AgeRows({ age, ref }: AgeRowsProps) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="mt-8 font-italic text-age-sm whitespace-nowrap italic md:mt-0 md:text-age forced-colors:leading-[1.3]"
    >
      {countUnits(age).map(({ unit, count, label }) => (
        <p key={unit} className="flex gap-2.5 md:gap-2.75">
          <AgeCount count={count} />
          <span>{label}</span>
        </p>
      ))}
    </div>
  );
}
