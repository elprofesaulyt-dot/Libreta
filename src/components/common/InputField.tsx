import { useState, type InputHTMLAttributes } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: string;
  isPassword?: boolean;
}

export function InputField({
  label,
  icon,
  isPassword = false,
  type = 'text',
  className = '',
  ...props
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  const resolvedType = isPassword
    ? showPassword
      ? 'text'
      : 'password'
    : type;

  return (
    <label className="flex flex-col gap-1.5 w-full">
      <span className="font-label text-label-md text-light-on-surface">
        {label}
      </span>
      <div className="relative flex items-center">
        <span
          aria-hidden="true"
          className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
        >
          {icon}
        </span>
        <input
          type={resolvedType}
          className={`w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-10 ${
            isPassword ? 'pr-10' : 'pr-gutter-md'
          } py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ${className}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container absolute right-1.5 transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              {showPassword ? 'visibility_off' : 'visibility'}
            </span>
          </button>
        )}
      </div>
    </label>
  );
}
