import { MagiariumImage } from '@/components/common/MagiariumImage';
import { useUserData } from '@/libs/auth/hooks/useUserData';
import { useSystemState } from '@/libs/system-manager';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { AccountConfig } from '@/types';
import { ImageMetadata } from '@magiarium/structure';
import classNames from 'classnames';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ReactNode, RefObject } from 'react';
import {
  BsArrowClockwise,
  BsChevronRight,
  BsGear,
  BsLock,
} from 'react-icons/bs';
import { useWindowController } from '../../../libs/virtual-desktop/hooks/useWindowController';
import { WindowControllerId } from '../../../libs/virtual-desktop/type';
import styles from './StartMenu.module.scss';

/**
 * スタートメニュー

 */
export const StartMenu = ({
  isView,
  ref,
}: {
  isView: boolean;
  ref?: RefObject<HTMLDivElement>;
}): ReactNode => {
  // 現在のユーザーアカウント
  const { currentAccount } = useUserData();
  // AppState
  const { setSystemState } = useSystemState();
  // 画面遷移用ルーター
  const router = useRouter();
  // 設定機能ウィンドウ登録用
  const { createWindowController } = useWindowController();
  const { getSystemConfig } = useSystemConfig();
  const config = getSystemConfig<AccountConfig>('account');

  return (
    <div
      ref={ref}
      className={classNames(
        styles['start-menu__content'],
        isView && styles['start-menu__content--active']
      )}
    >
      <div className={styles['start-menu__account-info']}>
        <MagiariumImage
          src={config.icon.accountIdReplaceSrc.replace(
            '${accountId}',
            currentAccount.id
          )}
          alt={'アカウントアイコン'}
          width={config.icon.size.width}
          height={config.icon.size.height}
          loading="eager"
          notFoundSrc={config.icon.defaultSrc}
        />
        現在のアカウント：{currentAccount.name}
      </div>
      <ul className={styles['start-menu__list']}>
        <li>
          <button
            className={styles['start-menu__button']}
            onClick={() => {
              createWindowController({
                id: 'setting' as WindowControllerId,
                title: '設定',
                children: '現在、設定機能は解放されていません。',
              });
            }}
          >
            <BsGear />
            設定
            <BsChevronRight />
          </button>
        </li>
        <li>
          <Link href={'/signin'} className={styles['start-menu__button']}>
            <BsLock />
            ロック
            <BsChevronRight />
          </Link>
        </li>
        <li>
          <button
            className={styles['start-menu__button']}
            onClick={() => {
              setSystemState('INITIAL');
              router.push('/');
            }}
          >
            <BsArrowClockwise />
            再起動
            <BsChevronRight />
          </button>
        </li>
      </ul>
    </div>
  );
};

export const StartMenuButton = ({ onClick }: { onClick: () => void }) => {
  const { getSystemConfig } = useSystemConfig();
  const config = getSystemConfig<ImageMetadata>('start-menu-button');
  return (
    <button className={styles['start-button']} onClick={onClick}>
      <MagiariumImage
        src={config.src}
        alt={config.alt ?? 'スタートボタン'}
        width={config.originalWidth}
        height={config.originalHeight}
      />
    </button>
  );
};
