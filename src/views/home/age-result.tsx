import { AgeRows } from "@/components/layout";
import { countUnits, type Age, type DatePart } from "@/lib";

const LIST = new Intl.ListFormat("en-GB");

type AgeResultProps = {
  age: Age | null;
  attempt: number;
  invalidParts: DatePart[];
  rowsRef: React.Ref<HTMLDivElement>;
};

export default function AgeResult({
  age,
  attempt,
  invalidParts,
  rowsRef,
}: AgeResultProps) {
  const counts = countUnits(age).map(({ count, label }) => `${count} ${label}`);
  const announcement = age
    ? `Age: ${LIST.format(counts)}`
    : `Not calculated. Check the ${LIST.format(invalidParts)}.`;

  return (
    <>
      <output className="sr-only">
        {attempt > 0 && <span key={attempt}>{announcement}</span>}
      </output>
      <AgeRows ref={rowsRef} age={age} />
    </>
  );
}
