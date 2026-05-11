import type { CityVo } from '../CityVo/CityVo';
import type { ConcertStatusVo } from '../ConcertStatusDto/ConcertStatusVo';
import type PaymentMethodVo from '../PaymentMethodVo/PaymentMethodVo';
import type { VenueVo } from '../VenueVo/VenueVo';

export interface InitHomePageResponseDto {
  venueVoList: VenueVo[];
  cityVoList: CityVo[];
  concertStatusVoList: ConcertStatusVo[];
  paymentMethodVoList: PaymentMethodVo[];
}
