import { JsonLdScript } from '@/components/common/JsonLdScript/JsonLdScript';
import { BASE_DOMAIN } from '@/constants';
import { WebSite, WithContext } from 'schema-dts';

export const WebsiteJsonLd = () => {
  const schema: WithContext<WebSite> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_DOMAIN}/#website`,
    url: `${BASE_DOMAIN}`,
    name: 'まぎありうむ',
  };

  return <JsonLdScript schema={schema} />;
};
