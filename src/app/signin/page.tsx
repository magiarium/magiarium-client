import { SigninPageJsonLd } from '@/components/features/json-ld/SigninPageJsonLd';
import { LockPage } from '@/components/features/signin/components/ui/LockPage';

const SigninPage = async () => {
  return (
    <>
      <SigninPageJsonLd />
      <LockPage />
    </>
  );
};

export default SigninPage;
