import { MemberInfo } from '@magiarium/structure';
import { useState, useSyncExternalStore } from 'react';
import { MemberMessagesStore } from './MemberMessagesStore';

export const useMemberMessagesStore = (memberInfo: MemberInfo) => {
  const [memberMessagesStore] = useState(
    () => new MemberMessagesStore(memberInfo)
  );

  const version = useSyncExternalStore(
    memberMessagesStore.subscribe,
    memberMessagesStore.getSnapshot,
    memberMessagesStore.getServerSnapShot
  );

  const messages = memberMessagesStore.getMessages();

  return {
    memberMessagesStore,
    messages,
    version,
  };
};
