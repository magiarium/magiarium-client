import { Caption } from '@/features/tiptap/components/extension/Caption';
import { CustomImage } from '@/features/tiptap/components/extension/Image';
import { ImageFigure } from '@/features/tiptap/components/extension/ImageFigure';
import { LinkCard } from '@/features/tiptap/components/extension/LinkCard';
import { EDITOR_EXTENSIONS } from '@/features/tiptap/components/extension/MagiariumEditor/internal/editor';
import { MARKS_EXTENSIONS } from '@/features/tiptap/components/extension/MagiariumEditor/internal/marks';
import { CustomYoutube } from '@/features/tiptap/components/extension/Youtube/Youtube';
import { YoutubeFigure } from '@/features/tiptap/components/extension/Youtube/YoutubeFigure';
import Document from '@tiptap/extension-document';
import HardBreak from '@tiptap/extension-hard-break';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';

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
