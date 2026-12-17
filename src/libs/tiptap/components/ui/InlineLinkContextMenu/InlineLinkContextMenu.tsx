import { ImageSelector } from '@/components/common/ImageSelector';
import {
  Button,
  ButtonGroup,
  Card,
  CardBody,
  ContextMenu,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/libs/tiptap';
import {
  InlineLinkContent,
  useInlineLink,
} from '@/libs/tiptap/components/ui/InlineLinkPopover';
import { Editor } from '@tiptap/react';
import { ReactNode } from 'react';
import {
  BsArrowUpRight,
  BsGearFill,
  BsPersonCircle,
  BsTrash,
} from 'react-icons/bs';
import { FaUnlink } from 'react-icons/fa';

/**
 * インラインリンクコンテキストメニュー
 *
 * @param params.editor Tiptapエディターのインスタンス
 */
export const InlineLinkContextMenu = ({
  children,
  editor,
}: {
  children: ReactNode;
  editor: Editor;
}) => {
  const {
    inlineLinkState,
    openLink,
    setInlineLinkState,
    removeInlineLink,
    setInlineLink,
  } = useInlineLink({ editor });

  const inlineLinkConfig = editor.storage['inlineLinkConfig'];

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
          disabled={!inlineLinkState.href}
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
            <InlineLinkContent editor={editor} />
          </PopoverContent>
        </Popover>
        <Popover
          modal={true}
          onOpenChange={(open) => {
            if (open) {
              setInlineLink();
            }
          }}
        >
          <PopoverTrigger asChild>
            <Button
              type="button"
              role="button"
              tooltip="破棄する"
              variant="ghost"
            >
              <BsPersonCircle />
              アイコン変更
            </Button>
          </PopoverTrigger>
          <PopoverContent side="bottom" align="start">
            <Card>
              <CardBody>
                <ImageSelector
                  selectorIconSize="30px"
                  className="tiptap-inline-link__icon-selector"
                  templates={inlineLinkConfig.icon.templates}
                  currentImageMetadata={inlineLinkState.icon}
                  onChange={(next) => {
                    const success = editor
                      .chain()
                      .focus()
                      .extendMarkRange('inlineLink')
                      .setInlineLink({
                        ...inlineLinkState,
                        icon: next,
                      })
                      .run();
                  }}
                  customInput={{
                    canCustom: true,
                    clipSize: inlineLinkConfig.icon.size,
                  }}
                />
                {inlineLinkState.icon && inlineLinkState.icon?.src !== '' && (
                  <Button
                    onClick={() => {
                      editor
                        .chain()
                        .focus()
                        .extendMarkRange('inlineLink')
                        .setInlineLink({
                          ...inlineLinkState,
                          icon: null,
                        })
                        .run();
                      setInlineLinkState(null);
                    }}
                  >
                    <BsTrash className="tiptap-button-icon" />
                  </Button>
                )}
              </CardBody>
            </Card>
          </PopoverContent>
        </Popover>
        <Button
          type="button"
          role="button"
          tooltip="リンク解除"
          variant="ghost"
          onClick={() => {
            removeInlineLink();
          }}
        >
          <FaUnlink className="tiptap-button-icon" />
          リンク解除
        </Button>
      </ButtonGroup>
    </ContextMenu>
  );
};
