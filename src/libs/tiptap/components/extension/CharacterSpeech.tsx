import { ImageMetadata } from '@magiarium/structure';
import { Node, NodeViewProps } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { Size } from 'react-easy-crop';
import { CharacterSpeechNode } from '../node';

// コマンドの型定義
declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    characterSpeech: {
      insertCharacterSpeech: () => ReturnType;
      setCharacterSpeech: (attributes: CharacterSpeechAttributes) => ReturnType;
      removeCharacterSpeech: () => ReturnType;
    };
  }
  interface Storage {
    characterSpeech: CharcterSpeechConfig;
  }
}

export interface CharacterSpeechAttributes {
  characterIcon?: ImageMetadata | null;
  frameColor?: string | null;
  characterName?: string | null;
  characterPosition?: string | null;
}

/**
 * フレームカラー
 */
type FrameColor = {
  /** カラーコード */
  color: string;
  /** ラベル */
  label: string;
};

/**
 * キャラクターアイコン設定
 */
export type CharcterSpeechConfig = {
  icon: {
    /** アイコンサイズ */
    size: Size;
    /** テンプレートアイコンセット */
    templates: ImageMetadata[];
    /** デフォルトアイコン */
    defaultSrc: string;
    /** フレームカラーセット */
    frameColors: FrameColor[];
  };
};

interface ExtensionOptions {
  HTMLAttributes: Record<string, unknown>;
  characterSpeechConfig: CharcterSpeechConfig;
}

export const CharacterSpeech = Node.create<
  ExtensionOptions,
  { characterSpeechConfig: CharcterSpeechConfig }
>({
  name: 'characterSpeech',

  group: 'block',

  content: 'paragraph+',

  draggable: true,

  addOptions(): ExtensionOptions {
    return {
      HTMLAttributes: {},
      characterSpeechConfig: {
        icon: {
          size: { width: 515, height: 515 },
          templates: [],
          defaultSrc: '',
          frameColors: [],
        },
      },
    };
  },

  addStorage() {
    return {
      characterSpeechConfig: this.options.characterSpeechConfig,
    };
  },

  addAttributes() {
    return {
      characterIcon: {
        default: null,
        parseHTML: (element) => element.getAttribute('data-character-icon'),
        renderHTML: (attributes) =>
          attributes.characterIcon
            ? { 'data-character-icon': attributes.characterIcon }
            : {},
      },
      characterName: {
        default: null,
        parseHTML: (element) => element.getAttribute('data-character-name'),
        renderHTML: (attributes) =>
          attributes.characterName
            ? { 'data-character-name': attributes.characterName }
            : {},
      },
      frameColor: {
        default: null,
        parseHTML: (element) => element.getAttribute('data-frame-color'),
        renderHTML: (attributes) =>
          attributes.frameColor
            ? { 'data-frame-color': attributes.frameColor }
            : {},
      },
      characterPosition: {
        default: 'left',
        parseHTML: (element) => {
          const position = element.getAttribute('data-character-position');

          return position === 'right' ? 'right' : 'left';
        },
        renderHTML: (attributes) => ({
          'data-character-position': attributes.characterPosition,
        }),
      },
    };
  },

  addCommands() {
    return {
      insertCharacterSpeech:
        () =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attributes: {},
            content: [{ type: 'paragraph' }],
          });
        },
      setCharacterSpeech:
        (attributes) =>
        ({ commands }) => {
          return commands.updateAttributes(this.name, attributes);
        },
      removeCharacterSpeech:
        () =>
        ({ commands }) => {
          return commands.deleteNode(this.name);
        },
    };
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      {
        ...this.options.HTMLAttributes,
        ...HTMLAttributes,
        'data-character-speech': '',
      },
      0,
    ];
  },

  addNodeView() {
    const characterSpeechConfig = this.options.characterSpeechConfig;
    const CustomCharacterSpeechNode = (props: NodeViewProps) => {
      return (
        <CharacterSpeechNode
          {...props}
          characterSpeechConfig={characterSpeechConfig}
        />
      );
    };
    return ReactNodeViewRenderer(CustomCharacterSpeechNode);
  },
});
