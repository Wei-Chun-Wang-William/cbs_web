/** 演唱會/活動狀態列舉 */
export enum ConcertStatus {
  DRAFT = 'DRAFT',
  ANNOUNCED = 'ANNOUNCED',
  ON_SALE = 'ON_SALE',
  SUSPENDED = 'SUSPENDED',
  SOLD_OUT = 'SOLD_OUT',
  PERFORMING = 'PERFORMING',
  FINISHED = 'FINISHED',
  CANCELLED = 'CANCELLED',
}

export const ConcertStatusConfig = {
  [ConcertStatus.DRAFT]: { label: '草稿編輯中', type: 'info' },
  [ConcertStatus.ANNOUNCED]: { label: '預熱中', type: 'warning' },
  [ConcertStatus.ON_SALE]: { label: '售票中', type: 'success' },
  [ConcertStatus.SUSPENDED]: { label: '暫停銷售', type: 'danger' },
  [ConcertStatus.SOLD_OUT]: { label: '已完售', type: 'info' },
  [ConcertStatus.PERFORMING]: { label: '演出中', type: 'primary' },
  [ConcertStatus.FINISHED]: { label: '演出結束', type: 'info' },
  [ConcertStatus.CANCELLED]: { label: '活動取消(退票中)', type: 'danger' },
} as const;
