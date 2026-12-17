import { MagiariumImage } from '@/components/common/MagiariumImage';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { AccountConfig } from '@/types';
import { ReactNode } from 'react';
import styles from './AccountIconImage.module.scss';

/**
 * アカウントアイコン画像
 *
 * @param params.id アカウントID
 * @returns Reactコンポーネント
 */
export const AccountIconImage = ({ id }: { id: string }): ReactNode => {
  const { getSystemConfig } = useSystemConfig();
  const config = getSystemConfig<AccountConfig>('account');
  return (
    <span className={styles['account-icon__image']}>
      <MagiariumImage
        src={config.icon.accountIdReplaceSrc.replace('${accountId}', id)}
        alt={'アカウントアイコン'}
        width={config.icon.size.width}
        height={config.icon.size.height}
        loading="eager"
        systemErrorSrc={config.icon.defaultSrc}
        notFoundSrc={config.icon.defaultSrc}
      />
    </span>
  );
};
