import React, {memo} from 'react'

export const TaskItem = memo(function TaskItem({task, onToggle, onRemove}) {
  return <li style={{opacity:task.pending ? 0.5 : 1}}>
    <label><input type="checkbox" checked={task.done} disabled={task.pending}
      onChange={()=>onToggle(task.id)}/>
      {task.done ? <s>{task.text}</s> : task.text}
    </label>
    <button disabled={task.pending} aria-label="Удалить задачу" onClick={()=>onRemove(task.id)}>×</button>
  </li>
})
