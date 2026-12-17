import {
  Caption,
  CharacterSpeech,
  CodeBlock,
  CustomImage,
  CustomTable,
  CustomYoutube,
  ImageFigure,
  LinkCard,
  TableFigure,
  Tips,
  YoutubeFigure,
} from '@/libs/tiptap';
import { YOUTUBE_DEFAULT_SIZE } from '@/libs/tiptap/components/ui/YoutubePopover';
import Blockquote from '@tiptap/extension-blockquote';
import HardBreak from '@tiptap/extension-hard-break';
import Heading from '@tiptap/extension-heading';
import { BulletList, ListItem, OrderedList } from '@tiptap/extension-list';
import Paragraph from '@tiptap/extension-paragraph';
import { TableKit } from '@tiptap/extension-table';
import { type Extensions } from '@tiptap/react';

export const NODE_EXTENSIONS: Extensions = [
  Blockquote,
  CodeBlock,
  HardBreak,
  Heading.configure({ levels: [3, 4, 5] }), // `h1=サイトタイトル` & `h2=コンテンツタイトル` のため、h3以降のみ許可
  ImageFigure,
  CustomImage,
  BulletList,
  ListItem,
  OrderedList,
  Paragraph,
  CustomTable.configure({
    resizable: true,
  }),
  TableFigure,
  Caption,
  TableKit.configure({
    table: false,
  }),
  YoutubeFigure,
  CustomYoutube.configure({
    addPasteHandler: false,
    controls: false,
    nocookie: true,
    HTMLAttributes: {
      width: YOUTUBE_DEFAULT_SIZE.width,
      height: YOUTUBE_DEFAULT_SIZE.height,
    },
  }),
  CharacterSpeech,
  Tips,
  LinkCard,
];
