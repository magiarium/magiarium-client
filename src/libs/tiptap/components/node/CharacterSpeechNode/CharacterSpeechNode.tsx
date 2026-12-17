'use client';

import { ImageSelector } from '@/components/common/ImageSelector';
import { MagiariumImage } from '@/components/common/MagiariumImage';
import { Speech } from '@/components/common/SpeechBubble';
import { Node } from '@tiptap/pm/model';
import {
  Editor,
  NodeViewContent,
  NodeViewProps,
  NodeViewWrapper,
} from '@tiptap/react';
import classNames from 'classnames';
import { ReactNode, useState } from 'react';
import { CharcterSpeechConfig } from '../../extension';
import { Card, CardBody, CardItemGroup } from '../../ui-primitive/Card';
import { ColorSelector } from '../../ui-primitive/ColorSelector/ColorSelector';
import { Input } from '../../ui-primitive/Input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../../ui-primitive/Popover';
import styles from './CharacterSpeechNode.module.scss';

/**
 * キャラクタースピーチノードのプロパティ
 */
type CharacterSpeechNodeProps = NodeViewProps & {
  /** キャラクターアイコン設定 */
  characterSpeechConfig: CharcterSpeechConfig;
};

/**
 * キャラクタースピーチノード
 */
export const CharacterSpeechNode = ({
  editor,
  node,
  updateAttributes,
  characterSpeechConfig,
}: CharacterSpeechNodeProps): ReactNode => {
  const { characterPosition } = node.attrs;

  return (
    <NodeViewWrapper>
      <div className={classNames(styles['tiptap-character-speech'])}>
        <div
          className={classNames(
            styles['tiptap-character-speech__character-container'],
            characterPosition === 'right'
              ? styles['tiptap-character-speech__character-container--right']
              : styles['tiptap-character-speech__character-container--left']
          )}
        >
          <CharacterSpeechIcon
            editor={editor}
            node={node}
            updateAttributes={updateAttributes}
            characterSpeechConfig={characterSpeechConfig}
          />
          <CharacterSpeechName
            editor={editor}
            node={node}
            updateAttributes={updateAttributes}
          />
        </div>
        <Speech
          width={500}
          tailPosition={
            characterPosition === 'right'
              ? { x: 510, y: 50 }
              : { x: -10, y: 50 }
          }
          heightRange={{ min: 100 }}
          tailRootWidth={10}
          stroke={'#8f8f8f'}
        >
          <NodeViewContent
            className={styles['tiptap-character-speech__content']}
          />
        </Speech>
      </div>
    </NodeViewWrapper>
  );
};

/**
 * キャラクタースピーチアイコン
 */
const CharacterSpeechIcon = ({
  editor,
  node,
  updateAttributes,
  characterSpeechConfig,
}: {
  editor: Editor;
  node: Node;
  updateAttributes: (attributes: Record<string, any>) => void;
  characterSpeechConfig: CharcterSpeechConfig;
}) => {
  if (!editor.isEditable) {
    return (
      <MagiariumImage
        style={
          node.attrs.frameColor
            ? ({
                '--select-color': node.attrs.frameColor,
              } as React.CSSProperties)
            : undefined
        }
        className={classNames(
          styles['tiptap-character-speech__character-icon']
        )}
        src={
          node.attrs.characterIcon?.src ?? characterSpeechConfig.icon.defaultSrc
        }
        alt={'キャラクターアイコン'}
        width={characterSpeechConfig.icon.size.width}
        height={characterSpeechConfig.icon.size.height}
      />
    );
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <MagiariumImage
          style={
            node.attrs.frameColor
              ? ({
                  '--select-color': node.attrs.frameColor,
                } as React.CSSProperties)
              : undefined
          }
          className={classNames(
            styles['tiptap-character-speech__character-icon'],
            styles['tiptap-character-speech__character-icon--editable']
          )}
          src={
            node.attrs.characterIcon?.src ??
            characterSpeechConfig.icon.defaultSrc
          }
          alt={'キャラクターアイコン'}
          width={characterSpeechConfig.icon.size.width}
          height={characterSpeechConfig.icon.size.height}
        />
      </PopoverTrigger>
      <PopoverContent>
        <Card>
          <CardBody>
            <CardItemGroup
              className={styles['tiptap-character-speech__card-item-group']}
            >
              <ImageSelector
                selectorIconSize="2rem"
                templates={characterSpeechConfig.icon.templates}
                currentImageMetadata={node.attrs.characterIcon}
                onChange={(next) => {
                  updateAttributes({
                    characterIcon: {
                      ...next,
                      alt: 'キャラクターアイコン',
                    },
                  });
                }}
                customInput={{
                  canCustom: true,
                  clipSize: {
                    width: characterSpeechConfig.icon.size.width,
                    height: characterSpeechConfig.icon.size.height,
                  },
                }}
              />
            </CardItemGroup>
            <CardItemGroup
              className={styles['tiptap-character-speech__card-item-group']}
            >
              <ColorSelector
                currentColor={node.attrs.frameColor}
                colorSet={characterSpeechConfig.icon.frameColors}
                onSelect={(nextColor) => {
                  updateAttributes({
                    frameColor: nextColor,
                  });
                }}
                canCustom={true}
              />
            </CardItemGroup>
            <CardItemGroup
              className={styles['tiptap-character-speech__card-item-group']}
            >
              <label>
                キャラ配置:
                <select
                  className={
                    styles['tiptap-character-speech__select-character-side']
                  }
                  value={node.attrs.characterPosition}
                  onChange={(event) => {
                    updateAttributes({
                      characterPosition: event.target.value,
                    });
                  }}
                >
                  <option value="left">左サイド</option>
                  <option value="right">右サイド</option>
                </select>
              </label>
            </CardItemGroup>
          </CardBody>
        </Card>
      </PopoverContent>
    </Popover>
  );
};

/**
 * キャラクター名
 */
const CharacterSpeechName = ({
  editor,
  node,
  updateAttributes,
}: {
  editor: Editor;
  node: Node;
  updateAttributes: (attributes: Record<string, any>) => void;
}) => {
  if (!editor.isEditable) {
    <span className={styles['tiptap-character-speech__character-name']}>
      {node.attrs.characterName}
    </span>;
  }
  const [characterName, setCharacterName] = useState<string>(
    node.attrs.characterName ?? ''
  );

  return (
    <Input
      className={classNames(
        styles['tiptap-character-speech__character-name'],
        styles['tiptap-character-speech__character-name--editable']
      )}
      onChange={(event) => {
        setCharacterName(event.target.value);
      }}
      onBlur={() => {
        updateAttributes({
          characterName: characterName,
        });
      }}
      value={characterName}
    />
  );
};
