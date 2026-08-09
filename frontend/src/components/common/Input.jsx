export default function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm text-slate-300">
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="
          w-full
          rounded-lg
          border
          border-slate-600
          bg-slate-900
          px-4
          py-3
          text-white
          focus:border-indigo-500
          outline-none
        "
      />
    </div>
  );
}
