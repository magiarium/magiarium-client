import { Speech } from '@/components/common/SpeechBubble';
import { Message } from '@magiarium/structure';
import { EditorContent, useEditor } from '@tiptap/react';
import { MESSAGE_EXTENSIONS } from '../../utils/extensions';
import styles from './SpeechMessage.module.scss';

export const SpeechMessage = ({ message }: { message: Message }) => {
  const editor = useEditor({
    immediatelyRender: true,
    extensions: MESSAGE_EXTENSIONS,
    content: message,
    editable: false,
    editorProps: {
      attributes: {
        class: 'memeber-message',
      },
    },
  });

  return (
    <Speech
      className={styles['member-message__speech']}
      width={300}
      tailPosition={{ x: -10, y: 25 }}
      heightRange={{ min: 50 }}
      tailRootWidth={10}
      stroke="#8f8f8f"
    >
      <EditorContent editor={editor} />
    </Speech>
  );
};
