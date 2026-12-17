import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { CheckIcon } from '../../icon';

import classNames from 'classnames';
import styles from './DropdownMenu.module.scss';

const DropdownMenu = ({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) => {
  return (
    <DropdownMenuPrimitive.Root data-slot="tiptap-dropdown-menu" {...props} />
  );
};

const DropdownMenuPortal = ({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) => {
  return <DropdownMenuPrimitive.Portal {...props} />;
};

const DropdownMenuTrigger = ({
  className,
  customClassName,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger> & {
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="tiptap-dropdown-menu-trigger"
      className={classNames(moduleClassNames, customClassName)}
      {...props}
    />
  );
};

const DropdownMenuContent = ({
  className,
  align = 'start',
  sideOffset = 4,
  portal = false,
  customClassName,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content> & {
  portal?: boolean;
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  const content = (
    <DropdownMenuPrimitive.Content
      data-slot="tiptap-dropdown-menu-content"
      sideOffset={sideOffset}
      align={align}
      className={classNames(
        styles['tiptap-dropdown-menu-content'],
        moduleClassNames,
        customClassName
      )}
      onCloseAutoFocus={(e) => e.preventDefault()}
      {...props}
    />
  );
  return portal ? (
    <DropdownMenuPortal {...(typeof portal === 'object' ? portal : {})}>
      {content}
    </DropdownMenuPortal>
  ) : (
    content
  );
};

const DropdownMenuGroup = ({
  className,
  customClassName,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group> & {
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <DropdownMenuPrimitive.Group
      data-slot="tiptap-dropdown-menu-group"
      className={classNames(
        styles['tiptap-dropdown-menu-group'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
};

const DropdownMenuItem = ({
  className,
  customClassName,
  inset,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean;
  variant?: 'default' | 'destructive';
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <DropdownMenuPrimitive.Item
      data-slot="tiptap-dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={classNames(
        styles['tiptap-dropdown-menu-item'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
};

const DropdownMenuCheckboxItem = ({
  className,
  customClassName,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & {
  inset?: boolean;
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="tiptap-dropdown-menu-checkbox-item"
      data-inset={inset}
      className={classNames(
        styles['tiptap-dropdown-menu-checkbox-item'],
        moduleClassNames,
        customClassName
      )}
      checked={checked}
      {...props}
    >
      <span
        className={styles['tiptap-dropdown-menu-item-indicator']}
        data-slot="tiptap-dropdown-menu-checkbox-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
};

const DropdownMenuRadioGroup = ({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) => {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="tiptap-dropdown-menu-radio-group"
      {...props}
    />
  );
};

const DropdownMenuRadioItem = ({
  className,
  customClassName,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & {
  inset?: boolean;
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="tiptap-dropdown-menu-radio-item"
      data-inset={inset}
      className={classNames(
        styles['tiptap-dropdown-menu-radio-item'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    >
      <span
        className={styles['tiptap-dropdown-menu-item-indicator']}
        data-slot="tiptap-dropdown-menu-radio-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
};

const DropdownMenuLabel = ({
  className,
  customClassName,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean;
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <DropdownMenuPrimitive.Label
      data-slot="tiptap-dropdown-menu-label"
      data-inset={inset}
      className={classNames(
        styles['tiptap-dropdown-menu-label'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
};

const DropdownMenuSeparator = ({
  className,
  customClassName,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator> & {
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="tiptap-dropdown-menu-separator"
      className={classNames(
        styles['tiptap-dropdown-menu-separator'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
};

const DropdownMenuShortcut = ({
  className,
  customClassName,
  ...props
}: React.ComponentProps<'span'> & {
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <span
      data-slot="tiptap-dropdown-menu-shortcut"
      className={classNames(
        styles['tiptap-dropdown-menu-shortcut'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
};

const DropdownMenuSub = ({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) => {
  return (
    <DropdownMenuPrimitive.Sub
      data-slot="tiptap-dropdown-menu-sub"
      {...props}
    />
  );
};

const DropdownMenuSubTrigger = ({
  className,
  customClassName,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean;
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="tiptap-dropdown-menu-sub-trigger"
      data-inset={inset}
      className={classNames(
        styles['tiptap-dropdown-menu-sub-trigger'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    >
      {children}
    </DropdownMenuPrimitive.SubTrigger>
  );
};

const DropdownMenuSubContent = ({
  className,
  customClassName,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent> & {
  customClassName?: string;
}) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="tiptap-dropdown-menu-sub-content"
      className={classNames(
        styles['tiptap-dropdown-menu-sub-content'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
};

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
};
