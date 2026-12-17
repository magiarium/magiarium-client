import { useState } from 'react';
import { BsChevronLeft } from 'react-icons/bs';
import { useAuthStep } from '../../hooks/useAuthStep';
import { useSignin } from '../../hooks/useSignin';
import { AccountIconName } from '../ui-primitive/AccountIconName/AccountIconName';
import { FormInput } from '../ui-primitive/FormInput/FormInput';
import { InputAccountInfoTemplateLayout } from '../ui-primitive/InputAccountInfoTemplateLayout';
import { LinkButton } from '../ui-primitive/LinkButton/LinkButton';

/**
 * TOTPコード入力画面
 *
 * @returns Reactコンポーネント
 */
export const InputTOTPCode = () => {
  const { signinWithTotp } = useSignin();
  const { authStep, prevAuthStep } = useAuthStep<'INPUT_TOTP_CODE'>();
  const [code, setCode] = useState('');

  return (
    <InputAccountInfoTemplateLayout
      authAction={() => signinWithTotp(code)}
      errorMessage="認証コードが間違っています。"
      formContent={
        <>
          <AccountIconName>{authStep.accountName}</AccountIconName>
          <FormInput
            id="totp-code"
            type="text"
            label="TOTPコード"
            value={code}
            setValue={setCode}
            autoComplete="username"
          />
        </>
      }
      footerContent={
        <LinkButton onClick={prevAuthStep}>
          <BsChevronLeft />
          戻る
        </LinkButton>
      }
    />
  );
};
