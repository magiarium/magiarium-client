import classNames from 'classnames';
import { ReactNode } from 'react';
import { XShareButton } from 'react-share';
import styles from './TwitterShareButton.module.scss';

/**
 * Twitterシェアボタン
 * ※react-shareをそのまま使うと改行がイマイチなのでWrapperを用意
 *
 * @param params.className クラス名
 * @param params.children ボタン内コンテンツ
 * @param params.shareUrl シェアURL
 * @param params.shareText シェアテキスト
 * @param params.shareHashTags シェアハッシュタグ
 */
export const TwitterShareButton = ({
  className,
  children,
  shareUrl,
  shareText,
  shareHashTags,
}: {
  className?: string;
  children?: ReactNode;
  shareUrl?: string;
  shareText?: string;
  shareHashTags?: string[];
}) => {
  const text = [
    shareText,
    shareUrl,
    shareHashTags?.length
      ? shareHashTags.map((tag) => `#${tag.replace(/^#/, '')}`).join(' ')
      : undefined,
  ]
    .filter(Boolean)
    .join('\n');

  const href = `https://x.com/intent/post?${new URLSearchParams({
    text,
  })}`;

  return (
    <XShareButton
      className={classNames(styles['share-button'], className)}
      text={text}
    >
      {children ?? (
        <>
          <i className="bi bi-twitter" aria-hidden="true" />
          <span>'Post'</span>
        </>
      )}
    </XShareButton>
  );
};
