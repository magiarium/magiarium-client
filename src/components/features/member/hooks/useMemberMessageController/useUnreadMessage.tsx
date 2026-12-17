import { DateTimeString, MemberMessage } from '@magiarium/structure';

type UseUnreadMessageProps = {
  messages: MemberMessage[];
  prevAccessDateTime: DateTimeString | undefined;
};

export const useUnreadMessage = ({
  messages,
  prevAccessDateTime,
}: UseUnreadMessageProps) => {
  return messages.findIndex((message) => {
    if (!prevAccessDateTime) return false;

    return message.postAt > prevAccessDateTime;
  });
};
