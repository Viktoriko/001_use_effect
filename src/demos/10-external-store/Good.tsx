import { Callout } from '../../components/Callout'
import { useOnlineStatus } from '../../hooks/useOnlineStatus'

export default function Good() {
  // ✅ Один хук вместо стейта + эффекта + ручной подписки.
  const isOnline = useOnlineStatus()

  return (
    <div className="stack">
      <div className="box">
        Статус: <strong className={isOnline ? 'success' : 'danger'}>{isOnline ? 'онлайн' : 'офлайн'}</strong>
      </div>
      <Callout kind="good" title="useSyncExternalStore">
        Специализированный хук для подписки на внешние хранилища: правильно работает с
        конкурентным рендером и SSR. Логика переиспользуема как <code>useOnlineStatus()</code>.
      </Callout>
    </div>
  )
}
