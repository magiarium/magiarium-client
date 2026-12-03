import { ReactNode } from 'react';
import './TwitterShareButton.scss';

/**
 * Twitterシェアボタン
 *
 * @param params.children ボタン内コンテンツ
 * @param params.shareUrl シェアURL
 * @param params.shareText シェアテキスト
 * @param params.shareHashTags シェアハッシュタグ
 */
export const TwitterShareButton = ({
  children,
  shareUrl,
  shareText,
  shareHashTags,
}: {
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
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="twitter-share-button"
    >
      {children ?? (
        <>
          <i className="bi bi-twitter" aria-hidden="true" />
          <span>'Post'</span>
        </>
      )}
    </a>
  );
};
