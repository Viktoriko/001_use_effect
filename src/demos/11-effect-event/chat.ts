export interface Connection {
  connect(onEvent: (msg: string) => void): void
  disconnect(onEvent: (msg: string) => void): void
}

/** Имитация подключения к чату — внешняя система, с которой реально надо синхронизироваться. */
export function createConnection(roomId: string): Connection {
  return {
    connect(onEvent) {
      onEvent(`🔌 Подключение к «${roomId}»`)
    },
    disconnect(onEvent) {
      onEvent(`❌ Отключение от «${roomId}»`)
    },
  }
}

export const ROOMS = ['general', 'random', 'help'] as const
