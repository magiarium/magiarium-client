import classNames from 'classnames';
import { forwardRef } from 'react';
import styles from './Card.module.scss';

const Card = forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & { customClassName?: string }
>(({ className, customClassName, ...props }, ref) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <div
      ref={ref}
      className={classNames(
        styles['tiptap-card'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
});
Card.displayName = 'Card';

const CardHeader = forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & { customClassName?: string }
>(({ className, customClassName, ...props }, ref) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <div
      ref={ref}
      className={classNames(
        styles['tiptap-card-header'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
});
CardHeader.displayName = 'CardHeader';

const CardBody = forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & { customClassName?: string }
>(({ className, customClassName, ...props }, ref) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <div
      ref={ref}
      className={classNames(
        styles['tiptap-card-body'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
});
CardBody.displayName = 'CardBody';

const CardItemGroup = forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & {
    orientation?: 'horizontal' | 'vertical';
    customClassName?: string;
  }
>(({ className, orientation = 'vertical', customClassName, ...props }, ref) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <div
      ref={ref}
      data-orientation={orientation}
      className={classNames(
        styles['tiptap-card-item-group'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
});
CardItemGroup.displayName = 'CardItemGroup';

const CardGroupLabel = forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & { customClassName?: string }
>(({ className, customClassName, ...props }, ref) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <div
      ref={ref}
      className={classNames(
        styles['tiptap-card-group-label'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
});
CardGroupLabel.displayName = 'CardGroupLabel';

const CardFooter = forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & { customClassName?: string }
>(({ className, customClassName, ...props }, ref) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <div
      ref={ref}
      className={classNames(
        'tiptap-card-footer',
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
});
CardFooter.displayName = 'CardFooter';

export {
  Card,
  CardBody,
  CardFooter,
  CardGroupLabel,
  CardHeader,
  CardItemGroup,
};
