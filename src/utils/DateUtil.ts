import dayjs from 'dayjs';

export class DateUtil {
  /**
   * 將 ISO 或任何格式轉為 "YYYY/MM/DD HH:mm:ss" 的標準格式
   * @param date 傳入字串、數字或 Date 物件
   */
  static formatStandard(date: string | number | Date): string {
    return dayjs(date).format('YYYY/MM/DD HH:mm:ss');
  }
}
