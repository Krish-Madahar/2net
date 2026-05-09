"use client";

import { cn } from "@/lib/utils";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function FormInput({ label, error, className, id, ...props }: FormInputProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="relative">
      <input
        id={inputId}
        placeholder=" "
        className={cn(
          "w-full bg-[#333] border border-[#333] rounded-md text-white text-base px-4 pt-6 pb-2 outline-none focus:bg-[#454545] focus:border-white/30 transition-all peer",
          props.value && "bg-[#454545]",
          error && "border-netflix-red",
          className
        )}
        {...props}
      />
      <label
        htmlFor={inputId}
        className="absolute left-4 top-4 text-netflix-light-gray text-base pointer-events-none transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
      {error && (
        <p className="text-netflix-red text-xs mt-1">{error}</p>
      )}
    </div>
  );
}