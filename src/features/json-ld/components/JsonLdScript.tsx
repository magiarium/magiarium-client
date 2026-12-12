import { ReactElement } from 'react';
import { Thing, WithContext } from 'schema-dts';

export const JsonLdScript = ({
  schema,
}: {
  schema: WithContext<Thing>;
}): ReactElement => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  );
};
