const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const WIDEST_DIGIT_EM = 0.672;

type RowParts = { number: HTMLElement; unit: HTMLElement };
type RowBefore = RowParts & { text: string; shown: string; unitX: number };

function readRow(row: Element): RowBefore {
  const [number, unit] = row.children as unknown as [HTMLElement, HTMLElement];

  return {
    number,
    unit,
    text: number.textContent,
    shown: getComputedStyle(number).getPropertyValue("--count"),
    unitX: unit.getBoundingClientRect().x,
  };
}

function returnToDashes({ number, unit }: RowParts, offset: number) {
  unit.animate(
    { translate: [`${offset}px`, "0px"] },
    { duration: 200, easing: EASE },
  );
  number.animate(
    { opacity: [0, 1] },
    { delay: 50, duration: 150, easing: EASE, fill: "backwards" },
  );
}

export function clearance(
  shown: string,
  next: string,
  fontSize: number,
  nextWidth: number,
) {
  const digits = Math.max(shown.length, next.length);
  return digits * WIDEST_DIGIT_EM * fontSize - nextWidth;
}

function clearThenSettle(unit: HTMLElement, offset: number, clear: number) {
  unit.animate(
    [
      { translate: `${offset}px`, easing: EASE },
      { translate: `${clear}px`, offset: 0.3 },
      { translate: `${clear}px`, offset: 0.6, easing: EASE },
      { translate: "0px" },
    ],
    { duration: 500 },
  );
}

function moveRow(row: Element, before: RowBefore) {
  const { number, unit, text } = readRow(row);
  if (text === before.text) return;

  for (const animation of unit.getAnimations()) animation.cancel();
  const offset = before.unitX - unit.getBoundingClientRect().x;

  if (number.dataset.empty) {
    returnToDashes({ number, unit }, offset);
    return;
  }

  const fontSize = Number.parseFloat(getComputedStyle(number).fontSize);
  const { width } = number.getBoundingClientRect();
  clearThenSettle(unit, offset, clearance(before.shown, text, fontSize, width));
}

export function prepareRowMotion(rows: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const before = [...rows.children].map(readRow);

  return () =>
    [...rows.children].forEach((row, index) => moveRow(row, before[index]!));
}
