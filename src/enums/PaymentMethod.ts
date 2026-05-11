export enum PaymentMethod {
  CREDIT_CARD = 'CREDIT_CARD',
  LINE_PAY = 'LINE_PAY',
  ATM_TRANSFER = 'ATM_TRANSFER',
  CVS_CODE = 'CVS_CODE',
}

export const PaymentMethodDesc = {
  [PaymentMethod.CREDIT_CARD]: { label: '信用卡(Visa/Master)' },
  [PaymentMethod.LINE_PAY]: { label: 'LINE Pay' },
  [PaymentMethod.ATM_TRANSFER]: { label: '虛擬帳號轉帳' },
  [PaymentMethod.CVS_CODE]: { label: '超商代碼繳費' },
} as const;
