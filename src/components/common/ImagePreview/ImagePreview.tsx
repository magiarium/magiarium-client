import { useWindowController } from '@/libs/virtual-desktop';
import { WindowControllerId } from '@/libs/virtual-desktop/type';
import { INITIAL_IMAGE_METADATA } from '@/utils/constants';
import { ImageMetadata } from '@magiarium/structure';
import { MagiariumImage } from '../MagiariumImage';
import styles from './ImagePreview.module.scss';

export const ImagePreview = ({
  currentImageMetadata,
  onChange,
}: {
  currentImageMetadata: ImageMetadata;
  onChange: (next: ImageMetadata) => void;
}) => {
  const { createWindowController } = useWindowController();

  return (
    <div className={styles['image-preview']}>
      <button
        type="button"
        onClick={() => {
          createWindowController({
            id: `preview_image_${currentImageMetadata.src.replace('/', '-')}` as WindowControllerId,
            title: `"${currentImageMetadata.src}"プレビュー`,
            children: (
              <MagiariumImage
                src={currentImageMetadata.src}
                alt="プレビュー"
                width={currentImageMetadata.originalWidth}
                height={currentImageMetadata.originalHeight}
              />
            ),
          });
        }}
      >
        <MagiariumImage
          className={styles['image-preview__image']}
          src={currentImageMetadata.src}
          alt="プレビュー"
          width={currentImageMetadata.originalWidth}
          height={currentImageMetadata.originalHeight}
        />
      </button>

      <div className={styles['image-preview__input-field']}>
        <label title="代替テキスト">
          代替テキスト
          <input
            type="text"
            value={currentImageMetadata.alt ?? ''}
            onChange={(event) => {
              onChange({
                ...currentImageMetadata,
                alt: event.target.value,
              });
            }}
          />
        </label>
      </div>

      <div className={styles['image-preview__input-field']}>
        <label title="タイトル">
          タイトル
          <input
            type="text"
            value={currentImageMetadata.title ?? ''}
            onChange={(event) => {
              onChange({
                ...currentImageMetadata,
                title: event.target.value,
              });
            }}
          />
        </label>
      </div>

      <button
        className={styles['image-preview__delete-button']}
        type="button"
        onClick={() => onChange(INITIAL_IMAGE_METADATA)}
      >
        画像を削除
      </button>
    </div>
  );
};
