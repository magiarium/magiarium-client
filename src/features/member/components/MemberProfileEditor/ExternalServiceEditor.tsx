import { TEMPLATE_SERVICE_ICONS } from '@/common/constants';
import { ImageSelectorWithPreview } from '@/features/image/components/ImageSelectorWithPreview';
import { ExternalService } from '@magiarium/structure';
import { ReactNode } from 'react';
import './ExternalServiceEditor.scss';

export const ExternalServiceEditor = ({
  value,
  onChange,
}: {
  value: ExternalService;
  onChange: (next: ExternalService) => void;
}): ReactNode => {
  return (
    <div className="external-service-editor">
      <div className="external-service-editor__field">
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

      <div className="external-service-editor__field">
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

      <div className="external-service-editor__field">
        外部サービスアイコン
        <ImageSelectorWithPreview
          currentImageMetadata={value.icon}
          templates={TEMPLATE_SERVICE_ICONS}
          onChange={(next) => {
            onChange({
              ...value,
              icon: next,
            });
          }}
          customInput={{
            canCustom: true,
            clipSize: { width: 32, height: 32 },
          }}
          selectorIconSize="32px"
        />
      </div>
    </div>
  );
};
