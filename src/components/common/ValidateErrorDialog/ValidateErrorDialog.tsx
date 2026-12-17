import { ErrorDetail } from '@magiarium/structure';
import React from 'react';
import { BsBoxArrowUpRight } from 'react-icons/bs';
import { Dialog } from '../Dialog';
import { MagiariumButton } from '../MagiariumButton';
import styles from './ValidateErrorDialog.module.scss';

export const ValidateErrorDialog = ({
  errorDetails,
  isOpen,
  onClose,
}: {
  errorDetails: ErrorDetail[];
  isOpen: boolean;
  onClose: () => void;
}) => {
  const groupedErrors = errorDetails.reduce<Record<string, ErrorDetail[]>>(
    (groups, errorDetail) => {
      const parts = errorDetail.field.split('.');
      const parentPath = parts.slice(0, -1).join('.');

      if (!groups[parentPath]) {
        groups[parentPath] = [];
      }

      groups[parentPath].push(errorDetail);

      return groups;
    },
    {}
  );

  return (
    <Dialog
      className={styles['validate-error-dialog']}
      isOpen={isOpen}
      title={'バリデートエラー通知ダイアログ'}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <div className={styles['validate-error-dialog__message']}>
        <p>バリデート処理に失敗しました。</p>
        <p>入力内容を再度チェックしてください。</p>
      </div>
      {errorDetails.length !== 0 && (
        <>
          <div className={styles['error-caption']}>
            バリデートエラー詳細
            <button
              onClick={() => {
                openErrorDetailsInNewTab(errorDetails);
              }}
              aria-label="別タブで開く"
              title="別タブで開く"
            >
              <BsBoxArrowUpRight />
            </button>
          </div>
          <table>
            <thead>
              <tr>
                <th>フィールド名</th>
                <th>エラー原因</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(groupedErrors).map(([parentPath, errors]) => {
                return (
                  <React.Fragment key={parentPath}>
                    <tr>
                      <td colSpan={2}>
                        <details>
                          <summary>
                            {parentPath}
                            <span> ({errors.length})</span>
                          </summary>

                          <table>
                            <tbody>
                              {errors.map((error, index) => (
                                <tr key={index}>
                                  <td>{error.field}</td>
                                  <td>{error.issue}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </details>
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </>
      )}
      <div className={styles['validate-error-dialog__footer']}>
        <MagiariumButton onClick={onClose}>閉じる</MagiariumButton>
      </div>
    </Dialog>
  );
};

const escapeHtml = (value: string) => {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[char];
  });
};
const openErrorDetailsInNewTab = (errorDetails: ErrorDetail[]) => {
  // 親パスごとにグルーピング
  const groupedErrors = errorDetails.reduce<Record<string, ErrorDetail[]>>(
    (groups, error) => {
      const parts = error.field.split('.');
      const parentPath = parts.slice(0, -1).join('.');

      if (!groups[parentPath]) {
        groups[parentPath] = [];
      }

      groups[parentPath].push(error);

      return groups;
    },
    {}
  );

  const rows = Object.entries(groupedErrors)
    .map(([parentPath, errors]) => {
      const detailsRows = errors
        .map(
          (error) => `
            <tr>
              <td>${escapeHtml(error.field)}</td>
              <td>${escapeHtml(error.issue)}</td>
            </tr>
          `
        )
        .join('');

      return `
        <tr>
          <td colspan="2">
            <details>
              <summary>
                ${escapeHtml(parentPath)}
                <span class="count">(${errors.length}件)</span>
              </summary>
              <table>
                <thead>
                  <tr>
                    <th>フィールド名</th>
                    <th>エラー原因</th>
                  </tr>
                </thead>
                <tbody>
                  ${detailsRows}
                </tbody>
              </table>
            </details>
          </td>
        </tr>
      `;
    })
    .join('');

  const html = `
    <!DOCTYPE html>
    <html lang="ja">
      <head>
        <meta charset="UTF-8" />
        <title>バリデートエラー詳細</title>
        <style>
          body {
            font-family: sans-serif;
            padding: 24px;
            color: #333;
          }

          h1 {
            font-size: 20px;
          }

          table {
            width: 100%;
            border-collapse: collapse;
          }

          th, td {
            border: 1px solid #ccc;
            padding: 12px;
            text-align: left;
            overflow-wrap: anywhere;
          }

          th {
            background: #f5f5f5;
          }

          summary {
            cursor: pointer;
            font-weight: bold;
            padding: 8px;
          }

          summary:hover {
            background: #f5f5f5;
          }

          details table {
            margin-top: 8px;
          }

          .count {
            color: #666;
            font-size: 13px;
            font-weight: normal;
            margin-left: 8px;
          }
        </style>
      </head>
      <body>
        <h1>バリデートエラー詳細</h1>
        <p>エラー件数：${errorDetails.length}件</p>

        <table>
          <thead>
            <tr>
              <th>フィールド階層</th>
              <th>詳細</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </body>
    </html>
  `;

  // BlobからHTMLページを生成
  const blob = new Blob([html], {
    type: 'text/html;charset=UTF-8',
  });

  const url = URL.createObjectURL(blob);

  const newWindow = window.open(url, '_blank');

  if (!newWindow) {
    URL.revokeObjectURL(url);
    alert('別タブを開けませんでした。ポップアップブロックを確認してください。');
    return;
  }

  // ページ読み込み後にURLを解放
  newWindow.addEventListener(
    'load',
    () => {
      URL.revokeObjectURL(url);
    },
    { once: true }
  );
};
