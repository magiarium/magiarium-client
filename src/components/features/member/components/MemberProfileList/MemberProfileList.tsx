import { Dialog } from '@/components/common/Dialog';
import { MagiariumImage } from '@/components/common/MagiariumImage';
import { SimpleContextMenu } from '@/components/common/SimpleContextMenu';
import { MemberJsonLd } from '@/components/features/json-ld/MemberJsonLd';
import { MemberListJsonLd } from '@/components/features/json-ld/MemberListJsonLd';
import { usePermission } from '@/libs/auth/hooks/usePermission';
import { INITIAL_IMAGE_METADATA } from '@/utils/constants';
import { MemberInfo, MemberProfile } from '@magiarium/structure';
import Link from 'next/link';
import { ReactNode, useState } from 'react';
import { BsGearFill } from 'react-icons/bs';
import { MemberProfileEditor } from '../MemberProfileEditor/MemberProfileEditor';
import styles from './MemberProfileList.module.scss';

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
      <div className={styles['member-profile']}>
        <div className={styles['member-profile__list-wrapper']}>
          <span className={styles['member-profile__title']}>メンバー一覧</span>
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
            <ul className={styles['member-profile__list']}>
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
                        className={styles['member-profile__card']}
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
                        <span className={styles['member-profile__info']}>
                          <span className={styles['member-profile__name']}>
                            {member.name}
                          </span>
                          <span
                            className={
                              styles['member-profile__self-introduction']
                            }
                          >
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
        <div className={styles['member-profile__pickup']}>
          {pickupMember ? (
            <>
              <MagiariumImage
                src={pickupMember.icon.src}
                alt={pickupMember.icon.alt ?? 'メンバーアイコン'}
                width={pickupMember.icon.originalWidth}
                height={pickupMember.icon.originalHeight}
              />
              <span className={styles['member-profile__name']}>
                {pickupMember.name}
              </span>
              <span className={styles['member-profile__self-introduction']}>
                {pickupMember.selfIntroduction}
              </span>
              {pickupMember.externalServices.length !== 0 && (
                <ul>
                  {pickupMember.externalServices.map((target, index) => {
                    return (
                      <li
                        className={styles['external-service-list']}
                        key={`external-service-${index}`}
                      >
                        <Link
                          href={target.href}
                          target={'_blank'}
                          className={styles['external-service-link']}
                        >
                          <MagiariumImage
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
