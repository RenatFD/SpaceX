import type { LaunchesState, LaunchesAction } from '../types/launch'

export const initialState: LaunchesState = {
  launches: [],
  loading: false,
  error: null,
  selectedLaunch: null,
  isModalOpen: false,
}

export function launchesReducer(state: LaunchesState, action: LaunchesAction): LaunchesState {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null }
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, launches: action.payload }
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload }
    case 'SELECT_LAUNCH':
      return { ...state, selectedLaunch: action.payload, isModalOpen: true }
    case 'CLOSE_MODAL':
      return { ...state, isModalOpen: false, selectedLaunch: null }
    default:
      return state
  }
}
