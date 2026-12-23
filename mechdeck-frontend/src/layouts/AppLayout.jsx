import { Outlet } from 'react-router'
import { SidebarProvider } from '@/components/ui/sidebar'
import NavBar from '@/components/NavBar'
import Sidebar from '@/components/Sidebar'

function AppLayout() {
  return (
    <SidebarProvider>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <NavBar />
        <Outlet />
      </div>
    </SidebarProvider>
  )
}

export default AppLayout
