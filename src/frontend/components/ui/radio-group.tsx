import { useId } from "react";
import { cn } from "@/frontend/shared/lib/utils";

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name: string;
  label: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export function RadioGroup({
  className,
  defaultValue,
  disabled = false,
  label,
  name,
  onValueChange,
  options,
  value,
}: RadioGroupProps) {
  const groupId = useId();

  return (
    <fieldset
      className={cn("flex flex-col gap-2", className)}
      disabled={disabled}
    >
      <legend className="mb-1 font-label text-label-lg text-on-surface">
        {label}
      </legend>
      {options.map((option, index) => {
        const id = `${groupId}-${index}`;
        return (
          <label
            key={option.value}
            htmlFor={id}
            className={cn(
              "flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-outline bg-surface-elevated px-3 py-2 font-body text-body-md text-on-surface transition-colors hover:border-outline-strong has-[:checked]:border-primary has-[:checked]:bg-primary-container has-[:checked]:text-on-primary-container has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-55",
            )}
          >
            <input
              id={id}
              type="radio"
              name={name}
              value={option.value}
              checked={value === undefined ? undefined : value === option.value}
              defaultChecked={
                value === undefined ? defaultValue === option.value : undefined
              }
              disabled={option.disabled}
              onChange={() => onValueChange?.(option.value)}
              className="size-4 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
            {option.label}
          </label>
        );
      })}
    </fieldset>
  );
}
