export default interface CartVo {
  concertId: string;
  concertName: string;
  performerName: string;
  venueName: string;
  cityName: string;

  concertTicketPriceId: string;
  areaName: string;
  price: number;
  handlingFee: number;
  total_price: number;

  paymentMethodId: string;
  paymentMethodName: string;
  paymentMethodCode: string;
}

