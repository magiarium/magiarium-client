import { JsonLdScript } from '@/components/common/JsonLdScript/JsonLdScript';
import { BASE_DOMAIN } from '@/constants';
import { WebPage, WithContext } from 'schema-dts';

export const MemberPageJsonLd = () => {
  const schema: WithContext<WebPage> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_DOMAIN}/member/#webpage`,
    url: BASE_DOMAIN,
    name: 'メンバー紹介ページ',
    description: 'このウェブページを運営するメンバーを確認することができます。',
    inLanguage: 'ja',
    isPartOf: {
      '@id': `${BASE_DOMAIN}/#website`,
    },
  };

  return <JsonLdScript schema={schema} />;
};
