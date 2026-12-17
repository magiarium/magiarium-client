'use client';
import { createContext, ReactNode, useState } from 'react';
import { Bounce, ToastContainer } from 'react-toastify';
import { SystemManager } from './SystemManager';

/**
 * システムマネージャー
 */
const SystemManagerContext = createContext<SystemManager | null>(null);

/**
 * システムマネージャーコンテキストプロバイダー
 */
const SystemManagerContextProvider = ({
  children,
  systemConfig,
}: {
  children: ReactNode;
  systemConfig: Record<string, unknown>;
}): ReactNode => {
  const [systemManager] = useState(() => new SystemManager(systemConfig));

  return (
    <SystemManagerContext.Provider value={systemManager}>
      {children}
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
    </SystemManagerContext.Provider>
  );
};

export { SystemManagerContext, SystemManagerContextProvider };
