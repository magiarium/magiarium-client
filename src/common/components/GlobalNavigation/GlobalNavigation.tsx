import { Image } from '@/common/components/Image';
import { GLOBAL_NAVIGATION_LINKS } from '@/common/constants';
import { usePathname, useRouter } from 'next/navigation';
import './GlobalNavigation.scss';

/**
 * グローバルナビゲーション
 *
 * ※デスクトップアイコン風
 */
export const GlobalNavigation = () => {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <nav className="global-navigation">
      <ul className="global-navigation__list">
        {GLOBAL_NAVIGATION_LINKS.map((target, index) => {
          return (
            <li key={`global-navigation-link-${index}`}>
              <button
                className="global-navigation__link"
                onClick={() => {
                  if (pathname !== target.href) {
                    router.push(target.href);
                  }
                }}
              >
                <Image
                  className="global-navigation__icon"
                  src={target.icon.src}
                  alt={target.icon.alt}
                  width={target.icon.originalWidth}
                  height={target.icon.originalHeight}
                />
                <span className="global-navigation__label">{target.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
