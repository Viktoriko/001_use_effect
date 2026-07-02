import { useEffect, useState } from 'react'
import { Callout } from '../../components/Callout'

function ToggleBad({ onChange }: { onChange: (value: boolean) => void }) {
  const [isOn, setIsOn] = useState(false)

  // ❌ Уведомляем родителя из эффекта: лишний «круг» рендера ребёнок → эффект → родитель.
  useEffect(() => {
    onChange(isOn)
  }, [isOn, onChange])

  return <button className={isOn ? 'primary' : ''} onClick={() => setIsOn(!isOn)}>{isOn ? 'ON' : 'OFF'}</button>
}

export default function Bad() {
  const [parentValue, setParentValue] = useState(false)
  return (
    <div className="stack">
      <ToggleBad onChange={setParentValue} />
      <div className="box">Родитель знает: <strong>{String(parentValue)}</strong></div>
      <Callout kind="warn" title="Рендер туда-обратно">
        Дочерний стейт меняется → ререндер ребёнка → эффект → <code>setState</code> у
        родителя → ещё ререндер. Данные «протекают» снизу вверх не в тот момент.
      </Callout>
    </div>
  )
}
