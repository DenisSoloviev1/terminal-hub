import { Shop } from './shop.interface';

export type ShopInfoParams = {
  signal?: AbortSignal;
};

export type ShopInfoResponse = Shop;
