export interface HomePageConcertDto {
  concertId: string;
  title: string;
  description: string;

  /** * 演唱會日期
   * 後端 LocalDateTime 傳輸到前端 JSON 時會變成 ISO 字串
   * 格式範例: "2026-03-21T19:30:00"
   */
  concertDate: string;

  // 演出者資訊
  performerName: string;

  // 場館資訊 (打平後的欄位)
  venueName: string;
  cityName: string;
  address: string;

  // 分類與狀態
  categoryName: string;
  statusName: string;
  statusCode: string;
}
