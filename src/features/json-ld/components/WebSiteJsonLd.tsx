import { BASE_DOMAIN } from '@/constants';
import { JsonLdScript } from '@/features/json-ld/components/JsonLdScript';
import { WebSite, WithContext } from 'schema-dts';

export const WebSiteJsonLd = () => {
  const schema: WithContext<WebSite> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_DOMAIN}/#website`,
    url: BASE_DOMAIN,
    name: 'まぎありうむ',
  };

  return <JsonLdScript schema={schema} />;
};
