"use client";

import { ArrowIcon } from "@/components/icons";
import {
  calculateAge,
  getToday,
  invalidParts,
  readBirthDate,
  type Age,
  type DateEntry,
  type DateErrors,
  type DatePart,
} from "@/lib";
import { useState, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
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
] as const;

type BirthDateForm = HTMLFormElement & {
  elements: Record<keyof DateEntry, HTMLInputElement>;
};

type Submission = {
  attempt: number;
  age: Age | null;
  errors: DateErrors | null;
  edited: DatePart[];
};

const NOT_SENT: Submission = {
  attempt: 0,
  age: null,
  errors: null,
  edited: [],
};

export default function AgeCalculator() {
  const [submission, setSubmission] = useState(NOT_SENT);
  const { attempt, age, errors, edited } = submission;
  const dateError = edited.length === 0 ? errors?.date : undefined;

  function handleSubmit(event: SubmitEvent<BirthDateForm>) {
    event.preventDefault();

    const { elements } = event.currentTarget;
    const today = getToday();
    const reading = readBirthDate(
      {
        day: elements.day.value,
        month: elements.month.value,
        year: elements.year.value,
      },
      today,
    );

    flushSync(() =>
      setSubmission({
        attempt: attempt + 1,
        age: reading.birth && calculateAge(reading.birth, today),
        errors: reading.errors,
        edited: [],
      }),
    );

    const [firstInvalid] = invalidParts(reading.errors);
    if (firstInvalid) {
      elements[firstInvalid].focus();
      elements[firstInvalid].select();
    }
  }

  function handleEdit(part: DatePart) {
    if (errors && !edited.includes(part)) {
      setSubmission({ ...submission, edited: [...edited, part] });
    }
  }

  return (
    <div className="@container mx-auto max-w-120 rounded-card rounded-br-sweep-sm bg-white px-6 py-12 md:max-w-210 md:rounded-br-sweep md:p-14 forced-colors:border">
      <form noValidate onSubmit={handleSubmit}>
        <fieldset className="grid grid-cols-3 gap-4 md:grid-cols-[repeat(3,10rem)] md:gap-8 @max-[18.25rem]:gap-2">
          <legend className="sr-only">Date of birth</legend>
          {FIELDS.map(({ id, ...field }) => {
            const ownError = edited.includes(id) ? undefined : errors?.[id];
            const error = dateError ?? ownError;
            const errorHolder = dateError ? "day" : id;

            return (
              <DateField
                key={id}
                id={id}
                {...field}
                error={errorHolder === id ? error : undefined}
                hasErrorRow={errors !== null}
                aria-invalid={error ? true : undefined}
                aria-describedby={error && `${errorHolder}-error`}
                onChange={() => handleEdit(id)}
              />
            );
          })}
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
      <AgeResult
        age={age}
        attempt={attempt}
        invalidParts={invalidParts(errors)}
      />
    </div>
  );
}
