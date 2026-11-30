export interface MobileVersionMarketData {
  marketName: string;
  appUrl: string;
}

export interface MobileVersionAppData {
  lastVersion: string;
  unsuppotVersion: string;
}

export interface MobileVersionMarket {
  marketData: MobileVersionMarketData;
  appData: MobileVersionAppData;
}

export interface MobileVersionDevice {
  namedevice: string;
  maintenanceMode: boolean;
  markets: MobileVersionMarket[];
}

export interface MobileVersionResponse {
  status: number;
  msg: string;
  data: MobileVersionDevice[];
}