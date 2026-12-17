import { useAnimationController } from '@/libs/animation';
import { isOpaquePixel } from '@/libs/side-assistant/utils/isOpaquePixel';
import { Coordinates } from '@/types';
import { useEffect, useRef, useState } from 'react';
import { DraggableData } from 'react-rnd';
import { SIDE_ASSISTANT_SPEECH_ANIMATION_ID } from '../constants';
import { SideAssistantConfig } from '../type';
import { useSideAsssistant } from './useSideAssistant';

const SPEECH_MAX_HEIGHT = 75;
const PADDING = 10;
const TASKBAR_HEIGHT = 50;

/**
 * サイドアシスタントのインタラクション用のカスタムフック
 */
export const useSideAssistantInteraction = (props: SideAssistantConfig) => {
  const [isHover, setIsHover] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState<Coordinates>();
  const { setSpeechContent, sideAssistant } = useSideAsssistant();
  const { getAnimationControllerState, finishAnimationController } =
    useAnimationController();

  const dragStartPosition = useRef({ x: 0, y: 0 });
  const characterRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setPosition({
      x: window.innerWidth - props.character.grab.size.width,
      y:
        window.innerHeight -
        (props.character.grab.size.height *
          (props.character.default.image.originalHeight /
            props.character.default.image.originalWidth) +
          TASKBAR_HEIGHT),
    });
  }, []);

  /**
   * ドラッグ開始処理ハンドラー
   *
   * @param e マウスイベント
   */
  const handleDragStart = (e: MouseEvent): void => {
    if (
      !isOpaquePixel({
        img: characterRef.current,
        positionX: e.clientX,
        positionY: e.clientY,
      })
    ) {
      return;
    }

    dragStartPosition.current = {
      x: e.clientX,
      y: e.clientY,
    };

    setIsDragging(false);
  };

  /**
   * ドラッグ処理ハンドラー
   *
   * @param e マウスイベント
   * @param d ドラッグデータ
   */
  const handleDrag = (e: MouseEvent, d: DraggableData): void => {
    const dx = e.clientX - dragStartPosition.current.x;
    const dy = e.clientY - dragStartPosition.current.y;

    const distance = Math.sqrt(dx * dx + dy * dy);

    // 5px以上動いたらドラッグ開始
    if (!isDragging && distance >= 5) {
      setIsDragging(true);
      setPosition({
        x:
          e.clientX -
          props.character.grab.size.width *
            props.character.grab.grabbingCursorPosition.x,
        y:
          e.clientY -
          props.character.grab.size.height *
            props.character.grab.grabbingCursorPosition.y,
      });
    } else if (isDragging) {
      setPosition({
        x: d.x,
        y: d.y,
      });
    }
  };

  /**
   * ドラッグ停止処理ハンドラー
   *
   * @param e マウスイベント
   * @param d ドラッグデータ
   */
  const handleDragStop = (e: MouseEvent, d: DraggableData): void => {
    if (isDragging) {
      setPosition({
        x: Math.min(
          Math.max(d.x, PADDING),
          window.innerWidth - props.character.grab.size.width - PADDING
        ),
        y: Math.min(
          Math.max(d.y, SPEECH_MAX_HEIGHT),
          window.innerHeight -
            props.character.grab.size.height *
              (props.character.default.image.originalHeight /
                props.character.default.image.originalWidth) -
            (PADDING + TASKBAR_HEIGHT)
        ),
      });

      setIsDragging(false);
    }
  };

  /**
   * クリックハンドラー
   *
   * @param e マウスイベント
   */
  const handleClick = (e: MouseEvent): void => {
    if (
      isOpaquePixel({
        img: characterRef.current,
        positionX: e.clientX,
        positionY: e.clientY,
      })
    ) {
      const state = getAnimationControllerState(
        SIDE_ASSISTANT_SPEECH_ANIMATION_ID
      );
      if (state === 'RUNNING') {
        finishAnimationController(SIDE_ASSISTANT_SPEECH_ANIMATION_ID);
      } else {
        const availableSpeeches = props.speech.content.filter(
          (speech) => speech !== sideAssistant.speechContent
        );

        const randomSpeech =
          availableSpeeches[
            Math.floor(Math.random() * availableSpeeches.length)
          ];

        setSpeechContent(randomSpeech);
      }
    }
  };

  /**
   * マウス移動ハンドラー
   *
   * @param e マウスイベント
   */
  const handleMouseMove = (e: MouseEvent): void => {
    setIsHover(
      isOpaquePixel({
        img: characterRef.current,
        positionX: e.clientX,
        positionY: e.clientY,
      })
    );
  };

  const currentCharacter = isDragging
    ? props.character.grab.image
    : props.character.default.image;

  return {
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
  };
};
