import type PaymentMethodVo from '@/types/PaymentMethodVo/PaymentMethodVo';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const usePaymentMethodStore = defineStore('paymentMethod', () => {
  const paymentmethodList = ref<PaymentMethodVo[]>([]);

  const setPaymentMethodList = (newList: PaymentMethodVo[]) => {
    paymentmethodList.value = newList;
  };

  const getPaymentMethodList = () => {
    return paymentmethodList.value;
  };

  return { paymentmethodList, setPaymentMethodList, getPaymentMethodList };
});
