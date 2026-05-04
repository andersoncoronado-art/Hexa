import { useState, useRef } from 'react'

interface TooltipProps {
  content: string
  children: React.ReactElement
  side?: 'top' | 'bottom' | 'left' | 'right'
  delay?: number
}

export function Tooltip({ content, children, side = 'top', delay = 400 }: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const show = () => { timer.current = setTimeout(() => setVisible(true), delay) }
  const hide = () => {
    if (timer.current) clearTimeout(timer.current)
    setVisible(false)
  }

  const posClass = {
    top:    '-top-8 left-1/2 -translate-x-1/2',
    bottom: 'top-full mt-1.5 left-1/2 -translate-x-1/2',
    left:   'right-full mr-1.5 top-1/2 -translate-y-1/2',
    right:  'left-full ml-1.5 top-1/2 -translate-y-1/2',
  }[side]

  return (
    <span className="relative inline-flex" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {children}
      {visible && content && (
        <span
          className={`absolute ${posClass} z-50 pointer-events-none px-2 py-1 text-xs font-medium
            text-white rounded-lg whitespace-nowrap shadow-lg`}
          style={{ background: '#1e293b' }}
        >
          {content}
        </span>
      )}
    </span>
  )
}
