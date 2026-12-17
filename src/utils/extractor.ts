/**
 * オブジェクトから対象フィールドの値を取得する処理
 *
 * @param params.object 抽出対象オブジェクト
 * @param params.path 対象フィールドまでのパス(.区切り)
 * @returns 対象フィールドの値
 */
export const extractObjectFieldValue = <T = object>({
  object,
  path,
}: {
  object: Record<string, unknown>;
  path: string;
}): T => {
  const fields: string[] = path.split('.');

  return recursiveExtractor(object, fields);
};

/**
 * 対象フィールド値抽出用の再帰処理
 *
 * @param fields 対象フィールドまでのパス配列
 * @param object 抽出元オブジェクト
 * @param parentPath 親パス ※処理的には不要だが、エラーログ用に設定
 * @returns 対象フィールドから抽出した値
 */
const recursiveExtractor = <T = unknown>(
  object: unknown,
  fields: string[],
  parentPath = ''
): T => {
  if (fields.length === 0) {
    return object as T;
  }

  if (typeof object !== 'object' || object === null || Array.isArray(object)) {
    throw new Error(
      `抽出元がオブジェクト型ではありません。parentPath=[${parentPath}].`
    );
  }

  const [targetField, ...restFields] = fields;

  if (!Object.hasOwn(object, targetField)) {
    throw new Error(
      `対象フィールドが見つかりません。parentPath=[${parentPath}], field=[${targetField}].`
    );
  }

  return recursiveExtractor<T>(
    (object as Record<string, unknown>)[targetField],
    restFields,
    parentPath !== '' ? `${parentPath}.${targetField}` : targetField
  );
};
