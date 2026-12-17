import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';
import classNames from 'classnames';
import { Separator } from '../Separator';
import styles from './ButtonGroup.module.scss';

const buttonGroupVariants = cva('tiptap-button-group', {
  variants: {
    orientation: {
      horizontal: 'tiptap-button-group-horizontal',
      vertical: 'tiptap-button-group-vertical',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
});

const ButtonGroup = ({
  className,
  customClassName,
  orientation,
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof buttonGroupVariants> & { customClassName?: string }) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <div
      role="group"
      data-slot="tiptap-button-group"
      data-orientation={orientation}
      className={classNames(
        styles[buttonGroupVariants({ orientation })],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
};

const ButtonGroupText = ({
  className,
  render,
  customClassName,
  ...props
}: useRender.ComponentProps<'div'> & { customClassName?: string }) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: classNames(
          styles['tiptap-button-group-text'],
          moduleClassNames,
          customClassName
        ),
      },
      props
    ),
    render,
    state: { slot: 'tiptap-button-group-text' },
  });
};

const ButtonGroupSeparator = ({
  className,
  orientation = 'vertical',
  customClassName,
  ...props
}: React.ComponentProps<typeof Separator> & { customClassName?: string }) => {
  const moduleClassNames = className
    ?.split(/\s+/)
    .filter(Boolean)
    .map((name) => styles[name] ?? name);
  return (
    <Separator
      data-slot="tiptap-button-group-separator"
      orientation={orientation}
      className={classNames(
        styles['tiptap-button-group-separator'],
        moduleClassNames,
        customClassName
      )}
      {...props}
    />
  );
};

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
};
