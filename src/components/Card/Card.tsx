import React, { forwardRef, HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual variant */
  variant?: 'default' | 'outlined' | 'elevated' | 'filled';
  /** Padding size */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Hover effect */
  hoverable?: boolean;
  /** Border radius */
  rounded?: 'default' | 'lg' | 'xl' | 'full';
}

const variantStyles = {
  default: 'bg-white border border-secondary-200 shadow-card',
  outlined: 'bg-white border-2 border-secondary-300',
  elevated: 'bg-white shadow-elevated border-none',
  filled: 'bg-secondary-50 border border-secondary-200',
};

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

const roundedStyles = {
  default: 'rounded-xl',
  lg: 'rounded-2xl',
  xl: 'rounded-3xl',
  full: 'rounded-full',
};

const hoverStyles = 'transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 cursor-pointer';

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      padding = 'md',
      hoverable = false,
      rounded = 'default',
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          variantStyles[variant],
          paddingStyles[padding],
          roundedStyles[rounded],
          hoverable && hoverStyles,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('mb-4', className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardHeader.displayName = 'CardHeader';

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, as: Component = 'h3', children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn('text-xl font-semibold text-secondary-900', className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

CardTitle.displayName = 'CardTitle';

export interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn('mt-1 text-sm text-secondary-500', className)}
        {...props}
      >
        {children}
      </p>
    );
  }
);

CardDescription.displayName = 'CardDescription';

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardContent.displayName = 'CardContent';

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('mt-4 pt-4 border-t border-secondary-200 flex items-center gap-3', className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardFooter.displayName = 'CardFooter';

/** Card with image/media at top */
export interface MediaCardProps extends Omit<CardProps, 'children'> {
  /** Media content (image, video, etc.) */
  media: React.ReactNode;
  /** Media aspect ratio */
  mediaRatio?: 'square' | 'video' | 'landscape' | 'portrait';
  /** Card title */
  title?: string;
  /** Card description */
  description?: string;
  /** Footer actions */
  actions?: React.ReactNode;
  /** Badge text */
  badge?: string;
  /** Badge variant */
  badgeVariant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

const mediaRatioStyles = {
  square: 'aspect-square',
  video: 'aspect-video',
  landscape: 'aspect-[4/3]',
  portrait: 'aspect-[3/4]',
};

const badgeStyles = {
  default: 'bg-secondary-100 text-secondary-700',
  primary: 'bg-primary-100 text-primary-700',
  success: 'bg-success-50 text-success-600',
  warning: 'bg-warning-50 text-warning-600',
  danger: 'bg-danger-50 text-danger-600',
};

export const MediaCard = ({
  media,
  mediaRatio = 'landscape',
  title,
  description,
  actions,
  badge,
  badgeVariant = 'default',
  padding = 'none',
  className,
  ...props
}: MediaCardProps) => {
  return (
    <Card padding={padding} className={className} {...props}>
      <div className="relative overflow-hidden">
        <div className={cn('w-full overflow-hidden', mediaRatioStyles[mediaRatio])}>
          {media}
        </div>

        {badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className={cn('px-2 py-1 text-xs font-medium rounded-full', badgeStyles[badgeVariant])}>
              {badge}
            </span>
          </div>
        )}
      </div>

      {(title || description || actions) && (
        <div className="p-6 pt-4">
          {title && <CardTitle>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
          {actions && (
            <CardFooter className="border-none pt-0">
              {actions}
            </CardFooter>
          )}
        </div>
      )}
    </Card>
  );
};

MediaCard.displayName = 'MediaCard';

/** Stats card for dashboard metrics */
export interface StatCardProps {
  /** Stat value */
  value: string | number;
  /** Stat label */
  label: string;
  /** Change indicator */
  change?: {
    value: string;
    type: 'increase' | 'decrease' | 'neutral';
    label?: string;
  };
  /** Icon */
  icon?: React.ReactNode;
  /** Icon color */
  iconColor?: 'primary' | 'success' | 'warning' | 'danger' | 'secondary';
  /** Trend chart (optional) */
  trend?: number[];
}

const iconColorStyles = {
  primary: 'bg-primary-100 text-primary-600',
  success: 'bg-success-50 text-success-600',
  warning: 'bg-warning-50 text-warning-600',
  danger: 'bg-danger-50 text-danger-600',
  secondary: 'bg-secondary-100 text-secondary-600',
};

const changeStyles = {
  increase: 'text-success-600',
  decrease: 'text-danger-600',
  neutral: 'text-secondary-500',
};

export const StatCard = ({
  value,
  label,
  change,
  icon,
  iconColor = 'primary',
  trend,
}: StatCardProps) => {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-secondary-500">{label}</p>
          <p className="mt-1 text-3xl font-bold text-secondary-900">{value}</p>
          {change && (
            <div className="mt-2 flex items-center gap-1">
              <span className={cn('text-sm font-medium', changeStyles[change.type])}>
                {change.type === 'increase' ? '↑' : change.type === 'decrease' ? '↓' : '→'}
                {change.value}
              </span>
              {change.label && (
                <span className="text-sm text-secondary-500">{change.label}</span>
              )}
            </div>
          )}
        </div>
        {icon && (
          <div className={cn('p-3 rounded-xl', iconColorStyles[iconColor])}>
            {icon}
          </div>
        )}
      </div>

      {trend && trend.length > 1 && (
        <div className="mt-4 h-12" aria-hidden="true">
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="w-full h-full">
            <defs>
              <linearGradient id="trend-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={`M0,${40 - (trend[0] / Math.max(...trend)) * 35} ${trend.map((v, i) => {
                const x = (i / (trend.length - 1)) * 100;
                const y = 40 - (v / Math.max(...trend)) * 35;
                return `L${x},${y}`;
              }).join(' ')} L100,40 L0,40 Z`}
              fill="url(#trend-gradient)"
              stroke="currentColor"
              strokeWidth="2"
              fillOpacity="0.3"
            />
          </svg>
        </div>
      )}
    </Card>
  );
};

StatCard.displayName = 'StatCard';