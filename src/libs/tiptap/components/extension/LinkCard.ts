import { Size } from '@/type';
import { ImageMetadata } from '@magiarium/structure';
import { mergeAttributes, Node } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { LinkCardNode } from '../node/LinkCardNode';

export type LinkCardConfig = {
  thumbnail: {
    defaultSrc: string;
    templates: [];
    size: Size;
  };
};

// コマンドの型定義
declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    linkCard: {
      setLinkCard: (attributes: LinkCardAttributes) => ReturnType;
      unsetLinkCard: () => ReturnType;
    };
  }
  interface Storage {
    linkCardConfig: LinkCardConfig;
  }
}

export interface LinkCardOptions {
  HTMLAttributes: Record<string, unknown>;
  linkCardConfig: LinkCardConfig;
}

export interface LinkCardAttributes {
  href: string | null;
  thumbnail?: ImageMetadata | null;
  title?: string | null;
  description?: string | null;
  target?: string | null;
}

export const LinkCard = Node.create<LinkCardOptions>({
  name: 'linkCard',

  group: 'block',

  atom: true,

  draggable: true,

  selectable: true,

  addOptions() {
    return {
      HTMLAttributes: {},
      linkCardConfig: {
        thumbnail: {
          defaultSrc: '',
          templates: [],
          size: { width: 1200, height: 800 },
        },
      },
    };
  },

  addStorage() {
    return {
      linkCardConfig: this.options.linkCardConfig,
    };
  },

  addAttributes() {
    return {
      href: {
        default: null,

        parseHTML: (element) => element.getAttribute('data-href') ?? '',

        renderHTML: (attributes) => ({
          'data-href': attributes.href,
        }),
      },

      thumbnail: {
        default: null,

        parseHTML: (element) => element.getAttribute('data-thumbnail') ?? '',

        renderHTML: (attributes) =>
          attributes.thumbnail
            ? { 'data-thumbnail': attributes.thumbnail }
            : {},
      },

      title: {
        default: null,

        parseHTML: (element) => element.getAttribute('data-title') ?? '',

        renderHTML: (attributes) => ({
          'data-title': attributes.title,
        }),
      },

      description: {
        default: null,

        parseHTML: (element) => element.getAttribute('data-description') ?? '',

        renderHTML: (attributes) => ({
          'data-description': attributes.description,
        }),
      },

      target: {
        default: '_blank',

        parseHTML: (element) => {
          const target = element.getAttribute('target');

          return target === '_self' || target === '_parent' || target === '_top'
            ? target
            : '_blank';
        },

        renderHTML: (attributes) => ({
          target: attributes.target,
        }),
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'a[data-type="link-card"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const attributes = mergeAttributes(
      this.options.HTMLAttributes,
      HTMLAttributes
    );

    const thumbnail = attributes['data-thumbnail'] ?? {};

    return [
      'div',
      {
        ...attributes,
        class: 'tiptap-link-card',
      },
      [
        'a',
        {
          href: attributes['data-href'],
          target: attributes['target'],
        },
        [
          'div',
          { class: 'tiptap-link-card__capture' },
          thumbnail.src
            ? [
                'img',
                {
                  class: 'tiptap-link-card__image',
                  src: thumbnail.src,
                  alt: thumbnail.alt ?? '',
                  width: thumbnail.originalWidth,
                  height: thumbnail.originalHeight,
                },
              ]
            : [
                'span',
                { class: 'tiptap-link-card__image' },
                '画像が設定されていません。',
              ],
          [
            'span',
            { class: 'tiptap-link-card__link' },
            attributes['data-href'] ?? '',
          ],
        ],
        [
          'span',
          { class: 'tiptap-link-card__title' },
          attributes['data-title'] ?? '',
        ],
        [
          'span',
          { class: 'tiptap-link-card__description' },
          attributes['data-description'] ?? '',
        ],
      ],
    ];
  },
  addNodeView() {
    return ReactNodeViewRenderer(LinkCardNode);
  },

  addCommands() {
    return {
      setLinkCard:
        (attributes) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: attributes,
          });
        },
      unsetLinkCard:
        () =>
        ({ commands }) => {
          return commands.deleteNode(this.name);
        },
    };
  },
});
