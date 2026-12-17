import { MagiariumImage } from '@/components/common/MagiariumImage';
import { usePermission } from '@/libs/auth/hooks/usePermission';
import { convertDateTimeString, MemberInfo } from '@magiarium/structure';
import { JSONContent } from '@tiptap/core';
import { ReactNode } from 'react';
import { useMemberMessageController } from '../../hooks/useMemberMessageController';
import { MemberMessageInput } from '../MemberMessageInput';
import styles from './MemberMessageThread.module.scss';
import { SpeechMessage } from './SpeechMessage';

export const MemberMessageThread = ({
  memberInfo,
}: {
  memberInfo: MemberInfo;
}): ReactNode => {
  const {
    listContainerRef,
    unreadMessageRef,
    unreadMessageIndex,
    topRef,
    bottomRef,
    messages,
  } = useMemberMessageController(memberInfo);

  const { can } = usePermission();

  return (
    <div className={styles['member-message-thread']}>
      <div
        className={styles['member-message-thread__list-container']}
        ref={listContainerRef}
      >
        <div ref={topRef}></div>

        <ul className={styles['member-message-thread__list']}>
          {messages.map((target, index) => {
            return (
              <li
                key={target.messageId}
                ref={
                  index === unreadMessageIndex ? unreadMessageRef : undefined
                }
              >
                {index === unreadMessageIndex && (
                  <div className={styles['member-message-thread__unread']}>
                    ここから未読
                  </div>
                )}
                <span className={styles['member-message-thread__post-at']}>
                  {convertDateTimeString({
                    dateTimeString: target.postAt,
                    format: 'datetime',
                  })}
                </span>
                <div className={styles['member-message-thread__message']}>
                  <div className={styles['member-message-thread__character']}>
                    <MagiariumImage
                      className={styles['member-message-thread__icon']}
                      src={memberInfo.icon.src}
                      alt={memberInfo.icon.alt ?? 'メンバーアイコン'}
                      width={memberInfo.icon.originalWidth}
                      height={memberInfo.icon.originalHeight}
                    />
                    <span>{memberInfo.name}</span>
                  </div>
                  <div
                    className={styles['member-message-thread__speech-wrapper']}
                  >
                    {target.content.content?.map(
                      (message: JSONContent, index: number) => (
                        <SpeechMessage
                          key={`${target.messageId}-${index}`}
                          message={message}
                        />
                      )
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div ref={bottomRef}></div>
      </div>

      {can('EDIT') && (
        <div className={styles['member-message-thread__footer']}>
          <MemberMessageInput memberInfo={memberInfo} />
        </div>
      )}
    </div>
  );
};
