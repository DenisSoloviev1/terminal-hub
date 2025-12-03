export type ShopConfigParams = {
  signal?: AbortSignal;
};

export type ShopConfigResponse = {
  buffers: {
    config: {
      links: {
        MAIN_LINK: string;
      };
    };
  };
};
