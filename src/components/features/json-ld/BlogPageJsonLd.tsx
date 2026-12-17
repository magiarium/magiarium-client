import { JsonLdScript } from '@/components/common/JsonLdScript/JsonLdScript';
import { BASE_DOMAIN } from '@/constants';
import { WebPage, WithContext } from 'schema-dts';

export const BlogPageJsonLd = () => {
  const schema: WithContext<WebPage> = {
    '@context': 'https://schema.org',
    '@type': 'SearchResultsPage',
    '@id': `${BASE_DOMAIN}/blog/#webpage`,
    url: `${BASE_DOMAIN}`,
    name: 'ブログ記事一覧ページ',
    description: 'ブログ記事の一覧ページです。',
    inLanguage: 'ja',
    isPartOf: {
      '@id': `${BASE_DOMAIN}/#website`,
    },
  };

  return <JsonLdScript schema={schema} />;
};
