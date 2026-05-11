import type CartVo from '@/types/CartVo/CartVo';
import type { HomePageConcertDto } from '@/types/ConcertDto/HomePageConcertDto';
import type ConcertTicketVo from '@/types/ConcertTicketDto/ConcertTicketVo';
import type PaymentMethodVo from '@/types/PaymentMethodVo/PaymentMethodVo';
import { defineStore } from 'pinia';
import { reactive } from 'vue';

export const useCartStore = defineStore('cart', () => {
  const cartVo: CartVo = reactive({} as CartVo);

  const setCartVo = (newCartVo: CartVo) => {
    cartVo.concertId = newCartVo.concertId;
    cartVo.concertName = newCartVo.concertName;
    cartVo.performerName = newCartVo.performerName;
    cartVo.venueName = newCartVo.venueName;
    cartVo.cityName = newCartVo.cityName;
    cartVo.concertTicketPriceId = newCartVo.concertTicketPriceId;
    cartVo.areaName = newCartVo.areaName;
    cartVo.price = newCartVo.price;
    cartVo.handlingFee = newCartVo.handlingFee;
    cartVo.total_price = newCartVo.total_price;
  };

  const getCartVo = () => {
    return cartVo;
  };

  const concertToCartVoAssembler = (dto: HomePageConcertDto): CartVo => {
    cartVo.concertId = dto.concertId;
    cartVo.concertName = dto.title;
    cartVo.performerName = dto.performerName;
    cartVo.venueName = dto.venueName;
    cartVo.cityName = dto.cityName;

    // 暫時留空的欄位
    cartVo.concertTicketPriceId = '';
    cartVo.areaName = '';
    cartVo.price = 0;
    cartVo.handlingFee = 0;
    cartVo.total_price = 0;

    return cartVo;
  };

  const concertTicketToCartVoAssembler = (vo: ConcertTicketVo): CartVo => {
    cartVo.concertTicketPriceId = vo.concertTicketPriceId;
    cartVo.areaName = vo.areaName;
    cartVo.price = vo.price;
    cartVo.handlingFee = 200;
    cartVo.total_price = vo.price + cartVo.handlingFee;
    return cartVo;
  };

  const paymentMethodToCartVo = (vo: PaymentMethodVo) => {
    cartVo.paymentMethodId = vo.paymentMethodId;
    cartVo.paymentMethodName = vo.paymentMethodName;
    cartVo.paymentMethodCode = vo.paymentMethodCode;
  };

  const clearCartVo = () => {
    cartVo.concertId = '';
    cartVo.concertName = '';
    cartVo.performerName = '';
    cartVo.venueName = '';
    cartVo.cityName = '';
    cartVo.concertTicketPriceId = '';
    cartVo.areaName = '';
    cartVo.price = 0;
    cartVo.handlingFee = 0;
    cartVo.total_price = 0;
    cartVo.paymentMethodId = '';
    cartVo.paymentMethodName = '';
    cartVo.paymentMethodCode = '';
  };

  return {
    cartVo,
    setCartVo,
    getCartVo,
    concertToCartVoAssembler,
    concertTicketToCartVoAssembler,
    paymentMethodToCartVo,
    clearCartVo,
  };
});
