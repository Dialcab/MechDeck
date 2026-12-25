import { Outlet } from 'react-router'
import { SidebarProvider } from '@/components/ui/sidebar'
import Sidebar from '@/components/Sidebar'

function AppLayout() {
  return (
    <SidebarProvider>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Outlet />
      </div>
    </SidebarProvider>
  )
}

export default AppLayout
