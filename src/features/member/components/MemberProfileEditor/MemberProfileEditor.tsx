'use client';
import { ArrayDataController } from '@/common/components/ArrayDataController';
import { Button } from '@/common/components/Button';
import { LoadingCircle } from '@/common/components/LoadingCircle';
import {
  INITIAL_IMAGE_METADATA,
  TEMPLATE_CHARACTER_ICONS,
  TEMPLATE_OGPS,
} from '@/common/constants';
import { fetchContentApi } from '@/features/api/libs/fetchContentApi';
import { useNotice } from '@/features/app-controller/hooks/useNotice';
import { usePermission } from '@/features/auth/hooks/usePermission';
import { ImageSelectorWithPreview } from '@/features/image/components/ImageSelectorWithPreview';
import { ExternalService, MemberProfile } from '@magiarium/structure';
import { FormEvent, useState } from 'react';
import { uploadMemberProfileResources } from '../../libs/uploadMemberProfileResources';
import { ExternalServiceEditor } from './ExternalServiceEditor';
import './MemberProfileEditor.scss';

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
  const { setNotice } = useNotice();
  const { can } = usePermission();
  if (!can('EDIT')) {
    return <>[認証エラー]対象ユーザーに編集権限がありません。</>;
  }

  return (
    <div className="member-profile-editor">
      <form
        className="member-profile-editor__form"
        onSubmit={async (event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          setIsLoading(true);
          const uploadMemberProfileResourcesResult =
            await uploadMemberProfileResources(memberProfile);
          if (!uploadMemberProfileResourcesResult.success) {
            setNotice({
              type: 'ALERT',
              title: 'メンバー登録通知',
              children: (
                <>メンバープロフィールのリソースアップロードに失敗しました。</>
              ),
            });
            return;
          }
          const { memberId, ...rest } = uploadMemberProfileResourcesResult.data;
          const putMemberProfileResponse = await fetchContentApi(
            'PutMemberProfile',
            { params: { memberId: memberId }, body: rest }
          );
          if (putMemberProfileResponse.success) {
            setNotice({
              type: 'DEFAULT',
              title: 'メンバー登録通知',
              children: <>メンバー登録処理に成功しました。</>,
              onClose: onClose,
            });
          } else {
            setNotice({
              type: 'ALERT',
              title: 'メンバー登録通知',
              children: <>メンバー登録処理に失敗しました。</>,
            });
          }
          setIsLoading(false);
        }}
      >
        <fieldset>
          <legend>メンバープロフィール</legend>
          <div className="member-profile-editor__field">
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

          <div className="member-profile-editor__field">
            <label>
              名前
              <input
                type="text"
                value={memberProfile.name}
                onChange={(event) => handleChange('name', event.target.value)}
              />
            </label>
          </div>

          <div className="member-profile-editor__field">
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

          <div className="member-profile-editor__field">
            アイコン画像
            <ImageSelectorWithPreview
              currentImageMetadata={memberProfile.icon}
              templates={TEMPLATE_CHARACTER_ICONS}
              onChange={(next) => {
                handleChange('icon', next);
              }}
              customInput={{
                canCustom: true,
                clipSize: { width: 515, height: 515 },
              }}
            />
          </div>

          <div className="member-profile-editor__field">
            ヘッダー画像
            <ImageSelectorWithPreview
              currentImageMetadata={memberProfile.header}
              templates={TEMPLATE_OGPS}
              onChange={(next) => {
                handleChange('header', next);
              }}
              customInput={{
                canCustom: true,
                clipSize: { width: 515, height: 515 },
              }}
            />
          </div>

          <div className="member-profile-editor__field">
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

          <Button
            className="member-profile-editor__submit-button"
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
          </Button>
        </fieldset>
      </form>
    </div>
  );
};
