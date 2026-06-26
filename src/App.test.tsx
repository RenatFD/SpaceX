import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MantineProvider } from '@mantine/core'
import { launchesReducer, initialState } from './reducers/launchesReducer'
import type { Launch, LaunchesAction } from './types/launch'
import { LaunchCard } from './components/LaunchCard/LaunchCard'
import { Modal } from './components/Modal/Modal'
import App from './App'
import { LaunchList } from './components/LaunchList/LaunchList'

const mockLaunch: Launch = {
  flight_number: 1,
  mission_name: 'FalconSat',
  rocket: { rocket_name: 'Falcon 1' },
  launch_year: '2006',
  launch_date_utc: '2006-03-24T22:30:00.000Z',
  details: 'Test details',
  links: {
    mission_patch_small: 'https://example.com/patch-small.png',
    mission_patch: 'https://example.com/patch.png',
  },
}

function renderWithProvider(ui: React.ReactElement) {
  return render(<MantineProvider>{ui}</MantineProvider>)
}

describe('launchesReducer', () => {
  it('handles FETCH_START', () => {
    const state = launchesReducer(initialState, { type: 'FETCH_START' })
    expect(state.loading).toBe(true)
    expect(state.error).toBeNull()
  })

  it('handles FETCH_SUCCESS', () => {
    const state = launchesReducer(initialState, {
      type: 'FETCH_SUCCESS',
      payload: [mockLaunch],
    })
    expect(state.loading).toBe(false)
    expect(state.launches).toHaveLength(1)
    expect(state.launches[0].mission_name).toBe('FalconSat')
  })

  it('handles FETCH_ERROR', () => {
    const state = launchesReducer(initialState, {
      type: 'FETCH_ERROR',
      payload: 'Network Error',
    })
    expect(state.loading).toBe(false)
    expect(state.error).toBe('Network Error')
  })

  it('handles SELECT_LAUNCH and CLOSE_MODAL', () => {
    const withSelected = launchesReducer(initialState, {
      type: 'SELECT_LAUNCH',
      payload: mockLaunch,
    })
    expect(withSelected.isModalOpen).toBe(true)
    expect(withSelected.selectedLaunch?.mission_name).toBe('FalconSat')

    const closed = launchesReducer(withSelected, { type: 'CLOSE_MODAL' })
    expect(closed.isModalOpen).toBe(false)
    expect(closed.selectedLaunch).toBeNull()
  })

  it('returns same state for unknown action', () => {
    const state = launchesReducer(initialState, { type: 'UNKNOWN' } as unknown as LaunchesAction)
    expect(state).toEqual(initialState)
  })
})

describe('LaunchCard', () => {
  it('renders mission name and rocket name', () => {
    renderWithProvider(<LaunchCard launch={mockLaunch} onSelect={() => {}} />)
    expect(screen.getByText('FalconSat')).toBeInTheDocument()
    expect(screen.getByText('Falcon 1')).toBeInTheDocument()
  })

  it('renders "See more" button', () => {
    renderWithProvider(<LaunchCard launch={mockLaunch} onSelect={() => {}} />)
    expect(screen.getByRole('button', { name: /see more/i })).toBeInTheDocument()
  })

  it('calls onSelect on button click', async () => {
    const onSelect = vi.fn()
    renderWithProvider(<LaunchCard launch={mockLaunch} onSelect={onSelect} />)
    await userEvent.click(screen.getByRole('button', { name: /see more/i }))
    expect(onSelect).toHaveBeenCalledWith(mockLaunch)
  })

  it('shows "Unknown rocket" when rocket is missing', () => {
    const launchWithoutRocket: Launch = { ...mockLaunch, rocket: undefined }
    renderWithProvider(<LaunchCard launch={launchWithoutRocket} onSelect={() => {}} />)
    expect(screen.getByText('Unknown rocket')).toBeInTheDocument()
  })
})

describe('Modal', () => {
  it('renders launch details', () => {
    renderWithProvider(<Modal launch={mockLaunch} onClose={() => {}} />)
    expect(screen.getByText('FalconSat')).toBeInTheDocument()
    expect(screen.getByText(/Falcon 1/)).toBeInTheDocument()
    expect(screen.getByText('Test details')).toBeInTheDocument()
  })

  it('calls onClose on close button click', async () => {
    const onClose = vi.fn()
    renderWithProvider(<Modal launch={mockLaunch} onClose={onClose} />)
    await userEvent.click(screen.getByText('✕'))
    expect(onClose).toHaveBeenCalled()
  })

  it('shows fallback text when details missing', () => {
    const launchWithoutDetails: Launch = { ...mockLaunch, details: undefined }
    renderWithProvider(<Modal launch={launchWithoutDetails} onClose={() => {}} />)
    expect(screen.getByText('No details available.')).toBeInTheDocument()
  })
})

describe('LaunchList', () => {
  it('shows loader when loading', () => {
    const { container } = renderWithProvider(
      <LaunchList launches={[]} loading={true} error={null} onSelect={() => {}} />,
    )
    expect(container.querySelector('.mantine-Loader-root')).toBeInTheDocument()
  })

  it('shows error message', () => {
    renderWithProvider(
      <LaunchList launches={[]} loading={false} error="Something went wrong" onSelect={() => {}} />,
    )
    expect(screen.getByText('Something went wrong')).toBeInTheDocument()
  })

  it('renders list of launches', () => {
    renderWithProvider(
      <LaunchList launches={[mockLaunch]} loading={false} error={null} onSelect={() => {}} />,
    )
    expect(screen.getByText('FalconSat')).toBeInTheDocument()
  })
})

describe('App', () => {
  it('renders the title', () => {
    renderWithProvider(<App />)
    expect(screen.getByText('SpaceX Launches')).toBeInTheDocument()
  })
})
