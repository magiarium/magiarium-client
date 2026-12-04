import { DateTimeString } from '@magiarium/structure';

type DateTimeFormat = 'iso8601' | 'date' | 'datetime';

/**
 * DateTimeStringを任意のformatに変換する処理
 */
export const convertDateTimeString = ({
  dateTimeString,
  format,
}: {
  dateTimeString: DateTimeString;
  format: DateTimeFormat;
}) => {
  const year = dateTimeString.slice(0, 4);
  const month = dateTimeString.slice(4, 6);
  const day = dateTimeString.slice(6, 8);
  const hour = dateTimeString.slice(8, 10);
  const minute = dateTimeString.slice(10, 12);
  const second = dateTimeString.slice(12, 14);

  switch (format) {
    case 'iso8601':
      return `${year}-${month}-${day}T${hour}:${minute}:${second}+09:00`;

    case 'date':
      return `${year}-${month}-${day}`;

    case 'datetime':
      return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
  }
};
