import { Container, Title } from '@mantine/core'
import { useLaunches } from './hooks/useLaunches'
import { LaunchList } from './components/LaunchList/LaunchList'
import { Modal } from './components/Modal/Modal'

function App() {
  const { launches, loading, error, selectedLaunch, isModalOpen, openModal, closeModal } = useLaunches()

  return (
    <Container size="lg" py="xl">
      <Title order={1} ta="center" mb="xl">
        SpaceX Launches 2020
      </Title>

      <LaunchList
        launches={launches}
        loading={loading}
        error={error}
        onSelect={openModal}
      />

      {isModalOpen && selectedLaunch && (
        <Modal launch={selectedLaunch} onClose={closeModal} />
      )}
    </Container>
  )
}

export default App
