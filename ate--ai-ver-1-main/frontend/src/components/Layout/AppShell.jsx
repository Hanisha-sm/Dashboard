/**
 * AppShell — full-screen layout: Sidebar + TopBar + scrollable main area.
 * All pages render inside the <main> element.
 */
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import BackgroundEffect from './BackgroundEffect'

export default function AppShell({ children }) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0D94A4] relative">
      {/* Animated background (lowest z-index) */}
      <BackgroundEffect />

      {/* Sidebar */}
      <Sidebar />

      {/* Right column: TopBar + content */}
      <div className="flex flex-col flex-1 overflow-hidden relative z-10">
        <TopBar />
        <main className="flex-1 overflow-y-auto page-scroll p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
