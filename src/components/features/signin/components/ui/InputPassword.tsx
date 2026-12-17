import { useState } from 'react';
import { BsArrowLeft } from 'react-icons/bs';
import { useAuthStep } from '../../hooks/useAuthStep';
import { useSignin } from '../../hooks/useSignin';
import { AccountIconName } from '../ui-primitive/AccountIconName';
import { FormInput } from '../ui-primitive/FormInput';
import { GlassButton } from '../ui-primitive/GlassButton';
import { InputAccountInfoTemplateLayout } from '../ui-primitive/InputAccountInfoTemplateLayout';

/**
 * パスワード入力画面
 *
 * @returns Reactコンポーネント
 */
export const InputPassword = () => {
  const [password, setPassword] = useState<string>('');
  const { authStep, prevAuthStep } = useAuthStep<'INPUT_PASSWORD'>();
  const { signinWithPassword } = useSignin();

  return (
    <InputAccountInfoTemplateLayout
      authAction={() =>
        signinWithPassword({
          accountId: authStep.accountId,
          accountName: authStep.accountName,
          password,
        })
      }
      errorMessage="パスワードが間違っています。"
      formContent={
        <>
          <AccountIconName>{authStep.accountName}</AccountIconName>
          <FormInput
            id="password"
            type="password"
            label="パスワード"
            value={password}
            setValue={setPassword}
            autoComplete="current-password"
          />
        </>
      }
      footerContent={
        <GlassButton onClick={prevAuthStep}>
          <BsArrowLeft />
          アカウントの切り替え
        </GlassButton>
      }
    />
  );
};
