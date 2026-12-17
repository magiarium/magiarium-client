'use client';
import { createContext, ReactNode, useState } from 'react';
import { SideAssistant } from '../components/SideAssistant/SideAssistant';
import { SIDE_ASSISTANT_SPEECH_ANIMATION_ID } from '../constants';
import { SideAssistantConfig } from '../type';
import { SideAssistantController } from './SideAssistantController';

/**
 * サイドアシスタントコンテキスト
 */
const SideAssistantContext = createContext<SideAssistantController | null>(
  null
);

/**
 * サイドアシスタントコンテンツプロバイダー
 */
const SideAssistantContextProvider = ({
  children,
  config,
}: {
  children: ReactNode;
  config: SideAssistantConfig;
}) => {
  const [sideAssistantController] = useState(
    () =>
      new SideAssistantController({
        speechContext: <p>{config.speech.initialContent}</p>,
      })
  );

  return (
    <SideAssistantContext.Provider value={sideAssistantController}>
      {children}
      <SideAssistant
        config={config}
        animationControllerId={SIDE_ASSISTANT_SPEECH_ANIMATION_ID}
      />
    </SideAssistantContext.Provider>
  );
};

export { SideAssistantContext, SideAssistantContextProvider };
