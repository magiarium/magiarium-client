import { useUserData } from '@/libs/auth/hooks/useUserData';
import classNames from 'classnames';
import { BsChevronRight } from 'react-icons/bs';
import { useAuthStep } from '../../../hooks/useAuthStep';
import { useSignin } from '../../../hooks/useSignin';
import { AccountIcon } from '../../ui-primitive/AccountIcon';
import { LinkButton } from '../../ui-primitive/LinkButton';
import styles from './SelectAccount.module.scss';

/**
 * ユーザーアカウント選択画面
 */
export const SelectAccount = () => {
  const { availableAccounts, currentAccount } = useUserData();
  const { signinByAccountInfo } = useSignin();
  const { setAuthStep } = useAuthStep();

  return (
    <div className={styles['select-account']}>
      <div className={styles['select-account__accounts']}>
        {availableAccounts.map((targetAccount, index) => {
          const isCurrentAccount = targetAccount.id === currentAccount.id;
          return (
            <button
              className={classNames(
                styles['select-account__button'],
                isCurrentAccount && styles['select-account__button--active']
              )}
              key={`user-account-${index}`}
              onClick={async () => {
                const result = await signinByAccountInfo(targetAccount);
                setAuthStep(result);
              }}
            >
              <AccountIcon id={targetAccount.id} name={targetAccount.name} />
            </button>
          );
        })}
      </div>
      <div className={styles['select-account__footer']}>
        <LinkButton
          onClick={() => {
            setAuthStep({
              type: 'SIGNIN_OTHER_ACCOUNT',
              accountId: '',
              accountName: '',
            });
          }}
        >
          他のアカウント
          <BsChevronRight />
        </LinkButton>
      </div>
    </div>
  );
};
