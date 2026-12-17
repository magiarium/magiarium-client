import { Size } from '@/type';
import { ImageMetadata } from '@magiarium/structure';
import Link, { LinkOptions } from '@tiptap/extension-link';
import { mergeAttributes, ReactMarkViewRenderer } from '@tiptap/react';
import { InlineLinkMark } from '../node/InlineLinkMark';

type InlineLinkConfig = {
  icon: {
    templates: ImageMetadata[];
    size: Size;
  };
};

export interface InlineLinkAttributes {
  href: string;
  icon?: ImageMetadata | null;
  target?: string | null;
  rel?: string | null;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    inlineLink: {
      setInlineLink: (attributes: InlineLinkAttributes) => ReturnType;
      unsetInlineLink: () => ReturnType;
    };
  }
  interface Storage {
    inlineLinkConfig: InlineLinkConfig;
  }
}
interface InlineLinkOptions extends LinkOptions {
  inlineLinkConfig: InlineLinkConfig;
}

export const InlineLink = Link.extend<
  InlineLinkOptions,
  { inlineLinkConfig: InlineLinkConfig }
>({
  name: 'inlineLink',

  addOptions() {
    return {
      ...this.parent?.(),
      inlineLinkConfig: {
        icon: {
          templates: [],
          size: { width: 32, height: 32 },
        },
      },
    } as InlineLinkOptions;
  },

  addStorage() {
    return {
      inlineLinkConfig: this.options.inlineLinkConfig,
    };
  },

  addAttributes() {
    return {
      ...this.parent?.(),

      icon: {
        default: this.options.HTMLAttributes.icon ?? null,

        parseHTML: (element) => element.getAttribute('data-icon'),

        renderHTML: (attributes) =>
          attributes.icon
            ? {
                'data-icon': attributes.icon,
              }
            : {},
      },
    };
  },

  addCommands() {
    return {
      setInlineLink:
        (attributes) =>
        ({ chain }) => {
          return chain()
            .updateAttributes('inlineLink', attributes)
            .setMeta('preventAutolink', true)
            .run();
        },
      unsetInlineLink:
        () =>
        ({ chain }) => {
          return chain().unsetMark('inlineLink').run();
        },
    };
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'a',
      {
        ...mergeAttributes(this.options.HTMLAttributes, HTMLAttributes),
        class: 'tiptap-inline-link',
      },
      ['span', { class: 'inline-link__text' }, 0],
    ];
  },

  addMarkView() {
    return ReactMarkViewRenderer(InlineLinkMark);
  },
});
