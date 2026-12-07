
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import {
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import type { ReactNode } from "react";



import { Input } from "@/components/ui/input";
import type { IconType } from "react-icons";

type FormInputProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label: string;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  icon: IconType;
  rightElement?: ReactNode;
};

export default function InputComponent<T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = "text",
  autoComplete,
  icon: Icon,
  rightElement,
}: FormInputProps<T>) {

 
const inputClass = `
  h-13
  rounded-2xl
  border border-[#E8E0D2]
  bg-[#FDFCFA]
  pl-11 pr-4
  text-[#242321]
  placeholder:text-[#AAA397]
  shadow-sm shadow-[#242321]/[0.02]
  transition-all duration-300
  hover:border-[#C6A66B]/60
  focus-visible:border-[#C6A66B]
  focus-visible:ring-2
  focus-visible:ring-[#C6A66B]/15
  focus-visible:ring-offset-0
`;

 
const iconClass =
  "absolute left-4 top-1/2 -translate-y-1/2 text-[#B39A70] text-[17px]";


  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={name}>{label}</FieldLabel>

          <div className="relative">
            <Icon className={iconClass} />

            <Input
              {...field}
              id={name}
              type={type}
              placeholder={placeholder}
              autoComplete={autoComplete}
              aria-invalid={fieldState.invalid}
             className={`${inputClass} ${rightElement ? "pr-12" : ""}`}

            />
              {rightElement}

          </div>

          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
}
