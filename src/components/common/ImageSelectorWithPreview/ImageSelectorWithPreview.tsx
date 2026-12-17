import { ImageMetadata } from '@magiarium/structure';
import { ImagePreview } from '../ImagePreview';
import { CustomInput, ImageSelector } from '../ImageSelector';
import styles from './ImageSelectorWithPreview.module.scss';

export const ImageSelectorWithPreview = ({
  currentImageMetadata,
  onChange,
  templates,
  customInput,
  selectorIconSize,
}: {
  currentImageMetadata: ImageMetadata;
  onChange: (next: ImageMetadata) => void;
  templates: ImageMetadata[];
  customInput: CustomInput;
  selectorIconSize?: string;
}) => {
  return (
    <div className={styles['image-uploader__input-field']}>
      {currentImageMetadata.src ? (
        <ImagePreview
          currentImageMetadata={currentImageMetadata}
          onChange={onChange}
        />
      ) : (
        <ImageSelector
          currentImageMetadata={currentImageMetadata}
          templates={templates}
          onChange={onChange}
          customInput={customInput}
          selectorIconSize={selectorIconSize}
        />
      )}
    </div>
  );
};
