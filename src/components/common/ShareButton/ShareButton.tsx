'use client';
import { useState } from 'react';
import { BsCopy, BsShare } from 'react-icons/bs';
import {
  BlueskyIcon,
  BlueskyShareButton,
  LineIcon,
  LineShareButton,
  NativeShareButton,
  NativeShareIcon,
  XIcon,
} from 'react-share';
import { toast } from 'react-toastify';
import { Dialog } from '../Dialog';
import { TwitterShareButton } from '../TwitterShareButton/TwitterShareButton';
import styles from './ShareButton.module.scss';

export const ShareButton = ({
  className,
  shareUrl,
  shareText,
}: {
  className?: string;
  shareUrl: string;
  shareText: string;
}) => {
  const [isOpenDialog, setIsOpenDialog] = useState<boolean>(false);
  return (
    <>
      <button
        className={className}
        aria-label="シェアボタン"
        title="シェアする"
        onClick={() => {
          setIsOpenDialog(true);
        }}
      >
        <BsShare />
      </button>
      <Dialog
        className={styles['share-dialog']}
        isOpen={isOpenDialog}
        onOpenChange={(open) => {
          setIsOpenDialog(open);
        }}
      >
        <ul className={styles['share-list']}>
          <li>
            <TwitterShareButton
              className={styles['share-button']}
              shareText={shareText}
              shareUrl={shareUrl}
              shareHashTags={['まぎありうむ']}
            >
              <XIcon size={50} />
              <span>X</span>
            </TwitterShareButton>
          </li>
          <li>
            <LineShareButton
              className={styles['share-button']}
              url={shareUrl}
              text={shareText}
            >
              <LineIcon size={50} />
              <span>LINE</span>
            </LineShareButton>
          </li>
          <li>
            <BlueskyShareButton
              className={styles['share-button']}
              url={shareUrl}
              text={shareText}
            >
              <BlueskyIcon size={50} />
              <span>Bluesky</span>
            </BlueskyShareButton>
          </li>
          <li>
            <NativeShareButton
              className={styles['share-button']}
              url={shareUrl}
              text={shareText}
            >
              <NativeShareIcon size={50} />
              <span>その他</span>
            </NativeShareButton>
          </li>
        </ul>
        <div className={styles['copy-link']}>
          <input value={shareUrl} readOnly />
          <button
            onClick={() => {
              navigator.clipboard.writeText(shareUrl);
              toast('コピーしました。');
            }}
          >
            <BsCopy />
            コピー
          </button>
        </div>
      </Dialog>
    </>
  );
};
