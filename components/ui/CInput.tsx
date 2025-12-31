import React, { forwardRef, Ref } from "react";
import { Input } from "./input";
import { BiImageAdd } from "react-icons/bi";

type CInputProps = {
  className?: string;
  label?: React.ReactNode;
  id?: string;
  type?: string;
  placeholder?: string;
  accept?: string;
  profile?: boolean;
  file?: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

const CInput = forwardRef<HTMLInputElement, CInputProps>(
  (
    {
      className = "",
      label = "name",
      id = "name",
      type = "text",
      placeholder = "Enter here . . . ",
      accept,
      profile,
      file,
      error,
      ...rest
    },
    ref: Ref<HTMLInputElement>,
  ) => {
    return (
      <div className="flex w-full flex-col items-start gap-1">
        <label className="text-xs font-semibold" htmlFor={id}>
          {label}
        </label>
        <Input
          accept={accept}
          className={`${
            profile && "hidden"
          } border font-medium placeholder:text-xs ${className}`}
          id={id}
          type={type}
          ref={ref}
          placeholder={placeholder}
          {...rest}
        />
        {profile && (
          <label
            className="group smooth flex h-28 w-28 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-zinc-500/20 shadow-xs hover:border-blue-500/20 hover:bg-blue-500/10"
            htmlFor={id}
          >
            {file ? (
              <img className="h-full w-full object-cover" src={file} />
            ) : (
              <BiImageAdd
                size={30}
                className="smooth text-zinc-500 group-hover:scale-105 group-hover:text-blue-500"
              />
            )}
          </label>
        )}
        {error && (
          <span className="ml-1 text-xs font-medium text-red-500">{error}</span>
        )}
      </div>
    );
  },
);

CInput.displayName = "CInput";

export default CInput;
