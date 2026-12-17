import { fetchMagiariumApi } from '@/api/utils/fetchMagiariumApi';
import { LoadingCircle } from '@/components/common/LoadingCircle';
import {
  Button,
  ImageUploadButton,
  LinkCardButton,
  YoutubePopover,
} from '@/libs/tiptap';
import { MemberInfo, validateMemberMessage } from '@magiarium/structure';
import { EditorContent, useEditor } from '@tiptap/react';
import { Popover } from 'radix-ui';
import { useState } from 'react';
import { BsPlus } from 'react-icons/bs';
import { toast } from 'react-toastify';
import { MESSAGE_EXTENSIONS } from '../../utils/extensions';
import { uploadMemberMessageResources } from '../../utils/uploadMemberMessageResources';
import { MemberMessageContextMenu } from './ContextMenu';
import styles from './MemberMessageInput.module.scss';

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
            className={styles['member-message-input__side-button']}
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
          <div className={styles['member-message-input__popover-content']}>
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
          className={styles['member-message-input__editor']}
        />
      </MemberMessageContextMenu>
      <Button
        className={styles['member-message-input__submit-button']}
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
            toast('メッセージのリソースアップロードに失敗しました。', {
              type: 'error',
            });
            setIsLoading(false);
            return;
          }

          const validateResult = validateMemberMessage(
            uploadMessageResourceResult.data
          );
          if (!validateResult.success) {
            toast('バリデートに失敗しました。', {
              type: 'error',
            });
            setIsLoading(false);
            return;
          }

          const result = await fetchMagiariumApi('PostMemberMessage', {
            params: {
              memberId: memberInfo.memberId,
            },
            body: uploadMessageResourceResult.data,
          });
          if (!result.success) {
            toast('メッセージ投稿に失敗しました。', {
              type: 'error',
            });
            setIsLoading(false);
            return;
          }
          toast('メッセージ投稿に成功しました。', {
            type: 'success',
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
