import { JsonLdScript } from '@/components/common/JsonLdScript/JsonLdScript';
import { BASE_DOMAIN } from '@/constants';
import { MemberProfile } from '@magiarium/structure';
import type { ItemList, WithContext } from 'schema-dts';

export const MemberListJsonLd = ({
  memberList,
}: {
  memberList: MemberProfile[];
}) => {
  const schema: WithContext<ItemList> = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${BASE_DOMAIN}/member/#member-list`,
    name: 'メンバー一覧',
    itemListElement: memberList.map((memberInfo, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@id': `${BASE_DOMAIN}/member/#member-${memberInfo.memberId}`,
      },
    })),
  };

  return <JsonLdScript schema={schema} />;
};
