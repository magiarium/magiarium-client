import { BaseStore } from '@/common/libs/BaseStore';
import { fetchContentApi } from '@/features/api/libs/fetchContentApi';
import {
  DateTimeString,
  encodeLastEvaluatedKey,
  getNowDateTimeString,
  LastEvaluatedKey,
  MemberId,
  MemberInfo,
  MemberMessage,
  MESSAGE_ORDER_BY_TYPE,
  MessageOrderByType,
  SearchMemberMessageRequest,
} from '@magiarium/structure';
import Cookies from 'js-cookie';

// メッセージ取得モード
const FETCH_MODE = {
  INITIAL: 'INITIAL', // ① 初回アクセス
  NEW_MESSAGE: 'NEW_MESSAGE', // ② 未読メッセージあり
  NO_NEW_MESSAGE: 'NO_NEW_MESSAGE', // ③ 未読メッセージなし
} as const;
type FetchMode = (typeof FETCH_MODE)[keyof typeof FETCH_MODE];

// 交差オブザーバー種別
const INTERSECTION_OBSERVER_TYPE = {
  TOP: 'top',
  BOTTOM: 'bottom',
} as const;
type IntersectionObserverType =
  (typeof INTERSECTION_OBSERVER_TYPE)[keyof typeof INTERSECTION_OBSERVER_TYPE];

// APIリクエストごとのメッセージ取得件数
const MESSAGE_LIMIT = 10;

// ページネーション
type PaginationType = Record<
  (typeof INTERSECTION_OBSERVER_TYPE)['TOP' | 'BOTTOM'],
  LastEvaluatedKey | undefined
>;

export class MemberMessagesStore extends BaseStore {
  private _memberId: MemberId;

  private _messages: MemberMessage[] = [];

  private _isLoading: boolean = false;

  private _isInitialized: boolean = false;

  private _prevAccessDateTime: DateTimeString | undefined;

  private _pagination: PaginationType = {
    top: undefined,
    bottom: undefined,
  };

  private _fetchMode: FetchMode = FETCH_MODE['INITIAL'];

  constructor(memberInfo: MemberInfo) {
    super();
    // メンバーID
    this._memberId = memberInfo.memberId;
    // 取得モード判定
    // const prevAccessDateTime = Cookies.get('prev-access-date') as
    //   DateTimeString | undefined;
    const prevAccessDateTime = '20261210111103';
    this._prevAccessDateTime = prevAccessDateTime;
    if (!prevAccessDateTime) {
      // ① 初回アクセス
      this._fetchMode = FETCH_MODE.INITIAL;
    } else if (
      memberInfo.newMessageCount != null &&
      memberInfo.newMessageCount >= 1
    ) {
      // ② 未読メッセージあり
      this._fetchMode = FETCH_MODE.NEW_MESSAGE;
    } else {
      // ③ 未読メッセージなし、または件数なし
      this._fetchMode = FETCH_MODE.NO_NEW_MESSAGE;
    }
  }

  initialize = async () => {
    switch (this._fetchMode) {
      case 'INITIAL':
        // ① 降順取得
        await this._initializeFetchMessages('post_at_asc');
        break;
      case 'NEW_MESSAGE':
        // ② アクセス日時を基点に前後取得
        await Promise.all([
          this._initializeFetchMessages('post_at_desc'),
          this._initializeFetchMessages('post_at_asc'),
        ]);
        break;
      case 'NO_NEW_MESSAGE':
        // ③ 最新メッセージなし（降順）
        await this._initializeFetchMessages('post_at_desc');
        break;
    }

    this._isInitialized = true;
    Cookies.set('prev-access-date', getNowDateTimeString());
  };

  _initializeFetchMessages = async (orderBy: MessageOrderByType) => {
    const toDirection = orderBy === 'post_at_asc' ? 'bottom' : 'top';
    try {
      // APIクエリ
      const query: SearchMemberMessageRequest['query'] = {
        limit: MESSAGE_LIMIT,
        orderBy: orderBy,
        prevAccessDateTime:
          this._fetchMode === 'NEW_MESSAGE'
            ? this._prevAccessDateTime
            : undefined,
      };
      const apiResult = await fetchContentApi('SearchMemberMessage', {
        params: {
          memberId: this._memberId,
        },
        query,
      });

      if (!apiResult.success) {
        throw new Error('APIエラー');
      }

      const fetchedMessages: MemberMessage[] = apiResult.data.results ?? [];

      // メッセージ追加
      this._appendMessage(fetchedMessages, orderBy);

      // ページングキー更新
      this._pagination[toDirection] = apiResult.data.lastEvaluatedKey;
    } catch {
      // ページングキー更新
      this._pagination[toDirection] = undefined;
    } finally {
      this._notify();
    }
  };

  fetchMessages = async (toDirection: IntersectionObserverType) => {
    // 初期化の場合は処理をスキップ
    if (!this._isInitialized) {
      return;
    }

    // 既にAPI実行中の場合は処理しない
    if (this._isLoading) return;
    this._isLoading = true;

    // 追加取得可能なデータがない場合は処理しない
    if (!this._pagination[toDirection]) return;

    const orderBy =
      toDirection === INTERSECTION_OBSERVER_TYPE.BOTTOM
        ? MESSAGE_ORDER_BY_TYPE[1]
        : MESSAGE_ORDER_BY_TYPE[0];

    try {
      // APIクエリ
      const query: SearchMemberMessageRequest['query'] = {
        limit: MESSAGE_LIMIT,
        orderBy: orderBy,
        lastEvaluatedKey: this._pagination[toDirection]
          ? encodeLastEvaluatedKey(this._pagination[toDirection])
          : undefined,
      };
      const apiResult = await fetchContentApi('SearchMemberMessage', {
        params: {
          memberId: this._memberId,
        },
        query,
      });

      if (!apiResult.success) {
        throw new Error('APIエラー');
      }

      const fetchedMessages: MemberMessage[] = apiResult.data.results ?? [];

      // メッセージ追加
      this._appendMessage(fetchedMessages, orderBy);

      // ページングキー更新
      this._pagination[toDirection] = apiResult.data.lastEvaluatedKey;
    } catch {
      // ページングキー更新
      this._pagination[toDirection] = undefined;
    } finally {
      this._isLoading = false;
      this._notify();
    }
  };

  getFetchMode = () => {
    return this._fetchMode;
  };

  hasMore = (fetchType: IntersectionObserverType) => {
    // 初期化チェック(初期化前はfalse固定)
    if (!this._isInitialized) {
      return false;
    }

    switch (fetchType) {
      case 'bottom':
        return (
          this._fetchMode !== 'NO_NEW_MESSAGE' &&
          this._pagination.bottom !== undefined
        );
      case 'top':
        return this._pagination.top !== undefined;
    }
  };

  getIsLoading = () => {
    return this._isLoading;
  };

  getMessages = () => {
    return this._messages;
  };

  getPrevAccessDateTime = () => {
    return this._prevAccessDateTime;
  };

  _appendMessage = (
    fetchedMessages: MemberMessage[],
    orderBy: MessageOrderByType
  ) => {
    const existingIds = new Set(
      this._messages.map((message) => message.messageId)
    );

    const uniqueMessages = fetchedMessages.filter(
      (message) => !existingIds.has(message.messageId)
    );

    if (orderBy === 'post_at_desc') {
      this._messages = [...uniqueMessages.toReversed(), ...this._messages];
      return;
    } else {
      this._messages = [...this._messages, ...uniqueMessages];
    }
  };
}
