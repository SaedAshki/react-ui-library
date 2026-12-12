import React, { forwardRef, useState, useRef, useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { useClickOutside } from '../../hooks/useClickOutside';

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  description?: string;
  divider?: boolean;
  danger?: boolean;
}

export interface DropdownProps {
  /** Trigger button content */
  trigger: React.ReactNode;
  /** Options to display */
  options: DropdownOption[];
  /** Callback when option is selected */
  onSelect: (value: string, option: DropdownOption) => void;
  /** Dropdown position */
  position?: 'bottom' | 'top' | 'left' | 'right';
  /** Alignment */
  align?: 'start' | 'center' | 'end';
  /** Width reference */
  matchTriggerWidth?: boolean;
  /** Custom className */
  className?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Close on select */
  closeOnSelect?: boolean;
  /** Show search/filter */
  searchable?: boolean;
  /** Placeholder for search */
  searchPlaceholder?: string;
}

const positionStyles = {
  bottom: 'top-full mt-1',
  top: 'bottom-full mb-1',
  left: 'right-full mr-1',
  right: 'left-full ml-1',
};

const alignStyles = {
  start: 'left-0',
  center: 'left-1/2 -translate-x-1/2',
  end: 'right-0',
};

export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(
  (
    {
      trigger,
      options,
      onSelect,
      position = 'bottom',
      align = 'start',
      matchTriggerWidth = false,
      className,
      disabled = false,
      closeOnSelect = true,
      searchable = false,
      searchPlaceholder = 'Search...',
    },
    ref
  ) => {
    const [open, setOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const triggerRef = useRef<HTMLButtonElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const triggerWidth = useRef(0);

    const filteredOptions = searchable
      ? options.filter(
          (opt) =>
            !opt.divider &&
            opt.label.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : options;

    // Close on click outside
    useClickOutside(
      useCallback(() => setOpen(false), []),
      { enabled: open }
    );

    // Handle keyboard navigation
    useEffect(() => {
      if (!open) return;

      const handleKeyDown = (e: KeyboardEvent) => {
        switch (e.key) {
          case 'Escape':
            setOpen(false);
            triggerRef.current?.focus();
            break;
          case 'Tab':
            setOpen(false);
            break;
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }, [open]);

    // Measure trigger width
    useEffect(() => {
      if (matchTriggerWidth && triggerRef.current) {
        triggerWidth.current = triggerRef.current.offsetWidth;
      }
    }, [matchTriggerWidth]);

    const handleOptionClick = (option: DropdownOption) => {
      if (option.disabled || option.divider) return;
      onSelect(option.value, option);
      if (closeOnSelect) {
        setOpen(false);
      }
    };

    const dropdownContent = (
      <div
        ref={dropdownRef}
        className={cn(
          'absolute z-50 min-w-[160px] max-w-[320px] bg-white rounded-xl shadow-elevated border border-secondary-200',
          'animate-scale-in overflow-hidden',
          positionStyles[position],
          alignStyles[align],
          className
        )}
        style={{ width: matchTriggerWidth ? triggerWidth.current : undefined }}
        role="menu"
        aria-orientation="vertical"
      >
        {searchable && (
          <div className="p-2 border-b border-secondary-100">
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-1.5 text-sm border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              autoFocus
            />
          </div>
        )}

        <div className="py-1 max-h-60 overflow-auto">
          {filteredOptions.length === 0 && searchable && (
            <div className="px-3 py-2 text-sm text-secondary-500 text-center">
              No results found
            </div>
          )}

          {filteredOptions.map((option, index) => (
            option.divider ? (
              <div key={`divider-${index}`} className="border-t border-secondary-100 my-1" role="separator" />
            ) : (
              <button
                key={option.value}
                type="button"
                onClick={() => handleOptionClick(option)}
                disabled={option.disabled}
                className={cn(
                  'w-full px-3 py-2 text-sm flex items-center gap-3',
                  'hover:bg-secondary-50 focus:outline-none focus:bg-secondary-50',
                  'text-left transition-colors',
                  option.disabled && 'opacity-50 cursor-not-allowed',
                  option.danger && 'text-danger-600 hover:bg-danger-50',
                  option.description && 'pb-3'
                )}
                role="menuitem"
                tabIndex={-1}
              >
                {option.icon && <span className="flex-shrink-0 w-5 h-5">{option.icon}</span>}
                <div className="flex-1 min-w-0">
                  <span className="block truncate font-medium">{option.label}</span>
                  {option.description && (
                    <span className="block text-xs text-secondary-500 truncate">{option.description}</span>
                  )}
                </div>
              </button>
            )
          ))}
        </div>
      </div>
    );

    return (
      <div ref={ref} className="relative inline-block" onClick={() => !disabled && setOpen(!open)}>
        {trigger}
        {open && createPortal(dropdownContent, document.body)}
      </div>
    );
  }
);

Dropdown.displayName = 'Dropdown';

/** Simple select-style dropdown */
export interface SelectDropdownProps {
  /** Selected value */
  value: string;
  /** Options */
  options: { value: string; label: string; disabled?: boolean }[];
  /** onChange handler */
  onChange: (value: string) => void;
  /** Placeholder */
  placeholder?: string;
  /** Disabled */
  disabled?: boolean;
  /** Error state */
  error?: boolean;
  /** ClassName */
  className?: string;
}

export const SelectDropdown = ({
  value,
  options,
  onChange,
  placeholder = 'Select...',
  disabled = false,
  error = false,
  className,
}: SelectDropdownProps) => {
  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <Dropdown
      disabled={disabled}
      trigger={
        <button
          type="button"
          className={cn(
            'inline-flex items-center justify-between w-full px-4 py-2 text-base',
            'bg-white border rounded-xl',
            'hover:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
            'disabled:bg-secondary-50 disabled:cursor-not-allowed',
            error && 'border-danger-500 focus:ring-danger-500',
            className
          )}
          disabled={disabled}
          aria-haspopup="listbox"
        >
          <span className={cn('truncate', !selectedOption && 'text-secondary-400')}>
            {selectedOption?.label || placeholder}
          </span>
          <svg className="w-5 h-5 text-secondary-400 ml-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      }
      options={options.map((opt) => ({ ...opt, danger: false }))}
      onSelect={(val) => onChange(val)}
    />
  );
};

SelectDropdown.displayName = 'SelectDropdown';