import { BASE_DOMAIN } from '@/constants';
import { ItemId } from '@magiarium/structure';
import { WebPage, WithContext } from 'schema-dts';
import { JsonLdScript } from './JsonLdScript';

export const BlogItemPageJsonLd = ({ itemId }: { itemId: ItemId }) => {
  const schema: WithContext<WebPage> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_DOMAIN}/blog/${itemId}/#webpage`,
    url: BASE_DOMAIN,
    name: 'ブログ記事ページ',
    description: '対象のブログ記事を提供するページです。',
    inLanguage: 'ja',
    isPartOf: {
      '@id': `${BASE_DOMAIN}/#website`,
    },
  };

  return <JsonLdScript schema={schema} />;
};
