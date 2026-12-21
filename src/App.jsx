import {tasksReducer} from './tasksReducer'
import {AddTaskForm} from './components/AddTaskForm'
import {SearchBox} from './components/SearchBox'
import {TipOfDay} from './components/TipOfDay'
import {useDebounce} from './hooks/useDebounce'
import {fetchTip,deleteTask} from './api'
import React,{useState,useReducer,useContext,useEffect,useMemo,useOptimistic,useTransition,useRef,useCallback,startTransition,Suspense} from 'react'
import {ThemeContext} from './ThemeContext'
import {TaskList} from './components/TaskList'
import {useOnlineStatus} from './hooks/useOnlineStatus'

function loadTasks() {
  try {
    const data = JSON.parse(localStorage.getItem('tasks'))
    return Array.isArray(data) ? data : []
  } catch { return [] }
}

function makeTask(text) {
  return {id:crypto.randomUUID(),text,done:false}
}

const tipPromise = fetchTip()

export default function App() {
  const [tasks,dispatch] = useReducer(tasksReducer,[],loadTasks)
  const online = useOnlineStatus()
  const {theme,setTheme} = useContext(ThemeContext)
  const [optimisticTasks, update] = useOptimistic(tasks, (list, action) =>
    action.type === 'add' ? [...list, {...action.task, pending:true}]
      : list.filter(task => task.id !== action.id))
  const search = useRef(null)
  const [switching, changeFilter] = useTransition()
  const handleAdd = task => dispatch({type:'add',items:[task]})
  const toggle = useCallback(id => dispatch({type:'toggle',id}), [])
  const remove = useCallback(id => {
    startTransition(async () => {
      update({type:'remove',id})
      await deleteTask(id)
      startTransition(() => dispatch({type:'remove',id}))
    })
  },[update])
  const [query,setQuery] = useState('')
  const [filter,setFilter] = useState('Все')

  useEffect(()=>{
    try { localStorage.setItem('tasks',JSON.stringify(tasks)) } catch {}
  },[tasks])

  const debounced = useDebounce(query, 300)
  const completed = useMemo(() => tasks.filter(t => t.done).length, [tasks])
  const visible = useMemo(() => optimisticTasks.filter(t =>
    t.text.toLowerCase().includes(debounced.toLowerCase()) &&
    (filter==='Все' || t.done===(filter==='Готовые'))),
    [optimisticTasks, debounced, filter])

  function testTasks() {
    const items = Array.from({length:2000},(_,i)=>makeTask('Тестовая задача '+(i+1)))
    dispatch({type:'add',items})
  }
  const dark = theme==='dark'
  return <section>
    <header><h1>Менеджер задач</h1>
      <button onClick={()=>setTheme(dark?'light':'dark')}>{dark?'☀ Светлая':'☾ Тёмная'}</button>
    </header>
    <p role="status">{online?'🟢 Онлайн':'🔴 Нет сети'}</p>
    <Suspense fallback={<p>Загружаем совет…</p>}>
      <TipOfDay promise={tipPromise}/>
    </Suspense>
    <AddTaskForm onAdd={handleAdd} onOptimisticAdd={task=>update({type:'add',task})}/>
    <div>
      <SearchBox ref={search} query={query} setQuery={setQuery}/>
      <button onClick={()=>{search.current.clear(); search.current.focus()}}>Сбросить</button>
    </div>
    <nav aria-busy={switching}>{['Все','Активные','Готовые'].map(f=>
      <button key={f} aria-pressed={filter===f} onClick={()=>changeFilter(()=>setFilter(f))}>{f}</button>)}</nav>
    <p>Всего: {tasks.length}, выполнено: {completed}</p>
    <TaskList tasks={visible} onToggle={toggle} onRemove={remove}/>
    <footer>
      <button onClick={()=>dispatch({type:'clean'})}>Удалить выполненные</button>
      <button onClick={testTasks}>+2000 тестовых</button>
      <button onClick={()=>dispatch({type:'clear'})}>Удалить все</button>
    </footer>
  </section>
}
