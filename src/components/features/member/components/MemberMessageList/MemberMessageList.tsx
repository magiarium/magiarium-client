import { MagiariumImage } from '@/components/common/MagiariumImage';
import { MemberInfo } from '@magiarium/structure';
import { ReactNode, useState } from 'react';
import { getLatestMessageText } from '../../utils/getLatestMessageText';
import { MemberMessageThread } from '../MemberMessageThread/MemberMessageThread';
import styles from './MemberMessageList.module.scss';

export const MemberMessageList = ({
  members,
}: {
  members: MemberInfo[];
}): ReactNode => {
  const [pickupMember, setPickupMember] = useState<MemberInfo | null>(null);

  return (
    <div className={styles['member-message']}>
      <div className={styles['member-message__list-wrapper']}>
        <span className={styles['member-message__title']}>メッセージ一覧</span>
        <ul className={styles['member-message__list']}>
          {members.map((member, index) => {
            return (
              <li key={`member_${index}`}>
                <button
                  className={styles['member-message__card']}
                  onClick={() => {
                    setPickupMember(member);
                  }}
                >
                  <MagiariumImage
                    src={member.icon.src}
                    alt={member.icon.alt ?? 'メンバーアイコン'}
                    width={member.icon.originalWidth}
                    height={member.icon.originalHeight}
                  />
                  <span className={styles['member-message__info']}>
                    <span className={styles['member-message__name']}>
                      {member.name}
                    </span>

                    <span className={styles['member-message__message']}>
                      {getLatestMessageText(member.latestMessage)}
                    </span>

                    {member.newMessageCount !== 0 && (
                      <span className={styles['member-message__count']}>6</span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={styles['member-message__pickup']}>
        {pickupMember ? (
          <MemberMessageThread memberInfo={pickupMember} />
        ) : (
          <>メンバーを選択してください。</>
        )}
      </div>
    </div>
  );
};
