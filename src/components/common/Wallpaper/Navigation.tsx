import { MagiariumImage } from '@/components/common/MagiariumImage';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { NavigationConfig } from '@/types';
import { usePathname, useRouter } from 'next/navigation';
import styles from './Navigation.module.scss';

/**
 * ナビゲーション
 *
 * ※デスクトップアイコン風
 */
export const Navigation = () => {
  const router = useRouter();
  const pathname = usePathname();

  const { getSystemConfig } = useSystemConfig();
  const config = getSystemConfig<NavigationConfig[]>('navigation');

  return (
    <nav className={styles['navigation']}>
      <ul className={styles['navigation__icon-list']}>
        {[...config, ...config, ...config, ...config, ...config, ...config].map(
          (target, index) => {
            return (
              <li key={`navigation-link-${index}`}>
                <button
                  className={styles['icon']}
                  onClick={() => {
                    if (pathname !== target.href) {
                      router.push(target.href);
                    }
                  }}
                >
                  <MagiariumImage
                    className={styles['icon__img']}
                    src={target.icon.src}
                    alt={target.icon.alt ?? `${target.label}アイコン`}
                    width={target.icon.originalWidth}
                    height={target.icon.originalHeight}
                    loading="eager"
                  />
                  <span className={styles['icon__label']}>{target.label}</span>
                </button>
              </li>
            );
          }
        )}
      </ul>
    </nav>
  );
};
