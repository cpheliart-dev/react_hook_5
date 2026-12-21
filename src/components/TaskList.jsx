import React,{useRef,useLayoutEffect} from 'react'
import {TaskItem} from './TaskItem'

export function TaskList({tasks,onToggle,onRemove}) {
  const listRef = useRef(null)
  useLayoutEffect(() => {
    const list = listRef.current
    list.scrollTop = list.scrollHeight
  },[tasks.length])
  return <ul ref={listRef}>
    {tasks.map(task => <TaskItem key={task.id} task={task} onToggle={onToggle} onRemove={onRemove}/>)}
  </ul>
}
