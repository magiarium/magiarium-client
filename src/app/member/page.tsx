import { fetchContentApi } from '@/features/api/libs/fetchContentApi';
import { WindowFrame } from '@/features/desktop/components/WindowFrame';
import { MemberPageJsonLd } from '@/features/json-ld/components/MemberPageJsonLd';
import { Member } from '@/features/member/components/Member/Member';
import { cookies } from 'next/headers';

const MemberListPage = async () => {
  const cookieStore = await cookies();
  const prevAccessDateTimeCookie = cookieStore.get('prev_access_date_time');
  const getMembersResult = await fetchContentApi('GetMembers', {
    query: {
      prevAccessDateTime:
        prevAccessDateTimeCookie && JSON.parse(prevAccessDateTimeCookie.value),
    },
  });
  return (
    <>
      <MemberPageJsonLd />
      <WindowFrame id="member" title="メンバー一覧" href={'/member'}>
        {getMembersResult.success ? (
          <Member members={getMembersResult.data} />
        ) : getMembersResult.error.type === 'NOT_FOUND' ? (
          <Member members={[]} />
        ) : (
          <div>メンバーの取得に失敗しました。</div>
        )}
      </WindowFrame>
    </>
  );
};

export default MemberListPage;
