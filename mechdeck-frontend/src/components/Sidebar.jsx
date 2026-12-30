
import { LayoutDashboard, BookCopy, TrendingUp, RotateCcwClock, User2 } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router'
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { 
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    navigate('/login', { replace: true })
  }

  return (
    <ShadcnSidebar>
      <SidebarHeader className="px-4 py-4">
        <span className="text-sm font-semibold">MechDeck Logo</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="py-6"
                isActive={location.pathname === '/'}
                render={<Link to="/" />}
              >
                <LayoutDashboard />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="py-6"
                isActive={location.pathname === '/quizzes'}
                render={<Link to="/quizzes" />}
              >
                <BookCopy />
                <span>Quizzes</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="py-6"
                isActive={location.pathname === '/performance'}
                render={<Link to="/performance" />}
              >
                <TrendingUp />
                <span>Performance</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="py-6"
                isActive={location.pathname === '/recent-activities'}
                render={<Link to="/recent-activities" />}
              >
                <RotateCcwClock />
                <span>Recent Activities</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" className="w-full justify-start py-6" />}
          >
            <User2 />
            <div className="flex flex-col items-start ml-2">
              <span>Username</span>
              <span className="text-muted-foreground">Student</span>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {/* <DropdownMenuItem>Profile</DropdownMenuItem> */}
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem onClick={handleLogout}>
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </ShadcnSidebar>
  )
}

export default Sidebar