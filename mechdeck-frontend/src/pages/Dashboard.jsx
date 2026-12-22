import { useNavigate } from 'react-router'
import { Button } from "@/components/ui/button"
import PageLayout from '@/components/PageLayout'

function Dashboard() {
  const navigate = useNavigate()

  return (
    <PageLayout title="Dashboard">
      <p>Welcome to the dashboard!</p>
      <Button onClick={() => navigate('/login')}>Login</Button>
    </PageLayout>
  )
}

export default Dashboard