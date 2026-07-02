import { useState } from 'react'
import { Callout } from '../../components/Callout'

function ToggleGood({ onChange }: { onChange: (value: boolean) => void }) {
  const [isOn, setIsOn] = useState(false)

  function handleClick() {
    const next = !isOn
    setIsOn(next) // ✅ обновляем своё состояние
    onChange(next) // ✅ и сообщаем родителю — в одном событии, синхронно
  }

  return <button className={isOn ? 'primary' : ''} onClick={handleClick}>{isOn ? 'ON' : 'OFF'}</button>
}

export default function Good() {
  const [parentValue, setParentValue] = useState(false)
  return (
    <div className="stack">
      <ToggleGood onChange={setParentValue} />
      <div className="box">Родитель знает: <strong>{String(parentValue)}</strong></div>
      <Callout kind="good" title="Сообщаем в обработчике">
        Состояние ребёнка и колбэк родителя меняются в одном событии и за один проход. Ещё
        чище — сделать Toggle полностью управляемым (controlled) и держать <code>isOn</code> у
        родителя.
      </Callout>
    </div>
  )
}
