import { createServerRunner } from '@aws-amplify/adapter-nextjs';
import { AMPLIFY_CONFIG } from './amplifyConfig';

export const { runWithAmplifyServerContext } = createServerRunner({
  config: AMPLIFY_CONFIG,
});
