import { ImageMetadata } from '@magiarium/structure';
import { ImagePreview } from '../ImagePreview';
import { CustomInput, ImageSelector } from '../ImageSelector/ImageSelector';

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
    <div className="image-uploader__input-field">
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
