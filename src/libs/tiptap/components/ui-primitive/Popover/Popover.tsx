import * as PopoverPrimitive from '@radix-ui/react-popover';
import classNames from 'classnames';
import styles from './Popover.module.scss';

const Popover = ({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>) => {
  return <PopoverPrimitive.Root {...props} />;
};

const PopoverTrigger = ({
  className,
  customClassName,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger> & {
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <PopoverPrimitive.Trigger
      className={classNames(moduleClassNames, customClassName)}
      {...props}
    />
  );
};

const PopoverContent = ({
  className,
  customClassName,
  align = 'center',
  sideOffset = 4,
  portal = false,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content> & {
  portal?: boolean;
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  const content = (
    <PopoverPrimitive.Content
      align={align}
      sideOffset={sideOffset}
      className={classNames(
        styles['tiptap-popover'],
        moduleClassNames,
        customClassName
      )}
      onCloseAutoFocus={(e) => e.preventDefault()}
      {...props}
    />
  );

  return portal ? (
    <PopoverPortal {...(typeof portal === 'object' ? portal : {})}>
      {content}
    </PopoverPortal>
  ) : (
    content
  );
};

const PopoverPortal = ({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Portal>) => {
  return <PopoverPrimitive.Portal {...props} />;
};

export { Popover, PopoverContent, PopoverPortal, PopoverTrigger };
