import { ImageSelector } from '@/components/common/ImageSelector';
import { MagiariumImage } from '@/components/common/MagiariumImage';
import { loadImageMetadata } from '@/utils/loadImageMetadata';
import { Editor } from '@tiptap/react';
import { ChangeEvent, ReactNode, useRef } from 'react';
import {
  BsArrowUpRight,
  BsEraser,
  BsGearFill,
  BsTrash,
  BsXLg,
} from 'react-icons/bs';
import { LinkCardAttributes, LinkCardConfig } from '../../extension/LinkCard';
import { ContextMenu } from '../../ui-primitive';
import { Button } from '../../ui-primitive/Button';
import { ButtonGroup } from '../../ui-primitive/ButtonGroup';
import { Card, CardBody } from '../../ui-primitive/Card';
import { Input } from '../../ui-primitive/Input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../../ui-primitive/Popover';
import { useLinkCard } from '../LinkCardButton';
import styles from './LinkCardContextMenu.module.scss';

/**
 * リンクカードコンテキストメニュー
 *
 * @param params.editor Tiptapエディターのインスタンス
 */
export const LinkCardContextMenu = ({
  children,
  editor,
}: {
  children: ReactNode;
  editor: Editor;
}) => {
  const {
    setLinkCard,
    setLinkCardState,
    linkCardState,
    openLink,
    resetLinkCard,
    removeLinkCard,
  } = useLinkCard({
    editor,
  });

  const linkCardConfig = editor.storage['linkCardConfig'];

  return (
    <ContextMenu trigger={children}>
      <ButtonGroup orientation={'vertical'}>
        <Button
          type="button"
          role="button"
          tooltip="破棄する"
          variant="ghost"
          onClick={() => {
            openLink('_blank');
          }}
          disabled={!linkCardState.href}
        >
          <BsArrowUpRight className="tiptap-button-icon" />
          リンクを開く
        </Button>
        <Popover modal={true}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              role="button"
              tooltip="破棄する"
              variant="ghost"
            >
              <BsGearFill className="tiptap-button-icon" />
              表示内容を編集する
            </Button>
          </PopoverTrigger>
          <PopoverContent>
            <LinkCardSettingCard
              linkCardConfig={linkCardConfig}
              linkCardState={linkCardState}
              setLinkCardState={setLinkCardState}
              setLinkCard={setLinkCard}
            />
          </PopoverContent>
        </Popover>
        <Button
          type="button"
          role="button"
          tooltip="破棄する"
          variant="ghost"
          onClick={() => {
            resetLinkCard();
          }}
        >
          <BsEraser className="tiptap-button-icon" />
          リセット
        </Button>
        <Button
          type="button"
          role="button"
          tooltip="破棄する"
          variant="ghost"
          onClick={() => {
            removeLinkCard();
          }}
        >
          <BsTrash className="tiptap-button-icon" />
          破棄する
        </Button>
      </ButtonGroup>
    </ContextMenu>
  );
};

export const LinkCardSettingCard = ({
  linkCardConfig,
  linkCardState,
  setLinkCardState,
  setLinkCard,
}: {
  linkCardConfig: LinkCardConfig;
  linkCardState: LinkCardAttributes;
  setLinkCardState: React.Dispatch<
    React.SetStateAction<LinkCardAttributes | null>
  >;
  setLinkCard: () => void;
}) => {
  const handleImageInput = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // アップロードファイルから画像情報取得
    const imageMetadata = await loadImageMetadata(file);

    setLinkCardState((prev) => {
      return {
        ...prev,
        href: prev?.href || '',
        thumbnail: imageMetadata,
      };
    });
  };

  const inputRef = useRef<HTMLInputElement | null>(null);
  return (
    <Card>
      <CardBody>
        {linkCardState.thumbnail?.src ? (
          <div
            className={styles['tiptap-link-card-context-menu__image-container']}
          >
            <MagiariumImage
              className={styles['tiptap-link-card-context-menu__thumbnail']}
              src={
                linkCardState.thumbnail.src ??
                linkCardConfig.thumbnail.defaultSrc
              }
              alt="リンクカード画像"
              width={linkCardConfig.thumbnail.size.width}
              height={linkCardConfig.thumbnail.size.height}
              onClick={() => inputRef.current?.click()}
            />
            <Button
              className={
                styles['tiptap-link-card-context-menu__image-reset-button']
              }
              onClick={() => {
                setLinkCardState((prev) => {
                  return {
                    ...prev,
                    href: prev?.href || '',
                    thumbnail: null,
                  };
                });
              }}
            >
              <BsXLg className="tiptap-button-icon" />
            </Button>
          </div>
        ) : (
          <ImageSelector
            selectorIconSize="30px"
            currentImageMetadata={linkCardState.thumbnail}
            templates={linkCardConfig.thumbnail.templates}
            onChange={(next) => {
              setLinkCardState((prev) => {
                return {
                  ...prev,
                  href: prev?.href || '',
                  thumbnail: next,
                };
              });
            }}
            customInput={{
              canCustom: true,
              clipSize: linkCardConfig.thumbnail.size,
            }}
          />
        )}
        <Input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageInput}
        />
        <Input
          type="text"
          placeholder="リンクを設定してください。"
          value={linkCardState.href || ''}
          onChange={(event) => {
            setLinkCardState((prev) => {
              return {
                ...prev,
                href: event.target.value,
              };
            });
          }}
        />
        <Input
          type="text"
          placeholder="リンク先タイトルを設定してください。"
          value={linkCardState.title || ''}
          onChange={(event) => {
            setLinkCardState((prev) => {
              return {
                ...prev,
                href: prev?.href || '',
                title: event.target.value,
              };
            });
          }}
        />
        <Input
          type="text"
          placeholder="リンク先概要を設定してください。"
          value={linkCardState.description || ''}
          onChange={(event) => {
            setLinkCardState((prev) => {
              return {
                ...prev,
                href: prev?.href || '',
                description: event.target.value,
              };
            });
          }}
        />
        <label>
          target:
          <select
            value={linkCardState.target ?? '_blank'}
            onChange={(event) => {
              setLinkCardState((prev) => {
                return {
                  ...prev,
                  href: prev?.href ?? '',
                  target: event.target.value,
                };
              });
            }}
          >
            <option value="_blank">別タブ</option>
            <option value="_self">同タブ</option>
          </select>
        </label>
        <Button
          onClick={() => {
            setLinkCard();
          }}
        >
          反映
        </Button>
      </CardBody>
    </Card>
  );
};
