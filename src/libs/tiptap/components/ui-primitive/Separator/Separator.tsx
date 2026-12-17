'use client';

import classNames from 'classnames';
import styles from './Separator.module.scss';

export type Orientation = 'horizontal' | 'vertical';

export function Separator({
  decorative,
  orientation = 'vertical',
  className,
  customClassName,
  ...props
}: React.ComponentProps<'div'> & {
  orientation?: Orientation;
  decorative?: boolean;
  customClassName?: string;
}) {
  const ariaOrientation = orientation === 'vertical' ? orientation : undefined;
  const semanticProps = decorative
    ? { role: 'none' }
    : { 'aria-orientation': ariaOrientation, role: 'separator' };

  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <div
      className={classNames(
        styles['tiptap-separator'],
        moduleClassNames,
        customClassName
      )}
      data-orientation={orientation}
      {...semanticProps}
      {...props}
    />
  );
}
