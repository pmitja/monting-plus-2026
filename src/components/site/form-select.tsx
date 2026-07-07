"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

type FormSelectProps = {
  name: string;
  options: string[];
  placeholder: string;
  id?: string;
  className?: string;
  menuClassName?: string;
  itemClassName?: string;
  defaultValue?: string;
};

export function FormSelect({
  name,
  options,
  placeholder,
  id,
  className,
  menuClassName,
  itemClassName,
  defaultValue = "",
}: FormSelectProps) {
  const generatedId = useId();
  const menuId = `${generatedId}-menu`;
  const selectRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);
  const selected = options.find((option) => option === value);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!selectRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleSelect(nextValue: string) {
    setValue(nextValue);
    setOpen(false);
  }

  return (
    <div ref={selectRef} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        aria-controls={menuId}
        aria-expanded={open}
        aria-haspopup="listbox"
        data-open={open}
        data-placeholder={!selected}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={cn(
          "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 text-left text-sm outline-none transition-[background-color,border-color,box-shadow] focus-visible:ring-3 data-[open=true]:border-gold data-[open=true]:ring-3 data-[open=true]:ring-gold/25",
          className,
        )}
      >
        <span
          className={cn(
            "min-w-0 flex-1 truncate",
            selected ? "text-current" : "text-current opacity-55",
          )}
        >
          {selected ?? placeholder}
        </span>
        <ChevronDown
          className="size-4 shrink-0 text-gold/75 transition-transform duration-200 group-data-[open=true]:rotate-180"
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="listbox"
          aria-label={placeholder}
          className={cn(
            "scrollbar-hidden absolute left-0 top-[calc(100%+0.5rem)] z-50 max-h-44 w-full overflow-y-auto rounded-md border border-white/10 bg-graphite/96 p-1.5 text-white shadow-[0_18px_42px_rgba(0,0,0,0.42)] ring-1 ring-gold/15 backdrop-blur-xl overscroll-contain",
            menuClassName,
          )}
        >
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={option === value}
              onClick={() => handleSelect(option)}
              className={cn(
                "group flex w-full cursor-pointer items-center gap-3 rounded-sm py-2.5 pl-2.5 pr-3 text-left text-[13px] font-semibold text-white/78 transition-colors hover:bg-white/[0.07] hover:text-white focus:bg-white/[0.07] focus:text-white focus:outline-none aria-selected:bg-gold/10 aria-selected:text-white aria-selected:hover:bg-gold/15",
                itemClassName,
              )}
            >
              <span className="min-w-0 flex-1 truncate">{option}</span>
              {option === value ? (
                <Check className="size-4 shrink-0 text-gold" aria-hidden="true" />
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
