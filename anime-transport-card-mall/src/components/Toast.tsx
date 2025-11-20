import { createContext, useContext, useState, useCallback } from 'react'

type ToastMsg = { id: number; text: string }
const Ctx = createContext<{ show: (text: string) => void; list: ToastMsg[] }>({ show: () => {}, list: [] })

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<ToastMsg[]>([])
  const show = useCallback((text: string) => {
    const id = Date.now()
    setList(s => [...s, { id, text }])
    setTimeout(() => setList(s => s.filter(t => t.id !== id)), 2000)
  }, [])
  return (
    <Ctx.Provider value={{ show, list }}>
      {children}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 space-y-2 z-50">
        {list.map(t => (
          <div key={t.id} className="px-4 py-2 rounded-xl bg-black/70 text-white">
            {t.text}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  )
}

export function useToast() {
  return useContext(Ctx)
}