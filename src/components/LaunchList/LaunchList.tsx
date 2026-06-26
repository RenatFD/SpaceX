import { SimpleGrid, Center, Loader, Text } from '@mantine/core'
import { LaunchCard } from '../LaunchCard/LaunchCard'
import type { Launch } from '../../types/launch'

interface LaunchListProps {
  launches: Launch[]
  loading: boolean
  error: string | null
  onSelect: (launch: Launch) => void
}

export function LaunchList({ launches, loading, error, onSelect }: LaunchListProps) {
  if (loading) {
    return (
      <Center h={200}>
        <Loader size="lg" />
      </Center>
    )
  }

  if (error) {
    return (
      <Center h={200}>
        <Text c="red">{error}</Text>
      </Center>
    )
  }

  return (
    <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
      {launches.map((launch) => (
        <LaunchCard key={launch.flight_number} launch={launch} onSelect={onSelect} />
      ))}
    </SimpleGrid>
  )
}
