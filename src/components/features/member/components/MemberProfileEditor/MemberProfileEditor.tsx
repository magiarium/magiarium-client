'use client';

import { fetchMagiariumApi } from '@/api/utils/fetchMagiariumApi';
import { ArrayDataController } from '@/components/common/ArrayDataController';
import { ImageSelectorWithPreview } from '@/components/common/ImageSelectorWithPreview';
import { LoadingCircle } from '@/components/common/LoadingCircle';
import { MagiariumButton } from '@/components/common/MagiariumButton';
import { usePermission } from '@/libs/auth/hooks/usePermission';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { MemberConfig } from '@/types';
import { INITIAL_IMAGE_METADATA } from '@/utils/constants';
import { ExternalService, MemberProfile } from '@magiarium/structure';
import { FormEvent, useState } from 'react';
import { toast } from 'react-toastify';
import { uploadMemberProfileResources } from '../../utils/uploadMemberProfileResources';
import { ExternalServiceEditor } from './ExternalServiceEditor';
import styles from './MemberProfileEditor.module.scss';

export const MemberProfileEditor = ({
  editMemberProfile,
  onClose,
}: {
  editMemberProfile: MemberProfile;
  onClose: () => void;
}) => {
  const [memberProfile, setMemberProfile] =
    useState<MemberProfile>(editMemberProfile);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { getSystemConfig } = useSystemConfig();
  const memberConfig = getSystemConfig<MemberConfig>('member');

  const handleChange = <K extends keyof MemberProfile>(
    key: K,
    value: MemberProfile[K]
  ) => [
    setMemberProfile((prev) => ({
      ...prev,
      [key]: value,
    })),
  ];

  // 更新処理通知用
  const { can } = usePermission();
  if (!can('EDIT')) {
    return <>[認証エラー]対象ユーザーに編集権限がありません。</>;
  }

  return (
    <div className={styles['member-profile-editor']}>
      <form
        className={styles['member-profile-editor__form']}
        onSubmit={async (event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          setIsLoading(true);
          const uploadMemberProfileResourcesResult =
            await uploadMemberProfileResources(memberProfile);
          if (!uploadMemberProfileResourcesResult.success) {
            toast(
              'メンバープロフィールのリソースアップロードに失敗しました。',
              { type: 'success' }
            );
            return;
          }
          const { memberId, ...rest } = uploadMemberProfileResourcesResult.data;
          const putMemberProfileResponse = await fetchMagiariumApi(
            'PutMemberProfile',
            { params: { memberId: memberId }, body: rest }
          );
          if (putMemberProfileResponse.success) {
            toast('メンバー登録処理に成功しました。', { type: 'success' });
            onClose();
          } else {
            toast('メンバー登録処理に失敗しました。', { type: 'error' });
          }
          setIsLoading(false);
        }}
      >
        <fieldset>
          <legend>メンバープロフィール</legend>
          <div className={styles['member-profile-editor__field']}>
            <label>
              メンバーID
              <input
                type="text"
                value={memberProfile.memberId}
                onChange={(event) =>
                  handleChange('memberId', event.target.value)
                }
              />
            </label>
          </div>

          <div className={styles['member-profile-editor__field']}>
            <label>
              名前
              <input
                type="text"
                value={memberProfile.name}
                onChange={(event) => handleChange('name', event.target.value)}
              />
            </label>
          </div>

          <div className={styles['member-profile-editor__field']}>
            <label>
              自己紹介
              <input
                type="text"
                value={memberProfile.selfIntroduction}
                onChange={(event) =>
                  handleChange('selfIntroduction', event.target.value)
                }
              />
            </label>
          </div>

          <div className={styles['member-profile-editor__field']}>
            アイコン画像
            <ImageSelectorWithPreview
              currentImageMetadata={memberProfile.icon}
              templates={memberConfig.icon.templates}
              onChange={(next) => {
                handleChange('icon', next);
              }}
              customInput={{
                canCustom: true,
                clipSize: memberConfig.icon.size,
              }}
            />
          </div>

          <div className={styles['member-profile-editor__field']}>
            ヘッダー画像
            <ImageSelectorWithPreview
              currentImageMetadata={memberProfile.header}
              templates={memberConfig.header.templates}
              onChange={(next) => {
                handleChange('header', next);
              }}
              customInput={{
                canCustom: true,
                clipSize: memberConfig.header.size,
              }}
            />
          </div>

          <div className={styles['member-profile-editor__field']}>
            外部サービス
            <ArrayDataController
              ElementController={ExternalServiceEditor}
              arrayData={memberProfile.externalServices}
              onChange={(next: ExternalService[]) => {
                handleChange('externalServices', next);
              }}
              initialElement={{
                icon: INITIAL_IMAGE_METADATA,
                label: '',
                href: '',
              }}
            />
          </div>

          <MagiariumButton
            className={styles['member-profile-editor__submit-button']}
            type="submit"
            isDisabled={isLoading}
          >
            {isLoading ? (
              <>
                保存中
                <LoadingCircle />
              </>
            ) : (
              <>保存</>
            )}
          </MagiariumButton>
        </fieldset>
      </form>
    </div>
  );
};
