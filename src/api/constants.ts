import {
  CustomError,
  DeleteDraftItemDataRequest,
  DeleteDraftItemDataResult,
  GetDraftItemDataRequest,
  GetDraftItemDataResult,
  GetMembersRequest,
  GetMembersResult,
  GetPublicItemDataRequest,
  GetPublicItemDataResult,
  GetPublicItemMetadataListRequest,
  GetPublicItemMetadataListResult,
  PostMemberMessageRequest,
  PostMemberMessageResult,
  PublishDraftItemDataRequest,
  PublishDraftItemDataResult,
  PutMemberProfileRequest,
  PutMemberProfileResult,
  SaveDraftItemDataRequest,
  SaveDraftItemDataResult,
  SearchDraftItemMetadataListRequest,
  SearchDraftItemMetadataListResult,
  SearchMemberMessageRequest,
  SearchMemberMessageResult,
  SearchPublicItemMetadataListRequest,
  SearchPublicItemMetadataListResult,
} from '@magiarium/structure';

/**
 * コンテンツAPI定義の型
 */
type ContentApiDefineType = {
  label: string;
  path: string;
  method: 'GET' | 'PUT' | 'POST' | 'DELETE';
  headers: HeadersInit;
  isAuth: boolean;
};

/**
 * コンテンツAPI定義
 */
export const COTENT_API_DEFINES: Record<string, ContentApiDefineType> = {
  SearchDraftItemMetadataList: {
    label: '下書きアイテムメタデータ検索',
    path: '/item/{itemType}/draft/search',
    method: 'GET',
    headers: {},
    isAuth: true,
  },
  GetPublicItemMetadataList: {
    label: '公開アイテムメタデータ一覧取得',
    path: '/item/{itemType}/public',
    method: 'GET',
    headers: {},
    isAuth: false,
  },
  SearchPublicItemMetadataList: {
    label: '公開メタデータ検索処理',
    path: '/item/{itemType}/public/search',
    method: 'GET',
    headers: {},
    isAuth: false,
  },
  GetDraftItemData: {
    label: '下書きアイテムデータ取得',
    path: '/item/{itemType}/draft/{itemId}',
    method: 'GET',
    headers: {},
    isAuth: true,
  },
  GetPublicItemData: {
    label: '公開アイテムデータ取得',
    path: '/item/{itemType}/public/{itemId}',
    method: 'GET',
    headers: {},
    isAuth: false,
  },
  SaveDraftItemData: {
    label: '下書きアイテムデータ保存',
    path: '/item/{itemType}/draft/{itemId}',
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    isAuth: true,
  },
  PublishDraftItemData: {
    label: '下書きアイテムデータ公開',
    path: '/item/{itemType}/public/{itemId}',
    method: 'POST',
    headers: {},
    isAuth: true,
  },
  DeleteDraftItemData: {
    label: '下書きデータ削除',
    path: '/item/{itemType}/draft/{itemId}',
    method: 'DELETE',
    headers: {},
    isAuth: true,
  },
  GetMembers: {
    label: 'メンバー取得',
    path: '/member',
    method: 'GET',
    headers: {},
    isAuth: true,
  },
  SearchMemberMessage: {
    label: 'メンバーメッセージ検索',
    path: '/member/{memberId}/message/search',
    method: 'GET',
    headers: {},
    isAuth: true,
  },
  PutMemberProfile: {
    label: 'メンバープロフィール登録',
    path: '/member/{memberId}/profile',
    method: 'PUT',
    headers: {},
    isAuth: true,
  },
  PostMemberMessage: {
    label: 'メンバーメッセージ投稿',
    path: '/member/{memberId}/message',
    method: 'POST',
    headers: {},
    isAuth: true,
  },
} as const;

/**
 * コンテンツAPI（リクエスト&リザルト）用の型定義
 */
type ContentApiTypes = {
  SearchDraftItemMetadataList: {
    Request: SearchDraftItemMetadataListRequest;
    Result: SearchDraftItemMetadataListResult;
  };

  GetPublicItemMetadataList: {
    Request: GetPublicItemMetadataListRequest;
    Result: GetPublicItemMetadataListResult;
  };

  SearchPublicItemMetadataList: {
    Request: SearchPublicItemMetadataListRequest;
    Result: SearchPublicItemMetadataListResult;
  };

  GetDraftItemData: {
    Request: GetDraftItemDataRequest;
    Result: GetDraftItemDataResult;
  };

  GetPublicItemData: {
    Request: GetPublicItemDataRequest;
    Result: GetPublicItemDataResult;
  };

  SaveDraftItemData: {
    Request: SaveDraftItemDataRequest;
    Result: SaveDraftItemDataResult;
  };

  PublishDraftItemData: {
    Request: PublishDraftItemDataRequest;
    Result: PublishDraftItemDataResult;
  };

  DeleteDraftItemData: {
    Request: DeleteDraftItemDataRequest;
    Result: DeleteDraftItemDataResult;
  };

  GetMembers: {
    Request: GetMembersRequest;
    Result: GetMembersResult;
  };

  SearchMemberMessage: {
    Request: SearchMemberMessageRequest;
    Result: SearchMemberMessageResult;
  };

  PutMemberProfile: {
    Request: PutMemberProfileRequest;
    Result: PutMemberProfileResult;
  };

  PostMemberMessage: {
    Request: PostMemberMessageRequest;
    Result: PostMemberMessageResult;
  };
};

/**
 * コンテンツAPI名型定義
 */
export type ContentApiName = keyof typeof COTENT_API_DEFINES &
  keyof ContentApiTypes;

/**
 * コンテンツAPIリクエスト型定義
 */
export type ContentApiRequest<T extends ContentApiName> =
  ContentApiTypes[T]['Request'];

/**コンテンツAPIリザルト型定義
 *
 */
export type ContentApiResult<T extends ContentApiName> =
  ContentApiTypes[T]['Result'];

/**
 * コンテンツAPIインターフェース
 */
export type ContentApiInterface<T extends ContentApiName = ContentApiName> = {
  // コンテンツAPIリクエスト
  ContentApiRequest: ContentApiRequest<T>;
  // コンテンツAPI結果
  ContentApiResult: ContentApiResult<T>;
  // コンテンツAPIレスポンス
  ContentApiResponse: ContentApiResponse<T>;
  // カスタムエラー
  CustomError: CustomError<ContentApiResult<T>>;
};

/**
 * APIレスポンス
 */
type ContentApiResponse<T extends ContentApiName = ContentApiName> = {
  /** ステータスコード */
  statusCode: number;
  /** レスポンスボディ */
  body: ContentApiResult<T>;
};
