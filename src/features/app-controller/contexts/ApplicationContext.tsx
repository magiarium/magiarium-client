'use client';
import { createContext, ReactNode, useState } from 'react';
import { Bounce, ToastContainer } from 'react-toastify';
import { Notice } from '../components/Notice';
import { Application } from '../libs/Application';

// AmplifyConfig
import '@/common/libs/amplifyConfig';

const ApplicationContext = createContext<Application | null>(null);

const ApplicationContextProvider = ({
  children,
}: {
  children: ReactNode;
}): ReactNode => {
  // Providerのライフサイクル中は同じインスタンスを使用
  const [application] = useState(() => new Application());

  return (
    <ApplicationContext.Provider value={application}>
      {children}
      <Notice />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </ApplicationContext.Provider>
  );
};

export { ApplicationContext, ApplicationContextProvider };
