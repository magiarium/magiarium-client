'use client';

import { NodeViewProps } from '@tiptap/core';
import { Node } from '@tiptap/pm/model';
import { NodeViewWrapper } from '@tiptap/react';
import classNames from 'classnames';
import Link from 'next/link';
import { ReactNode } from 'react';
import { BsArrowUpRight } from 'react-icons/bs';
import { sanitizeUrl } from '../../../utils';

// --- Style ---
import { MagiariumImage } from '@/components/common/MagiariumImage';
import {
  Button,
  Card,
  CardBody,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../../ui-primitive';
import styles from './LinkCardNode.module.scss';

/**
 * リンクカードノード
 */
export const LinkCardNode = ({ node, editor }: NodeViewProps): ReactNode => {
  if (editor.isEditable) {
    return <EditableLinkCardNode node={node} />;
  }

  const { href, thumbnail, title, description, target } = node.attrs;

  return (
    <NodeViewWrapper className={classNames(styles['tiptap-link-card'])}>
      <Link href={href ?? ''} target={target}>
        <div className={styles['tiptap-link-card__capture']}>
          {thumbnail?.src ? (
            <MagiariumImage
              className={styles['tiptap-link-card__image']}
              src={thumbnail.src}
              alt="リンクカード画像"
              width={thumbnail.width}
              height={thumbnail.height}
            />
          ) : (
            <span className={styles['tiptap-link-card__image']}>
              画像が設定されていません。
            </span>
          )}
          <span className={styles['tiptap-link-card__link']}>{href}</span>
        </div>
        <span className={styles['tiptap-link-card__title']}>{title}</span>
        <span className={styles['tiptap-link-card__description']}>
          {description}
        </span>
      </Link>
    </NodeViewWrapper>
  );
};

/**
 * 編集可能リンクカード
 */
const EditableLinkCardNode = ({ node }: { node: Node }) => {
  return (
    <NodeViewWrapper className={styles['tiptap-link-card']}>
      <Popover>
        <PopoverTrigger>
          <div className={styles['tiptap-link-card__capture']}>
            {node.attrs.thumbnail?.src ? (
              <MagiariumImage
                className={styles['tiptap-link-card__image']}
                src={node.attrs.thumbnail.src}
                alt="リンクカード画像"
                width={node.attrs.thumbnail.width}
                height={node.attrs.thumbnail.height}
              />
            ) : (
              <span className={styles['tiptap-link-card__image']}>
                画像が設定されていません。
              </span>
            )}
            <span className={styles['tiptap-link-card__link']}>
              {node.attrs.href}
            </span>
          </div>
          <span className={styles['tiptap-link-card__title']}>
            {node.attrs.title}
          </span>
          <span className={styles['tiptap-link-card__description']}>
            {node.attrs.description}
          </span>
        </PopoverTrigger>
        <PopoverContent>
          <Card>
            <CardBody>
              <Button
                variant="ghost"
                onClick={() => {
                  const safeUrl = sanitizeUrl(
                    node.attrs.href,
                    window.location.href
                  );
                  window.open(safeUrl, '_blank', 'noopener,noreferrer');
                }}
              >
                <BsArrowUpRight className={styles['tiptap-button-icon']} />
                リンクを開く
              </Button>
            </CardBody>
          </Card>
        </PopoverContent>
      </Popover>
    </NodeViewWrapper>
  );
};
