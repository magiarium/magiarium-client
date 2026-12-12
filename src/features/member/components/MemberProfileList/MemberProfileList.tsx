import { Dialog } from '@/common/components/Dialog';
import { Image } from '@/common/components/Image';
import { SimpleContextMenu } from '@/common/components/SimpleContextMenu';
import { INITIAL_IMAGE_METADATA } from '@/common/constants';
import { usePermission } from '@/features/auth/hooks/usePermission';
import { MemberJsonLd } from '@/features/json-ld/components/MemberJsonLd';
import { MemberListJsonLd } from '@/features/json-ld/components/MemberListJsonLd';
import { MemberInfo, MemberProfile } from '@magiarium/structure';
import Link from 'next/link';
import { ReactNode, useState } from 'react';
import { BsGearFill } from 'react-icons/bs';
import { MemberProfileEditor } from '../MemberProfileEditor/MemberProfileEditor';
import './MemberProfileList.scss';

export const MemberProfileList = ({
  members,
}: {
  members: MemberInfo[];
}): ReactNode => {
  const [pickupMember, setPickupMember] = useState<MemberProfile | null>(null);
  const [editMemberProfile, setEditMemberProfile] =
    useState<MemberProfile | null>(null);
  const { can } = usePermission();
  return (
    <>
      <MemberListJsonLd memberList={members} />
      <div className="member-profile">
        <div className="member-profile__list-wrapper">
          <span className="member-profile__title">メンバー一覧</span>
          <SimpleContextMenu
            contextItems={
              can('EDIT')
                ? [
                    {
                      children: (
                        <>
                          <BsGearFill />
                          <span>新規メンバー追加</span>
                        </>
                      ),
                      onSelect: () => {
                        setEditMemberProfile({
                          memberId: '',
                          name: '',
                          selfIntroduction: '',
                          icon: INITIAL_IMAGE_METADATA,
                          header: INITIAL_IMAGE_METADATA,
                          externalServices: [],
                        });
                      },
                    },
                  ]
                : undefined
            }
          >
            <ul className="member-profile__list">
              {members.map((member, index) => {
                return (
                  <li key={`member_${index}`}>
                    <MemberJsonLd memberProfile={member} />
                    <SimpleContextMenu
                      contextItems={
                        can('EDIT')
                          ? [
                              {
                                children: (
                                  <>
                                    <BsGearFill />
                                    <span>プロフィール編集</span>
                                  </>
                                ),
                                onSelect: () => {
                                  setEditMemberProfile(member);
                                },
                              },
                            ]
                          : undefined
                      }
                    >
                      <button
                        className="member-profile__card"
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
                        <span className="member-profile__info">
                          <span className="member-profile__name">
                            {member.name}
                          </span>
                          <span className="member-profile__self-introduction">
                            {member.selfIntroduction}
                          </span>
                        </span>
                      </button>
                    </SimpleContextMenu>
                  </li>
                );
              })}
            </ul>
          </SimpleContextMenu>
        </div>
        <div className="member-profile__pickup">
          {pickupMember ? (
            <>
              <Image
                src={pickupMember.icon.src}
                alt={pickupMember.icon.alt ?? 'メンバーアイコン'}
                width={pickupMember.icon.originalWidth}
                height={pickupMember.icon.originalHeight}
              />
              <span className="member-profile__name">{pickupMember.name}</span>
              <span className="member-profile__self-introduction">
                {pickupMember.selfIntroduction}
              </span>
              {pickupMember.externalServices.length !== 0 && (
                <ul>
                  {pickupMember.externalServices.map((target, index) => {
                    return (
                      <li
                        className="external-service-list"
                        key={`external-service-${index}`}
                      >
                        <Link
                          href={target.href}
                          target={'_blank'}
                          className="external-service-link"
                        >
                          <Image
                            src={target.icon.src}
                            alt={target.icon.alt ?? 'メンバーアイコン'}
                            width={target.icon.originalWidth}
                            height={target.icon.originalHeight}
                          />
                          <span>{target.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </>
          ) : (
            <>メンバーを選択してください。</>
          )}
        </div>
        {editMemberProfile !== null && (
          <Dialog
            isOpen={true}
            onOpenChange={(open) => {
              if (!open) {
                setEditMemberProfile(null);
              }
            }}
            title={'メンバープロフィール編集'}
          >
            <MemberProfileEditor
              editMemberProfile={editMemberProfile}
              onClose={() => {
                setEditMemberProfile(null);
              }}
            />
          </Dialog>
        )}
      </div>
    </>
  );
};
