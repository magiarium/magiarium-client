import { LoadingCircle } from '@/components/common/LoadingCircle';
import type { Dispatch, SetStateAction } from 'react';
import { ReactNode, useState } from 'react';
import { AuthStep } from '../../../contexts/AuthStepContext';
import { useAuthStep } from '../../../hooks/useAuthStep';
import { AccountIconImage } from '../AccountIconImage';
import { ErrorMessage } from '../ErrorMessage';
import { SubmitButton } from '../SubmitButton';
import styles from './InputAccountInfoTemplateLayout.module.scss';

export type SetError = Dispatch<SetStateAction<string>>;

/**
 * アカウント情報入力画面のテンプレートレイアウト
 *
 * @param params.formContent フォームコンテンツ
 * @param params.footerContent フッターコンテンツ
 * @param params.authAction 認証アクション
 * @param params.errorMessage エラーメッセージ
 * @returns Reactコンポーネント
 */
export const InputAccountInfoTemplateLayout = ({
  formContent,
  footerContent,
  authAction,
  errorMessage,
}: {
  formContent: ReactNode;
  footerContent: ReactNode;
  authAction: () => Promise<AuthStep>;
  errorMessage: string;
}) => {
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { authStep, setAuthStep } = useAuthStep();

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsLoading(true);
    setError('');

    try {
      const result = await authAction();
      setAuthStep(result);
    } catch {
      setError(errorMessage);
    }

    setIsLoading(false);
  };

  return (
    <div className={styles['input-accountinfo-template']}>
      <AccountIconImage id={authStep.accountId} />
      {isLoading ? (
        <>
          認証中
          <LoadingCircle />
        </>
      ) : (
        <>
          <form
            className={styles['input-accountinfo-template__form']}
            onSubmit={submitHandler}
          >
            <fieldset
              className={styles['input-accountinfo-template__fieldset']}
            >
              {formContent}
            </fieldset>
            <div
              className={styles['input-accountinfo-template__submit-button']}
            >
              <SubmitButton />
            </div>
          </form>
          <ErrorMessage>{error}</ErrorMessage>
          <div className={styles['input-accountinfo-template__footer']}>
            {footerContent}
          </div>
        </>
      )}
    </div>
  );
};
