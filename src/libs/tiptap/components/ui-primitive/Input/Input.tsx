'use client';

import classNames from 'classnames';
import styles from './Input.module.scss';

function Input({
  className,
  customClassName,
  type,
  ...props
}: React.ComponentProps<'input'> & { customClassName?: string }) {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <input
      type={type}
      data-slot="tiptap-input"
      className={classNames(
        styles['tiptap-input'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
}

export { Input };
