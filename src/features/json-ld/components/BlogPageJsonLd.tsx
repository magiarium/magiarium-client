import { BASE_DOMAIN } from '@/constants';
import { SearchResultsPage, WithContext } from 'schema-dts';
import { JsonLdScript } from './JsonLdScript';

export const BlogPageJsonLd = () => {
  const schema: WithContext<SearchResultsPage> = {
    '@context': 'https://schema.org',
    '@type': 'SearchResultsPage',
    '@id': `${BASE_DOMAIN}/blog/#webpage`,
    url: BASE_DOMAIN,
    name: 'ブログ記事一覧ページ',
    description: 'ブログ記事の一覧ページです。',
    inLanguage: 'ja',
    isPartOf: {
      '@id': `${BASE_DOMAIN}/#website`,
    },
  };

  return <JsonLdScript schema={schema} />;
};
