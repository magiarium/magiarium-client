import { JsonLdScript } from '@/components/common/JsonLdScript/JsonLdScript';
import { BASE_DOMAIN } from '@/constants';
import { WebPage, WithContext } from 'schema-dts';

export const TopPageJsonLd = () => {
  const schema: WithContext<WebPage> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_DOMAIN}/#webpage`,
    url: BASE_DOMAIN,
    name: 'トップページ',
    description: 'まぎありうむのトップページです。',
    inLanguage: 'ja',
    isPartOf: {
      '@id': `${BASE_DOMAIN}/#website`,
    },
  };

  return <JsonLdScript schema={schema} />;
};
