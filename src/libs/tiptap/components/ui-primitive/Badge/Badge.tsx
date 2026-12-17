import classNames from 'classnames';
import { forwardRef } from 'react';
import baseStyles from './Badge.module.scss';
import colorStyles from './BadgeColors.module.scss';
import groupStyles from './BadgeGroup.module.scss';

export const styles = {
  ...baseStyles,
  ...colorStyles,
  ...groupStyles,
};

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'ghost' | 'white' | 'gray' | 'green' | 'yellow' | 'default';
  size?: 'default' | 'small';
  appearance?: 'default' | 'subdued' | 'emphasized';
  trimText?: boolean;
  customClassName?: string;
}

export const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  (
    {
      variant,
      size = 'default',
      appearance = 'default',
      trimText = false,
      className,
      customClassName,
      children,
      ...props
    },
    ref
  ) => {
    const moduleClassNames = className
      ?.split(/\s+/)
      .filter(Boolean)
      .map((name) => styles[name] ?? name);
    return (
      <div
        ref={ref}
        className={classNames(
          styles['tiptap-badge'],
          moduleClassNames,
          customClassName
        )}
        data-style={variant}
        data-size={size}
        data-appearance={appearance}
        data-text-trim={trimText ? 'on' : 'off'}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Badge.displayName = 'Badge';

export default Badge;
