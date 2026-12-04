import { BASE_DOMAIN } from '@/constants';
import { WebPage, WithContext } from 'schema-dts';
import { JsonLdScript } from './JsonLdScript';

export const SigninPageJsonLd = () => {
  const schema: WithContext<WebPage> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_DOMAIN}/signin/#webpage`,
    url: `${BASE_DOMAIN}/signin`,
    name: 'サインイン',
    description: 'サインインページです。',
    inLanguage: 'ja',
    isPartOf: {
      '@id': `${BASE_DOMAIN}/#website`,
    },
  };

  return <JsonLdScript schema={schema} />;
};
