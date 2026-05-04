import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Navbar } from './Navbar'
import { useUIStore } from '@/shared/store/ui.store'

export function PageWrapper() {
  const { sidebarMobileOpen, closeMobile } = useUIStore()

  return (
    <div className="app-shell">
      {/* Mobile overlay */}
      {sidebarMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-sm"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed md:relative z-30 md:z-auto h-full
          transition-transform duration-300 ease-in-out
          ${sidebarMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <Sidebar />
      </div>

      {/* Main area */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden main-content">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-5 md:p-6 w-full min-h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
