'use client';
import { MagiariumImage } from '@/components/common/MagiariumImage';
import { AnimationControllerId } from '@/libs/animation';
import classNames from 'classnames';
import { ReactNode, useState } from 'react';
import { Rnd } from 'react-rnd';
import { useSideAssistantInteraction, useSideAsssistant } from '../../hooks';
import { SideAssistantConfig } from '../../type';
import { Speech } from '../Speech';
import styles from './SideAssistant.module.scss';

/**
 * サイドアシスタント
 */
export const SideAssistant = ({
  config,
  animationControllerId,
}: {
  config: SideAssistantConfig;
  animationControllerId: AnimationControllerId;
}): ReactNode => {
  const { sideAssistant } = useSideAsssistant();
  const [isImageLoading, setIsImageLoading] = useState<boolean>(false);

  const {
    isHover,
    isDragging,
    currentCharacter,
    position,
    characterRef,
    handleDragStart,
    handleDrag,
    handleDragStop,
    handleClick,
    handleMouseMove,
  } = useSideAssistantInteraction(config);

  return (
    <Rnd
      className={classNames(
        styles['side-assistant'],
        isImageLoading && styles['side-assistant--hidden'] // ローディング中はCSSで非表示にする。
      )}
      position={position}
      size={{
        width: config.character.grab.size.width,
        height: config.character.grab.size.height,
      }}
      enableResizing={false}
      bounds="parent"
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragStop={handleDragStop}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
    >
      {!isImageLoading && (
        <div
          className={classNames(
            styles['side-assistant__speech'],
            isDragging && styles['side-assistant__speech--hidden'] // ドラッグ中は台詞を非表示にする。
          )}
        >
          <Speech
            tailPosition={config.speech.tailPosition}
            animationControllerId={animationControllerId}
          >
            {sideAssistant.speechContent}
          </Speech>
        </div>
      )}

      <div
        className={classNames(
          styles['side-assistant__character'],
          isHover && !isDragging && styles['side-assistant__character--hover'],
          isDragging && styles['side-assistant__character--grabbing']
        )}
      >
        <MagiariumImage
          ref={characterRef}
          src={currentCharacter.src}
          alt={currentCharacter.alt ?? 'サイドアシスタント'}
          width={currentCharacter.originalWidth}
          height={currentCharacter.originalHeight}
          onLoadingChange={(isLoading) => {
            setIsImageLoading(isLoading);
          }}
          loading="eager"
        />
      </div>
    </Rnd>
  );
};
