import { Editor } from '@tiptap/core';
import { ReactNode } from 'react';

import {
  ButtonGroup,
  CaptionContextMenu,
  CharacterSpeechContextMenu,
  ColorUnionPopover,
  ContextMenu,
  FontSizeDropdownMenu,
  ImageFigureContextMenu,
  InlineLinkContextMenu,
  InlineLinkPopover,
  InlineQuoteButton,
  KbdButton,
  LinkCardContextMenu,
  MarkButton,
  NodeDropdownMenuCustom,
  NodeDropdownMenuStandard,
  RubyTextPopover,
  Separator,
  TableContextMenu,
  TableHeaderContextMenu,
  TableRowCellContextMenu,
  TextAlignDropdownMenu,
  useCurrentNode,
} from '@/libs/tiptap';

/**
 * エディター全体のコンテキストメニュー
 *
 * @param params.children チルドレン
 * @param params.editor Tiptapエディターのインスタンス
 */
export const BlogContentEditorContextMenu = ({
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
    case 'tableRowCell':
      return (
        <TableRowCellContextMenu editor={editor}>
          {children}
        </TableRowCellContextMenu>
      );

    case 'tableHeader':
      return (
        <TableHeaderContextMenu editor={editor}>
          {children}
        </TableHeaderContextMenu>
      );

    case 'table':
    case 'tableFigure':
    case 'tableRow':
      return <TableContextMenu editor={editor}>{children}</TableContextMenu>;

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

    case 'characterSpeech':
      return (
        <CharacterSpeechContextMenu editor={editor}>
          {children}
        </CharacterSpeechContextMenu>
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
    <ContextMenu trigger={children}>
      <ButtonGroup orientation={'horizontal'}>
        <NodeDropdownMenuStandard editor={editor} />
        <NodeDropdownMenuCustom editor={editor} />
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
      </ButtonGroup>
    </ContextMenu>
  );
};
