import { Image } from '@/common/components/Image';
import { ReactNode } from 'react';
import './AccountIconImage.scss';

/**
 * アカウントアイコン画像
 *
 * @param params.id アカウントID
 * @returns Reactコンポーネント
 */
export const AccountIconImage = ({ id }: { id: string }): ReactNode => {
  return (
    <span className="account-icon__image">
      <Image
        src={`/user/${id}/icon.webp`}
        alt={'アカウントアイコン'}
        width={515}
        height={515}
        loading="eager"
        systemErrorSrc="/user/unknown/icon.webp"
        notFoundSrc="/user/unknown/icon.webp"
      />
    </span>
  );
};
