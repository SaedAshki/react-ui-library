/**
 * @your-org/ui-components
 * Beautiful, accessible React UI components built with TypeScript and Tailwind CSS
 */

// Button
export { Button, IconButton, ButtonGroup } from './components/Button/Button';
export type { ButtonProps, IconButtonProps, ButtonGroupProps } from './components/Button/Button';

// Input
export { Input, Textarea, Select } from './components/Input/Input';
export type { InputProps, TextareaProps, SelectProps } from './components/Input/Input';

// Card
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  MediaCard,
  StatCard,
} from './components/Card/Card';
export type {
  CardProps,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardContentProps,
  CardFooterProps,
  MediaCardProps,
  StatCardProps,
} from './components/Card/Card';

// Modal
export {
  Modal,
  ConfirmDialog,
  AlertDialog,
  SimpleModal,
  useModal,
} from './components/Modal/Modal';
export type {
  ModalProps,
  ConfirmDialogProps,
  AlertDialogProps,
  SimpleModalProps,
} from './components/Modal/Modal';

// Utilities
export { cn, responsive, createVariants } from './utils/cn';

// Theme
export { defaultTheme, type ThemeConfig } from './theme';
export { ThemeProvider, useTheme } from './context/ThemeContext';

// Hooks
export { useMediaQuery } from './hooks/useMediaQuery';
export { useLocalStorage } from './hooks/useLocalStorage';
export { useDebounce } from './hooks/useDebounce';
export { useClickOutside } from './hooks/useClickOutside';
export { useKeyboardShortcut } from './hooks/useKeyboardShortcut';

// Types
export type { ComponentProps, HTMLProps, ForwardRefProps } from './types';