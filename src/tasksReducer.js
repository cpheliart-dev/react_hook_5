export function tasksReducer(tasks,action) {
  switch(action.type) {
    case 'add': return [...tasks,...action.items]
    case 'toggle': return tasks.map(t=>t.id===action.id ? {...t,done:!t.done} : t)
    case 'remove': return tasks.filter(t=>t.id!==action.id)
    case 'clean': return tasks.filter(t=>!t.done)
    case 'clear': return []
    default: return tasks
  }
}

