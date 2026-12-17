import { ImageSelectorWithPreview } from '@/components/common/ImageSelectorWithPreview';
import { useSystemConfig } from '@/libs/system-manager/hooks/useSystemConfig';
import { ServiceIconConfig } from '@/types';
import { ExternalService } from '@magiarium/structure';
import { ReactNode } from 'react';
import styles from './ExternalServiceEditor.module.scss';

export const ExternalServiceEditor = ({
  value,
  onChange,
}: {
  value: ExternalService;
  onChange: (next: ExternalService) => void;
}): ReactNode => {
  const { getSystemConfig } = useSystemConfig();
  const config = getSystemConfig<ServiceIconConfig>('service-icon');

  return (
    <div className={styles['external-service-editor']}>
      <div className={styles['external-service-editor__field']}>
        <label>
          サービス名
          <input
            value={value.label}
            onChange={(e) => {
              onChange({
                ...value,
                label: e.target.value,
              });
            }}
            placeholder="サービス名"
          />
        </label>
      </div>

      <div className={styles['external-service-editor__field']}>
        <label>
          URL
          <input
            value={value.href}
            onChange={(e) => {
              onChange({
                ...value,
                href: e.target.value,
              });
            }}
            placeholder="URL"
          />
        </label>
      </div>

      <div className={styles['external-service-editor__field']}>
        外部サービスアイコン
        <ImageSelectorWithPreview
          currentImageMetadata={value.icon}
          templates={config.templates}
          onChange={(next) => {
            onChange({
              ...value,
              icon: next,
            });
          }}
          customInput={{
            canCustom: true,
            clipSize: config.size,
          }}
          selectorIconSize="32px"
        />
      </div>
    </div>
  );
};
