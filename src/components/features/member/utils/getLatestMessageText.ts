import { MemberMessage } from '@magiarium/structure';

export const getLatestMessageText = (
  message: MemberMessage | undefined
): string => {
  if (!message) return '';

  return (message.content.content ?? [])
    .map((node) => {
      switch (node.type) {
        case 'paragraph':
          return node.content
            ?.map((item) => {
              if (item.type === 'text') {
                return item.text;
              }
              return '';
            })
            .join('');

        case 'imageFigure':
          return '画像が共有されました';

        case 'linkCard':
          return 'リンクが共有されました';

        case 'youtubeFigure':
          return 'YouTube動画が共有されました';

        default:
          return '';
      }
    })
    .filter(Boolean)
    .join(' ');
};
