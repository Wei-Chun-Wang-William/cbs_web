export interface InitOrderRequestDto {
  userId: string;
  concertTicketPriceId: string;
  /**
   * 演唱會單價
   */
  price: number;
  /**
   * 手續費
   */
  handlingFee: number;
  /**
   * 總價
   */
  totalPrice: number;
  paymentMethodId: string;
  paymentMethodCode: string;
}
