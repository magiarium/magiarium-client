import {
  Dialog as RadixDialog,
  DialogContent as RadixDialogContent,
  DialogOverlay as RadixDialogOverlay,
  DialogPortal as RadixDialogPortal,
  DialogTitle as RadixDialogTitle,
} from '@radix-ui/react-dialog';
import classNames from 'classnames';
import { ReactNode } from 'react';
import styles from './Dialog.module.scss';

export const Dialog = ({
  children,
  className,
  title,
  isOpen,
  onOpenChange,
}: {
  children: ReactNode;
  className?: string;
  title?: string;
  isOpen: boolean;
  onOpenChange?: (open: boolean) => void;
}) => {
  return (
    <RadixDialog open={isOpen} onOpenChange={onOpenChange}>
      <RadixDialogPortal>
        <RadixDialogOverlay className={styles['dialog__overlay']} />

        <RadixDialogContent
          className={classNames(styles['dialog__content'], className)}
        >
          {title && (
            <RadixDialogTitle className="sr-only">{title}</RadixDialogTitle>
          )}
          {children}
        </RadixDialogContent>
      </RadixDialogPortal>
    </RadixDialog>
  );
};
