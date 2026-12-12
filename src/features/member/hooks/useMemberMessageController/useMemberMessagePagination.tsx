import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { MemberMessagesStore } from './MemberMessagesStore';

type UseMemberMessagePaginationProps = {
  memberMessagesStore: MemberMessagesStore;
  saveScrollPosition: () => void;
};

export const useMemberMessagePagination = ({
  memberMessagesStore,
  saveScrollPosition,
}: UseMemberMessagePaginationProps) => {
  const { ref: topRef, inView: topInView } = useInView({
    threshold: 0,
    skip: !memberMessagesStore.hasMore('top'),
  });

  const { ref: bottomRef, inView: bottomInView } = useInView({
    threshold: 0,
    skip: !memberMessagesStore.hasMore('bottom'),
  });

  // TOP方向の追加取得
  useEffect(() => {
    if (!topInView) return;

    const fetch = async () => {
      saveScrollPosition();
      await memberMessagesStore.fetchMessages('top');
    };

    fetch();
  }, [topInView, memberMessagesStore, saveScrollPosition]);

  // BOTTOM方向の追加取得
  useEffect(() => {
    if (!bottomInView) return;

    const fetch = async () => {
      await memberMessagesStore.fetchMessages('bottom');
    };

    fetch();
  }, [bottomInView, memberMessagesStore]);

  return {
    topRef,
    bottomRef,
  };
};
