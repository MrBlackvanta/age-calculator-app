"use client";

import { ArrowIcon } from "@/components/icons";
import {
  calculateAge,
  getToday,
  parseBirthDate,
  type Age,
  type DateEntry,
} from "@/lib";
import { useState, type SubmitEvent } from "react";
import AgeResult from "./age-result";
import DateField from "./date-field";

const FIELDS = [
  {
    id: "day",
    label: "Day",
    placeholder: "DD",
    maxLength: 2,
    autoComplete: "bday-day",
  },
  {
    id: "month",
    label: "Month",
    placeholder: "MM",
    maxLength: 2,
    autoComplete: "bday-month",
  },
  {
    id: "year",
    label: "Year",
    placeholder: "YYYY",
    maxLength: 4,
    autoComplete: "bday-year",
  },
];

type BirthDateForm = HTMLFormElement & {
  elements: Record<keyof DateEntry, HTMLInputElement>;
};

export default function AgeCalculator() {
  const [age, setAge] = useState<Age | null>(null);

  function handleSubmit(event: SubmitEvent<BirthDateForm>) {
    event.preventDefault();

    const { day, month, year } = event.currentTarget.elements;
    const today = getToday();
    const birth = parseBirthDate(
      { day: day.value, month: month.value, year: year.value },
      today,
    );

    setAge(birth && calculateAge(birth, today));
  }

  return (
    <div className="@container mx-auto max-w-120 rounded-card rounded-br-sweep-sm bg-white px-6 py-12 md:max-w-210 md:rounded-br-sweep md:p-14 forced-colors:border">
      <form noValidate onSubmit={handleSubmit}>
        <fieldset className="grid grid-cols-3 gap-4 md:grid-cols-[repeat(3,10rem)] md:gap-8 @max-[18.25rem]:gap-2">
          <legend className="sr-only">Date of birth</legend>
          {FIELDS.map((field) => (
            <DateField key={field.id} {...field} />
          ))}
        </fieldset>
        <div className="relative mt-8 flex justify-center before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-light-grey md:mt-0 md:justify-end">
          <button
            type="submit"
            aria-label="Calculate age"
            className="relative grid size-16 place-items-center rounded-full bg-purple text-white hover:bg-off-black motion-safe:transition-[background-color] md:size-24 forced-colors:border"
          >
            <ArrowIcon className="h-6 w-auto md:h-11" />
          </button>
        </div>
      </form>
      <AgeResult age={age} />
    </div>
  );
}
