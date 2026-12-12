import { BASE_DOMAIN, MAGIARIUM_RESOURCE_URL } from '@/constants';
import { JsonLdScript } from '@/features/json-ld/components/JsonLdScript';
import { MemberProfile } from '@magiarium/structure';
import type { Person, WithContext } from 'schema-dts';

export const MemberJsonLd = ({
  memberProfile,
}: {
  memberProfile: MemberProfile;
}) => {
  const schema: WithContext<Person> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BASE_DOMAIN}/member/#member-${memberProfile.memberId}`,
    name: memberProfile.name,
    description: memberProfile.selfIntroduction,
    image: `${MAGIARIUM_RESOURCE_URL}/${memberProfile.icon.src}`,
    ...(memberProfile.externalServices.length > 0 && {
      sameAs: memberProfile.externalServices.map((value) => value.href),
    }),
  };

  return <JsonLdScript schema={schema} />;
};
