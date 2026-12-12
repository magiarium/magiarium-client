import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { MemberMessagesStore } from './MemberMessagesStore';

type UseMemberMessageScrollProps = {
  memberMessagesStore: MemberMessagesStore;
  version: number;
  unreadMessageRef: React.RefObject<HTMLLIElement | null>;
};

export const useMemberMessageScroll = ({
  memberMessagesStore,
  version,
  unreadMessageRef,
}: UseMemberMessageScrollProps) => {
  const listContainerRef = useRef<HTMLDivElement>(null);

  const previousScrollHeightRef = useRef<number>(0);
  const previousScrollTopRef = useRef<number>(0);
  const isLoadingPreviousRef = useRef<boolean>(false);

  // 過去メッセージ取得前にスクロール位置を保存
  const saveScrollPosition = useCallback(() => {
    const container = listContainerRef.current;
    if (!container) return;

    previousScrollHeightRef.current = container.scrollHeight;
    previousScrollTopRef.current = container.scrollTop;
    isLoadingPreviousRef.current = true;
  }, []);

  // 初期データ取得・初期スクロール位置設定
  useEffect(() => {
    const container = listContainerRef.current;
    if (!container) return;

    const initialize = async () => {
      await memberMessagesStore.initialize();

      switch (memberMessagesStore.getFetchMode()) {
        case 'INITIAL':
          container.scrollTop = 0;
          break;

        case 'NEW_MESSAGE':
          if (unreadMessageRef.current) {
            const containerRect = container.getBoundingClientRect();
            const targetRect = unreadMessageRef.current.getBoundingClientRect();

            container.scrollTop += targetRect.top - containerRect.top;
          }
          break;

        case 'NO_NEW_MESSAGE':
          container.scrollTop = container.scrollHeight;
          break;
      }
    };

    initialize();
  }, [memberMessagesStore, unreadMessageRef]);

  // 過去メッセージ追加後にスクロール位置を復元
  useLayoutEffect(() => {
    const container = listContainerRef.current;

    if (!container || !isLoadingPreviousRef.current) return;

    const heightDiff = container.scrollHeight - previousScrollHeightRef.current;

    container.scrollTop = previousScrollTopRef.current + heightDiff;

    isLoadingPreviousRef.current = false;
  }, [version]);

  return {
    listContainerRef,
    saveScrollPosition,
  };
};
