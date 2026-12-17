import classNames from 'classnames';
import { ReactNode } from 'react';
import styles from './MagiariumButton.module.scss';

type PriorityType = 'PRIMARY' | 'SECONDARY';

export const MagiariumButton = ({
  children,
  className,
  type = 'button',
  priority = 'PRIMARY',
  onClick,
  isDisabled,
}: {
  children: ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  priority?: PriorityType;
  onClick?: () => void;
  isDisabled?: boolean;
}) => {
  return (
    <button
      type={type}
      className={classNames(
        styles['standard-button'],
        priority === 'PRIMARY'
          ? styles['standard-button--primary']
          : styles['standard-button--secondary'],
        isDisabled && styles['standard-button--disabled'],
        className
      )}
      onClick={onClick}
      disabled={isDisabled}
    >
      {children}
    </button>
  );
};
