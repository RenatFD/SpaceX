import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Image, Text, Group, Button, Paper } from '@mantine/core'
import type { Launch } from '../../types/launch'
import styles from './Modal.module.css'

interface ModalProps {
  launch: Launch
  onClose: () => void
}

function ModalContent({ launch, onClose }: ModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className={styles.overlay} onClick={onClose}>
      <Paper
        className={styles.modal}
        shadow="lg"
        p="xl"
        radius="md"
        withBorder
        onClick={(e) => e.stopPropagation()}
      >
        <Group justify="space-between" mb="md">
          <Text fw={700} size="xl">
            {launch.mission_name}
          </Text>
          <Button variant="subtle" color="gray" onClick={onClose} size="sm">
            ✕
          </Button>
        </Group>

        <Group justify="center" mb="md">
          <Image
            src={launch.links?.mission_patch}
            alt={launch.mission_name}
            w={200}
            fit="contain"
            fallbackSrc="https://placehold.co/200?text=No+Image"
          />
        </Group>

        <Text fw={500} size="lg" mb="xs">
          Rocket: {launch.rocket?.rocket_name ?? 'Unknown'}
        </Text>

        <Text>{launch.details ?? 'No details available.'}</Text>
      </Paper>
    </div>
  )
}

export function Modal(props: ModalProps): ReactNode {
  return createPortal(<ModalContent {...props} />, document.body)
}
