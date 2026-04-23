type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function AuthInput({ label, error, ...props }: InputProps) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        {...props}
        className={`w-full px-3 py-2 border rounded-lg outline-none text-sm
        ${error ? "border-red-500" : "border-gray-300"}
        focus:ring-2 focus:ring-blue-500`}
      />

      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}