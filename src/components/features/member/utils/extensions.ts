import {
  Caption,
  CustomImage,
  CustomYoutube,
  ImageFigure,
  LinkCard,
  YoutubeFigure,
} from '@/libs/tiptap';
import Document from '@tiptap/extension-document';
import HardBreak from '@tiptap/extension-hard-break';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import { EDITOR_EXTENSIONS } from '../../blog/utils/blogContentEditorExtensions/internal/editor';
import { MARKS_EXTENSIONS } from '../../blog/utils/blogContentEditorExtensions/internal/marks';

export const MESSAGE_EXTENSIONS = [
  Document,
  Text,

  ImageFigure,
  CustomImage,

  HardBreak,

  Paragraph,

  YoutubeFigure,
  CustomYoutube.configure({
    addPasteHandler: false,
    controls: false,
    nocookie: true,
    HTMLAttributes: {
      width: 300,
      height: 200,
    },
  }),

  LinkCard,

  Caption,
  ...MARKS_EXTENSIONS,
  ...EDITOR_EXTENSIONS,
];
