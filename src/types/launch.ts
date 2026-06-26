export interface Launch {
  flight_number: number;
  mission_name: string;
  rocket?: {
    rocket_name: string;
  };
  launch_year: string;
  launch_date_utc: string;
  details?: string;
  links?: {
    mission_patch_small?: string;
    mission_patch?: string;
  };
}

export interface LaunchesState {
  launches: Launch[];
  loading: boolean;
  error: string | null;
  selectedLaunch: Launch | null;
  isModalOpen: boolean;
}

export type LaunchesAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Launch[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SELECT_LAUNCH'; payload: Launch }
  | { type: 'CLOSE_MODAL' };