import { Coordinates, Size } from '@/types';
import { ImageMetadata } from '@magiarium/structure';

/**
 * サイドアシスタント設定
 */
export type SideAssistantConfig = {
  character: {
    default: {
      image: ImageMetadata;
      size: Size;
    };
    grab: {
      image: ImageMetadata;
      grabbingCursorPosition: Coordinates;
      size: Size;
    };
  };
  speech: {
    tailPosition: Coordinates;
    initialContent: string;
    content: string[];
  };
};
