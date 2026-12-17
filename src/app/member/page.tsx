import { fetchMagiariumApi } from '@/api/utils/fetchMagiariumApi';
import { MemberPageJsonLd } from '@/components/features/json-ld/MemberPageJsonLd';
import { Member } from '@/components/features/member/components/Member/Member';
import { VirtualDesktopWindowRegister } from '@/libs/virtual-desktop';

import { cookies } from 'next/headers';

const MemberListPage = async () => {
  const cookieStore = await cookies();
  const prevAccessDateTimeCookie = cookieStore.get('prev_access_date_time');
  const getMembersResult = await fetchMagiariumApi('GetMembers', {
    query: {
      prevAccessDateTime:
        prevAccessDateTimeCookie && JSON.parse(prevAccessDateTimeCookie.value),
    },
  });

  return (
    <>
      <MemberPageJsonLd />
      <VirtualDesktopWindowRegister
        id="member"
        title="メンバー一覧"
        href={'/member'}
      >
        {getMembersResult.success ? (
          <Member members={getMembersResult.data} />
        ) : getMembersResult.error.type === 'NOT_FOUND' ? (
          <Member members={[]} />
        ) : (
          <div>メンバーの取得に失敗しました。</div>
        )}
      </VirtualDesktopWindowRegister>
    </>
  );
};

export default MemberListPage;
