import {
  Button,
  CaptionContextMenu,
  ChevronDownIcon,
  ColorUnionPopover,
  ContextMenu,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  FontSizeDropdownMenu,
  ImageFigureContextMenu,
  ImageUploadButton,
  InlineLinkContextMenu,
  InlineLinkPopover,
  InlineQuoteButton,
  KbdButton,
  LinkCardButton,
  LinkCardContextMenu,
  MarkButton,
  ParagraphButton,
  RubyTextPopover,
  Separator,
  TextAlignDropdownMenu,
  useCurrentNode,
  YoutubePopover,
} from '@/libs/tiptap';
import { Editor } from '@tiptap/react';
import { ReactNode } from 'react';
import { BsGearFill } from 'react-icons/bs';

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
  switch (currentNode) {
    case 'caption':
      return (
        <CaptionContextMenu editor={editor}>{children}</CaptionContextMenu>
      );

    case 'imageFigure':
    case 'image':
      return (
        <ImageFigureContextMenu editor={editor}>
          {children}
        </ImageFigureContextMenu>
      );

    case 'inlineLink':
      return (
        <InlineLinkContextMenu editor={editor}>
          {children}
        </InlineLinkContextMenu>
      );

    case 'linkCard':
      return (
        <LinkCardContextMenu editor={editor}>{children}</LinkCardContextMenu>
      );

    default:
      return (
        <DefaultContextMenu editor={editor}>{children}</DefaultContextMenu>
      );
  }
};

/**
 * デフォルトコンテキストメニュー
 */
const DefaultContextMenu = ({
  children,
  editor,
}: {
  children: ReactNode;
  editor: Editor;
}) => {
  return (
    <>
      <ContextMenu trigger={children}>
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
            <ImageUploadButton editor={editor} text={`画像追加`} />
            <LinkCardButton editor={editor} text={'リンクカード追加'} />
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
        <InlineLinkPopover editor={editor} autoOpenOnLinkActive={false} />
        <MarkButton editor={editor} type="code" />
        <InlineQuoteButton editor={editor} />
        <RubyTextPopover editor={editor} />
        <KbdButton editor={editor} />
      </ContextMenu>
    </>
  );
};
