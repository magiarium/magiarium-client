import { SigninPageJsonLd } from '@/features/json-ld/components/SigninPageJsonLd';
import { LockPage } from '@/features/signin/components/ui/LockPage';

const SigninPage = () => {
  return (
    <>
      <SigninPageJsonLd />
      <LockPage />
    </>
  );
};

export default SigninPage;
