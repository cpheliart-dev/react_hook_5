import React,{createContext,useMemo} from 'react'
import {useLocalStorage} from './hooks/useLocalStorage'

export const ThemeContext = createContext(null)

export function ThemeProvider({children}) {
  const [theme,setTheme] = useLocalStorage('theme','light')
  const value = useMemo(()=>({theme,setTheme}),[theme])
  return <ThemeContext.Provider value={value}>
    <main className={theme}>{children}</main>
  </ThemeContext.Provider>
}

