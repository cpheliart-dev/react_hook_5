import React, {useRef, useImperativeHandle} from 'react'

export function SearchBox({ref, query, setQuery}) {
  const input = useRef(null)
  useImperativeHandle(ref, () => ({
    focus: () => input.current.focus(),
    clear: () => setQuery('')
  }), [setQuery])
  return <input ref={input} placeholder="Поиск по задачам" value={query}
    onChange={event => setQuery(event.target.value)}/>
}
