import classNames from 'classnames';
import { ComponentType } from 'react';
import styles from './ArrayDataController.module.scss';

export const ArrayDataController = <T extends object>({
  ElementController,
  arrayData,
  onChange,
  initialElement,
  className,
}: {
  ElementController: ComponentType<{
    value: T;
    onChange: (next: T) => void;
  }>;
  arrayData: T[];
  onChange: (next: T[]) => void;
  initialElement: T;
  className?: string;
}) => {
  return (
    <div className={classNames(styles['array-data-controller'], className)}>
      {arrayData.length === 0 && (
        <div className={styles['array-data-controller__element-wrapper']}>
          <div className={styles['array-data-controller__buttons']}>
            <AddElementButton
              onClick={() => {
                onChange([{ ...initialElement }]);
              }}
            />
          </div>
        </div>
      )}
      {arrayData.map((value, index) => (
        <div
          key={index}
          className={styles['array-data-controller__element-wrapper']}
        >
          <div className={styles['array-data-controller__buttons']}>
            <AddElementButton
              onClick={() => {
                const newArray = [...arrayData];
                newArray.splice(index + 1, 0, { ...initialElement });
                onChange(newArray);
              }}
            />

            <RemoveElementButton
              onClick={() => {
                const newArray = [...arrayData];
                onChange(newArray.filter((_, i) => i !== index));
              }}
            />
          </div>

          <ElementController
            value={value}
            onChange={(nextValue) => {
              const newArray = [...arrayData];
              newArray[index] = nextValue;
              onChange(newArray);
            }}
          />
        </div>
      ))}
    </div>
  );
};

const AddElementButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className={styles['array-data-controller__button']}
    aria-label="要素追加ボタン"
  >
    +
  </button>
);

const RemoveElementButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className={styles['array-data-controller__button']}
    aria-label="要素削除ボタン"
  >
    -
  </button>
);
