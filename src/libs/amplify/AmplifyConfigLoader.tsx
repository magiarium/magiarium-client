'use client';
import { Amplify } from 'aws-amplify';
import { AMPLIFY_CONFIG } from './amplifyConfig';

// AmplifyConfig
Amplify.configure(AMPLIFY_CONFIG, {
  ssr: true, // これを消すとセッションが切れたタイミングでサーバー側の認証だけ失敗するので消さないで
});

export const AmplifyConfigLoader = () => null;
