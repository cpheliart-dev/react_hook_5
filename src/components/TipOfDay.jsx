import React, {use} from 'react'

export function TipOfDay({promise}) {
  const tip = use(promise)
  return <p>💡 {tip}</p>
}
