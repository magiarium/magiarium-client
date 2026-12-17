import { JsonLdScript } from '@/components/common/JsonLdScript/JsonLdScript';
import { BASE_DOMAIN } from '@/constants';
import { convertDateTimeString, ItemData } from '@magiarium/structure';
import { BlogPosting, WithContext } from 'schema-dts';

export const BlogItemJsonLd = ({ itemData }: { itemData: ItemData }) => {
  const schema: WithContext<BlogPosting> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${BASE_DOMAIN}/blog/${itemData.itemId}/#article`,
    headline: itemData.title,
    image: itemData.ogpImage.src,
    author: {
      '@type': 'Person',
      name: '9dryavka',
    },
    publisher: {
      '@type': 'Person',
      name: '9dryavka',
    },
    datePublished: convertDateTimeString({
      dateTimeString: itemData.publishedAt,
      format: 'iso8601',
    }),
    dateModified: convertDateTimeString({
      dateTimeString: itemData.updatedAt,
      format: 'iso8601',
    }),
    description: itemData.description,
    isPartOf: {
      '@id': `${BASE_DOMAIN}/blog/#webpage`,
    },
  };

  return <JsonLdScript schema={schema} />;
};
