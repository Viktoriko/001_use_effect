import { useActionState } from 'react'
import { Callout } from '../../components/Callout'
import { registerUser } from '../../lib/api'

interface FormResult {
  ok: boolean
  message: string
}

export default function Good() {
  // ✅ React 19 Actions: сабмит обрабатывает асинхронный экшен, pending — из коробки.
  const [result, formAction, isPending] = useActionState<FormResult, FormData>(
    async (_previous, formData) => {
      try {
        const response = await registerUser({
          firstName: String(formData.get('firstName') ?? ''),
          lastName: String(formData.get('lastName') ?? ''),
        })
        return { ok: true, message: `Создан пользователь #${response.id}` }
      } catch (error) {
        return { ok: false, message: (error as Error).message }
      }
    },
    { ok: false, message: '' },
  )

  return (
    <form action={formAction} className="stack">
      <input name="firstName" placeholder="Имя" />
      <input name="lastName" placeholder="Фамилия" />
      <button className="primary" disabled={isPending}>
        {isPending ? 'Отправка…' : 'Отправить'}
      </button>
      {result.message && (
        <output className={`box ${result.ok ? 'success' : 'danger'}`}>{result.message}</output>
      )}
      <Callout kind="good" title="Обработчик + Actions">
        Отправка живёт в экшене формы, а не в эффекте. <code>useActionState</code> хранит
        рядом причину, результат и <code>isPending</code> — без «сигнальных» стейтов и ручных
        гонок.
      </Callout>
    </form>
  )
}
