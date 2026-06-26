import { Card, Image, Text, Button, Group } from '@mantine/core'
import type { Launch } from '../../types/launch'

interface LaunchCardProps {
  launch: Launch
  onSelect: (launch: Launch) => void
}

export function LaunchCard({ launch, onSelect }: LaunchCardProps) {
  return (
    <Card shadow="sm" padding="md" radius="md" withBorder>
      <Card.Section>
        <Image
          src={launch.links?.mission_patch_small}
          alt={launch.mission_name}
          height={160}
          fit="contain"
          p="md"
          fallbackSrc="https://placehold.co/200x160?text=No+Image"
        />
      </Card.Section>

      <Text fw={500} size="lg" mt="md" lineClamp={2}>
        {launch.mission_name}
      </Text>

      <Text size="sm" c="dimmed" mb="md">
        {launch.rocket?.rocket_name ?? 'Unknown rocket'}
      </Text>

      <Group>
        <Button
          variant="light"
          color="blue"
          fullWidth
          onClick={() => onSelect(launch)}
        >
          See more
        </Button>
      </Group>
    </Card>
  )
}
