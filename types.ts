export enum AppState {
  SETUP = 'SETUP',
  RUNNING = 'RUNNING',
  SUMMARY = 'SUMMARY'
}

export enum RateUnit {
  THIRTY_MINUTES = 30,
  SIXTY_MINUTES = 60
}

export interface ParkingConfig {
  freeDurationMinutes: number;
  rateAmount: number;
  rateUnit: RateUnit;
}

export interface ParkingSession {
  startTime: number;
  endTime?: number;
  locationImage: string | null;
}