import { Image } from '@/common/components/Image';
import { MemberInfo } from '@magiarium/structure';
import { ReactNode, useState } from 'react';
import { getLatestMessageText } from '../../libs/getLatestMessageText';
import { MemberMessageThread } from '../MemberMessageThread/MemberMessageThread';
import './MemberMessageList.scss';

export const MemberMessageList = ({
  members,
}: {
  members: MemberInfo[];
}): ReactNode => {
  const [pickupMember, setPickupMember] = useState<MemberInfo | null>(null);

  return (
    <div className="member-message">
      <div className="member-message__list-wrapper">
        <span className="member-message__title">メッセージ一覧</span>
        <ul className="member-message__list">
          {members.map((member, index) => {
            return (
              <li key={`member_${index}`}>
                <button
                  className="member-message__card"
                  onClick={() => {
                    setPickupMember(member);
                  }}
                >
                  <Image
                    src={member.icon.src}
                    alt={member.icon.alt ?? 'メンバーアイコン'}
                    width={member.icon.originalWidth}
                    height={member.icon.originalHeight}
                  />
                  <span className="member-message__info">
                    <span className="member-message__name">{member.name}</span>

                    <span className="member-message__message">
                      {getLatestMessageText(member.latestMessage)}
                    </span>

                    {member.newMessageCount !== 0 && (
                      <span className="member-message__count">6</span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="member-message__pickup">
        {pickupMember ? (
          <MemberMessageThread memberInfo={pickupMember} />
        ) : (
          <>メンバーを選択してください。</>
        )}
      </div>
    </div>
  );
};
