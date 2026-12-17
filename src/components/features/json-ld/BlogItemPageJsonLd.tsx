import { JsonLdScript } from '@/components/common/JsonLdScript/JsonLdScript';
import { BASE_DOMAIN } from '@/constants';
import {
  convertDateTimeString,
  DATE_TIME_FORMAT,
  ItemMetadata,
} from '@magiarium/structure';
import { WebPage, WithContext } from 'schema-dts';

export const BlogItemPageJsonLd = ({
  itemMetadata,
}: {
  itemMetadata: ItemMetadata;
}) => {
  const schema: WithContext<WebPage> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_DOMAIN}/blog/${itemMetadata.itemId}/#webpage`,
    url: `${BASE_DOMAIN}`,
    headline: itemMetadata.title,
    name: itemMetadata.title,
    description: itemMetadata.description,
    author: itemMetadata.author,
    publisher: '9dryavka',
    datePublished: convertDateTimeString({
      dateTimeString: itemMetadata.publishedAt,
      format: DATE_TIME_FORMAT.ISO8601,
    }),
    dateModified: convertDateTimeString({
      dateTimeString: itemMetadata.updatedAt,
      format: DATE_TIME_FORMAT.ISO8601,
    }),
    inLanguage: 'ja',
    isPartOf: {
      '@id': `${BASE_DOMAIN}/#website`,
    },
  };

  return <JsonLdScript schema={schema} />;
};
