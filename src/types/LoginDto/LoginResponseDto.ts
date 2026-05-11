import type { JpaUserPo } from './JpaUserPo';

export interface LoginResponseDto {
  isLoginSuccess: boolean;
  userInfo: JpaUserPo;
}
