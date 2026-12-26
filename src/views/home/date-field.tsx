type DateFieldProps = React.ComponentProps<"input"> & {
  id: string;
  label: string;
};

export default function DateField({ id, label, ...props }: DateFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-label-sm text-smokey-grey uppercase md:text-label"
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
    </div>
  );
}
