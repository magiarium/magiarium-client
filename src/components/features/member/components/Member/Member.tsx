'use client';
import { MemberInfo } from '@magiarium/structure';
import { Tabs } from 'radix-ui';
import { BsChatDots, BsPersonFill } from 'react-icons/bs';
import { MemberMessageList } from '../MemberMessageList/MemberMessageList';
import { MemberProfileList } from '../MemberProfileList/MemberProfileList';
import styles from './Member.module.scss';

export const Member = ({ members }: { members: MemberInfo[] }) => {
  return (
    <Tabs.Root defaultValue="member-profile" className={styles['member']}>
      <Tabs.List className={styles['member__tabs-list']}>
        <li>
          <Tabs.Trigger
            className={styles['member__tabs-trigger']}
            value="member-profile"
          >
            <BsPersonFill />
            <span className="sr-only">メンバー</span>
          </Tabs.Trigger>
        </li>
        <li>
          <Tabs.Trigger
            className={styles['member__tabs-trigger']}
            value="member-message"
          >
            <BsChatDots />
            <span className="sr-only">メッセージ</span>
          </Tabs.Trigger>
        </li>
      </Tabs.List>
      <div className={styles['member__tabs-content-wrapper']}>
        <Tabs.Content
          value="member-profile"
          className={styles['member__tabs-content']}
        >
          <MemberProfileList members={members} />
        </Tabs.Content>
        <Tabs.Content
          value="member-message"
          className={styles['member__tabs-content']}
        >
          <MemberMessageList members={members} />
        </Tabs.Content>
      </div>
    </Tabs.Root>
  );
};
