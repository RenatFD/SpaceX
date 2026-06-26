import { useReducer, useEffect } from 'react'
import { launchesReducer, initialState } from '../reducers/launchesReducer'
import type { Launch } from '../types/launch'

const API_URL = 'https://kata-spacex.onrender.com/api/launches'

interface LaunchesResponse {
  launches: Launch[]
}

export function useLaunches() {
  const [state, dispatch] = useReducer(launchesReducer, initialState)

  useEffect(() => {
    dispatch({ type: 'FETCH_START' })

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<LaunchesResponse>
      })
      .then((data) => dispatch({ type: 'FETCH_SUCCESS', payload: data.launches }))
      .catch((err: Error) =>
        dispatch({ type: 'FETCH_ERROR', payload: err.message }),
      )
  }, [])

  const openModal = (launch: Launch) => dispatch({ type: 'SELECT_LAUNCH', payload: launch })
  const closeModal = () => dispatch({ type: 'CLOSE_MODAL' })

  return { ...state, openModal, closeModal }
}
