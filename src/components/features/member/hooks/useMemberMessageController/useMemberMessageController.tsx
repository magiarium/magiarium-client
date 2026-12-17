'use client';
import { MemberInfo } from '@magiarium/structure';
import { useRef } from 'react';
import { useMemberMessagePagination } from './useMemberMessagePagination';
import { useMemberMessageScroll } from './useMemberMessagesScroll';
import { useMemberMessagesStore } from './useMemberMessagesStore';
import { useUnreadMessage } from './useUnreadMessage';

export const useMemberMessageController = (memberInfo: MemberInfo) => {
  // Store管理
  const { memberMessagesStore, messages, version } =
    useMemberMessagesStore(memberInfo);

  // 未読管理
  const unreadMessageRef = useRef<HTMLLIElement>(null);
  const unreadMessageIndex = useUnreadMessage({
    messages,
    prevAccessDateTime: memberMessagesStore.getPrevAccessDateTime(),
  });

  // スクロール制御
  const { listContainerRef, saveScrollPosition } = useMemberMessageScroll({
    memberMessagesStore,
    version,
    unreadMessageRef,
  });

  // ページネーション
  const { topRef, bottomRef } = useMemberMessagePagination({
    memberMessagesStore,
    saveScrollPosition,
  });

  return {
    listContainerRef,
    unreadMessageRef,
    unreadMessageIndex,
    topRef,
    bottomRef,
    messages,
  };
};
