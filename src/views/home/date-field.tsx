type DateFieldProps = React.ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
  hasErrorRow: boolean;
};

export default function DateField({
  id,
  label,
  error,
  hasErrorRow,
  ...props
}: DateFieldProps) {
  return (
    <div className="group/field">
      <label
        htmlFor={id}
        className="block text-label-sm text-smokey-grey uppercase group-has-aria-invalid/field:text-red md:text-label"
      >
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        enterKeyHint="go"
        required
        className="mt-1 v-field md:mt-2"
        {...props}
      />
      <div data-open={hasErrorRow || undefined} className="v-error-row">
        <div className="overflow-hidden">
          <p
            id={`${id}-error`}
            className="mt-1 min-h-8 font-italic text-note-sm text-red italic md:mt-2 md:min-h-5.25 md:text-note"
          >
            {error}
          </p>
        </div>
      </div>
    </div>
  );
}
