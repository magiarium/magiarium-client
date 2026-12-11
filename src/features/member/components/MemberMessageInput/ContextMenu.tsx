import { ChevronDownIcon } from '@/features/tiptap/components/icons/ChevronDownIcon';
import { Button } from '@/features/tiptap/components/ui-primitive/Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/features/tiptap/components/ui-primitive/DropdownMenu';
import { Separator } from '@/features/tiptap/components/ui-primitive/Separator';
import { ColorUnionPopover } from '@/features/tiptap/components/ui/ColorUnionPopover';
import { FontSizeDropdownMenu } from '@/features/tiptap/components/ui/FontSizeDropdownMenu';
import { ImageUploadButton } from '@/features/tiptap/components/ui/ImageUploadButton';
import { InlineLinkPopover } from '@/features/tiptap/components/ui/InlineLinkPopover';
import { InlineQuoteButton } from '@/features/tiptap/components/ui/InlineQuoteButton';
import { KbdButton } from '@/features/tiptap/components/ui/KbdButton';
import { LinkCardButton } from '@/features/tiptap/components/ui/LinkCardButton';
import { CaptionContextMenu } from '@/features/tiptap/components/ui/MagiariumEditorContextMenu/CaptionContextMenu';
import { ImageFigureContextMenu } from '@/features/tiptap/components/ui/MagiariumEditorContextMenu/ImageFigureContextMenu';
import { InlineLinkContextMenu } from '@/features/tiptap/components/ui/MagiariumEditorContextMenu/InlineLinkContextMenu';
import { LinkCardContextMenu } from '@/features/tiptap/components/ui/MagiariumEditorContextMenu/LinkCardContextMenu';
import { MarkButton } from '@/features/tiptap/components/ui/MarkButton';
import { ParagraphButton } from '@/features/tiptap/components/ui/ParagrahButton';
import { RubyTextPopover } from '@/features/tiptap/components/ui/RubyTextPopover';
import { TextAlignDropdownMenu } from '@/features/tiptap/components/ui/TextAlignDropdownMenu';
import { YoutubePopover } from '@/features/tiptap/components/ui/YoutubePopover';
import { useCurrentNode } from '@/features/tiptap/hooks/useCurrentNode';
import { Editor } from '@tiptap/react';
import { ContextMenu as RadixContextMenu } from 'radix-ui';
import { ReactNode, useState } from 'react';
import { BsGearFill } from 'react-icons/bs';
import './ContextMenu.scss';

export const MemberMessageContextMenu = ({
  children,
  editor,
}: {
  children: ReactNode;
  editor: Editor;
}) => {
  // 編集権限がない場合は編集機能不要のため、チルドレンをそのまま返却
  if (!editor.isEditable) {
    return children;
  }
  const currentNode = useCurrentNode(editor);

  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <RadixContextMenu.Root
      open={isOpen}
      onOpenChange={(nextOpen) => {
        setIsOpen(nextOpen);

        if (!nextOpen) {
          // DropdownMenuなどを階層的に利用した場合、下記が残ってしまうので明示的に削除
          requestAnimationFrame(() => {
            document.body.style.removeProperty('pointer-events');
          });
        }
      }}
    >
      <RadixContextMenu.Trigger asChild>{children}</RadixContextMenu.Trigger>
      <RadixContextMenu.Portal>
        <RadixContextMenu.Content>
          <div className="member-message-input__context-menu">
            {(() => {
              switch (currentNode) {
                case 'caption':
                  return <CaptionContextMenu editor={editor} />;

                case 'imageFigure':
                case 'image':
                  return <ImageFigureContextMenu editor={editor} />;

                case 'inlineLink':
                  return <InlineLinkContextMenu editor={editor} />;

                case 'linkCard':
                  return <LinkCardContextMenu editor={editor} />;

                default:
                  return (
                    <>
                      <DropdownMenu modal={true}>
                        <DropdownMenuTrigger asChild>
                          <Button type="button" variant="ghost" role="button">
                            <BsGearFill />
                            ノード選択
                            <ChevronDownIcon className="tiptap-button-dropdown-small" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          side="bottom"
                          align="start"
                          style={{ overflow: 'visible' }}
                        >
                          <ParagraphButton editor={editor} text={'段落'} />
                          <ImageUploadButton
                            editor={editor}
                            text={`画像追加`}
                          />
                          <LinkCardButton
                            editor={editor}
                            text={'リンクカード追加'}
                          />
                          <YoutubePopover
                            editor={editor}
                            text={'Youtube動画追加'}
                            modal={true}
                          />
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <Separator />
                      {/** Mark修正系 */}
                      <MarkButton editor={editor} type="bold" />
                      <MarkButton editor={editor} type="italic" />
                      <MarkButton editor={editor} type="strike" />
                      <MarkButton editor={editor} type="underline" />
                      <Separator />
                      <ColorUnionPopover editor={editor} />
                      <FontSizeDropdownMenu editor={editor} />
                      <TextAlignDropdownMenu editor={editor} />
                      <Separator />
                      <InlineLinkPopover
                        editor={editor}
                        autoOpenOnLinkActive={false}
                      />
                      <MarkButton editor={editor} type="code" />
                      <InlineQuoteButton editor={editor} />
                      <RubyTextPopover editor={editor} />
                      <KbdButton editor={editor} />
                    </>
                  );
              }
            })()}
          </div>
        </RadixContextMenu.Content>
      </RadixContextMenu.Portal>
    </RadixContextMenu.Root>
  );
};
