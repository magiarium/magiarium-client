import { BaseStore } from '@/utils/BaseStore';
import { extractObjectFieldValue } from '@/utils/extractor';

/** システム状態 */
export type SystemState = 'INITIAL' | 'LOCKED' | 'DEFAULT';

/**
 * システムマネージャークラス
 */
export class SystemManager extends BaseStore {
  private _systemState: SystemState = 'INITIAL';

  private _systemConfig: Record<string, unknown>;

  constructor(systemConfig: Record<string, unknown>) {
    super();
    this._systemConfig = systemConfig;
  }

  /**
   * システム状態更新処理
   *
   * @param systemState SystemState
   */
  setSystemState = (systemState: SystemState): void => {
    this._systemState = systemState;
    this._notify();
  };

  /**
   *  システム状態取得処理
   *
   * @returns SystemState
   */
  getSystemState = (): SystemState => {
    return this._systemState;
  };

  /**
   * システム設定取得処理
   * @param path パス
   * @returns システム設定
   */
  getSystemConfig = <T = Record<string, unknown>>(path?: string): T => {
    if (path) {
      return extractObjectFieldValue<T>({
        object: this._systemConfig,
        path: path,
      });
    }
    return this._systemConfig as T;
  };
}
