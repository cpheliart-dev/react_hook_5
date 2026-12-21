import React, {useActionState, useId, startTransition} from 'react'
import {useFormStatus} from 'react-dom'
import {saveTask} from '../api'

function SubmitButton() {
  const {pending} = useFormStatus()
  return <button disabled={pending}>{pending ? 'Сохраняем…' : 'Добавить'}</button>
}

export function AddTaskForm({onAdd, onOptimisticAdd}) {
  const id = useId()
  const [state, formAction] = useActionState(async (_, data) => {
    const text = data.get('text').trim()
    if (!text) return {text, error:'Введите текст задачи'}
    const task = {id:crypto.randomUUID(), text, done:false}
    onOptimisticAdd(task)
    try {
      await saveTask(task)
      startTransition(() => onAdd(task))
      return {text:'', error:''}
    } catch (error) {
      return {text, error:error.message}
    }
  }, {text:'', error:''})

  return <form action={formAction}>
    <label htmlFor={id} className="title">Новая задача</label>
    <input id={id} name="text" defaultValue={state.text} placeholder="Введите задачу"/>
    <SubmitButton/>
    {state.error && <strong role="alert">{state.error}</strong>}
  </form>
}
