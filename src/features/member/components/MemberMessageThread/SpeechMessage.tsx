import { Speech } from '@/common/components/SpeechBubble';
import { Message } from '@magiarium/structure';
import { EditorContent, useEditor } from '@tiptap/react';
import { MESSAGE_EXTENSIONS } from '../../libs/extensions';
import './SpeechMessage.scss';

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
      className="member-message__speech"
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
