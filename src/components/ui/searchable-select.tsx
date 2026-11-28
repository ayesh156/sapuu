import * as React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './command';

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

export interface SearchableSelectProps {
  options: SelectOption[];
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  searchable?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  required?: boolean;
  error?: boolean;
  className?: string;
}

export const SearchableSelect: React.FC<SearchableSelectProps> = ({
  options,
  value,
  onValueChange,
  placeholder = 'Select an option...',
  searchPlaceholder = 'Search...',
  emptyMessage = 'No matching option found.',
  searchable = true,
  disabled = false,
  id,
  name,
  required,
  error = false,
  className,
}) => {
  const [open, setOpen] = React.useState(false);

  const selectedOption = React.useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  return (
    <div className="relative w-full">
      {name && (
        <input
          type="hidden"
          name={name}
          value={value}
          required={required}
          readOnly
        />
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            id={id}
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-required={required}
            disabled={disabled}
            className={cn(
              'flex w-full items-center justify-between gap-2 rounded-xl border border-[rgba(184,138,59,0.28)] bg-[#FFFDFB] px-4 py-2.5 text-left font-sans text-sm transition-colors',
              'hover:border-[#B88A3B]',
              'focus:outline-none focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/20',
              open && 'border-[#B88A3B] ring-2 ring-[#B88A3B]/20',
              error && 'border-[#8B2332] focus:border-[#8B2332] focus:ring-[#8B2332]/20',
              disabled && 'cursor-not-allowed opacity-50',
              className
            )}
          >
            <span
              className={cn(
                'truncate',
                selectedOption ? 'text-[#2C221E]' : 'text-[#8C7A72]'
              )}
            >
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <ChevronDown
              className={cn(
                'h-4 w-4 shrink-0 text-[#9E7329] transition-transform duration-200',
                open && 'rotate-180'
              )}
            />
          </button>
        </PopoverTrigger>

        <PopoverContent align="start" sideOffset={6}>
          <Command>
            {searchable && (
              <CommandInput placeholder={searchPlaceholder} />
            )}
            <CommandList>
              <CommandEmpty>{emptyMessage}</CommandEmpty>
              <CommandGroup>
                {options.map((option) => {
                  const isSelected = option.value === value;
                  return (
                    <CommandItem
                      key={option.value}
                      value={`${option.label} ${option.description ?? ''}`}
                      onSelect={() => {
                        onValueChange(option.value);
                        setOpen(false);
                      }}
                    >
                      <div className="min-w-0 flex-1">
                        <p
                          className={cn(
                            'truncate text-sm',
                            isSelected
                              ? 'font-semibold text-[#2C221E]'
                              : 'font-normal text-[#2C221E]'
                          )}
                        >
                          {option.label}
                        </p>
                        {option.description && (
                          <p className="truncate text-[11px] text-[#8C7A72]">
                            {option.description}
                          </p>
                        )}
                      </div>
                      {isSelected && (
                        <Check className="h-4 w-4 shrink-0 text-[#B88A3B]" />
                      )}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};
