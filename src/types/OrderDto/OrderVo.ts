export default interface OrderVo {
  orderId: string;
  unitPrice: number;
  crtDateTime: string;
  paymentDateTime: string;
  expiredDateTime: string;
  orderStatusCode: string;
  paymentMethodName: string;
  concertName: string;
  areaName: string;
}
