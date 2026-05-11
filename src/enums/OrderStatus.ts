/** 訂單/票券交易狀態列舉 */
export enum OrderStatus {
  /** 待付款 */
  PENDING_PAYMENT = 'PENDING_PAYMENT',
  /** 已付款 */
  PAID = 'PAID',
  /** 已出票 (待取票) */
  TICKET_RELEASED = 'TICKET_RELEASED',
  /** 已取票 */
  TICKET_PICKED_UP = 'TICKET_PICKED_UP',
  /** 已完成 */
  COMPLETED = 'COMPLETED',
  /** 付款逾時 */
  PAYMENT_TIMEOUT = 'PAYMENT_TIMEOUT',
  /** 訂單取消 */
  CANCELLED = 'CANCELLED',
  /** 退款處理中 */
  REFUND_PROCESSING = 'REFUND_PROCESSING',
}

/** 訂單狀態對應的 UI 顯示配置 */
export const OrderStatusConfig = {
  [OrderStatus.PENDING_PAYMENT]: { label: '待付款', type: 'warning' },
  [OrderStatus.PAID]: { label: '已付款', type: 'success' },
  [OrderStatus.TICKET_RELEASED]: { label: '待取票', type: 'primary' },
  [OrderStatus.TICKET_PICKED_UP]: { label: '已取票', type: 'info' },
  [OrderStatus.COMPLETED]: { label: '已完成', type: 'info' },
  [OrderStatus.PAYMENT_TIMEOUT]: { label: '付款逾時', type: 'danger' },
  [OrderStatus.CANCELLED]: { label: '已取消', type: 'danger' },
  [OrderStatus.REFUND_PROCESSING]: { label: '退款中', type: 'warning' },
} as const;
