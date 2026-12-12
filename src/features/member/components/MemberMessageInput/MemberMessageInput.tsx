import { LoadingCircle } from '@/common/components/LoadingCircle';
import { fetchContentApi } from '@/features/api/libs/fetchContentApi';
import { useNotice } from '@/features/app-controller/hooks/useNotice';
import { Button } from '@/features/tiptap/components/ui-primitive/Button';
import { ImageUploadButton } from '@/features/tiptap/components/ui/ImageUploadButton';
import { LinkCardButton } from '@/features/tiptap/components/ui/LinkCardButton';
import { YoutubePopover } from '@/features/tiptap/components/ui/YoutubePopover';
import { MemberInfo, validateMemberMessage } from '@magiarium/structure';
import { EditorContent, useEditor } from '@tiptap/react';
import { Popover } from 'radix-ui';
import { useState } from 'react';
import { BsPlus } from 'react-icons/bs';
import { MESSAGE_EXTENSIONS } from '../../libs/extensions';
import { uploadMemberMessageResources } from '../../libs/uploadMemberMessageResources';
import { MemberMessageContextMenu } from './ContextMenu';
import './MemberMessageInput.scss';

export const MemberMessageInput = ({
  memberInfo,
}: {
  memberInfo: MemberInfo;
}) => {
  const editor = useEditor({
    immediatelyRender: true,
    extensions: MESSAGE_EXTENSIONS,
    content: { type: 'doc', content: [{ type: 'paragraph' }] },
    editable: true,
    editorProps: {
      attributes: {
        class: 'memeber-message',
      },
    },
  });
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { setNotice } = useNotice();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  return (
    <div className="member-message-input">
      <Popover.Root
        open={isOpen}
        onOpenChange={(nextOpen) => {
          setIsOpen(nextOpen);

          if (!nextOpen) {
            // DropdownMenuなどを階層的に利用した場合、下記が残ってしまうので明示的に削除
            requestAnimationFrame(() => {
              document.body.style.removeProperty('pointer-events');
            });
          }
        }}
      >
        <Popover.Trigger asChild>
          <Button
            className="member-message-input__side-button"
            type="button"
            role="button"
            tooltip="コンテンツ追加"
            variant="ghost"
            onClick={() => {
              setIsOpen(true);
            }}
          >
            <BsPlus />
          </Button>
        </Popover.Trigger>
        <Popover.Content>
          <div className="member-message-input__popover-content">
            <ImageUploadButton editor={editor} text={`画像追加`} />
            <LinkCardButton editor={editor} text={'リンクカード追加'} />
            <YoutubePopover
              editor={editor}
              text={'Youtube動画追加'}
              modal={true}
            />
          </div>
        </Popover.Content>
      </Popover.Root>
      <MemberMessageContextMenu editor={editor}>
        <EditorContent
          editor={editor}
          className="member-message-input__editor"
        />
      </MemberMessageContextMenu>
      <Button
        className="member-message-input__submit-button"
        disabled={isLoading}
        onClick={async () => {
          setIsLoading(true);
          const message = editor.getJSON();
          const uploadMessageResourceResult =
            await uploadMemberMessageResources({
              memberId: memberInfo.memberId,
              message,
            });
          if (!uploadMessageResourceResult.success) {
            setNotice({
              type: 'ALERT',
              title: 'メッセージ投稿',
              children: <>メッセージのリソースアップロードに失敗しました。</>,
            });
            setIsLoading(false);
            return;
          }

          const validateResult = validateMemberMessage(
            uploadMessageResourceResult.data
          );
          if (!validateResult.success) {
            setNotice({
              type: 'ALERT',
              title: 'メッセージ投稿',
              children: <>バリデートに失敗しました。</>,
            });
            setIsLoading(false);
            return;
          }

          const result = await fetchContentApi('PostMemberMessage', {
            params: {
              memberId: memberInfo.memberId,
            },
            body: uploadMessageResourceResult.data,
          });
          if (!result.success) {
            setNotice({
              type: 'ALERT',
              title: 'メッセージ投稿',
              children: <>メッセージ投稿に失敗しました。</>,
            });
            setIsLoading(false);
            return;
          }
          setNotice({
            type: 'DEFAULT',
            title: 'メッセージ投稿',
            children: <>メッセージ投稿に成功しました。</>,
          });
          editor.commands.clearContent();
          setIsLoading(false);
        }}
      >
        {isLoading ? (
          <>
            <LoadingCircle />
          </>
        ) : (
          <>送信</>
        )}
      </Button>
    </div>
  );
};
