import { useEffect, useState } from 'react'
import { ArrowLeft, Timer } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router'

function QuizNavBar({ title = "Quiz Title" }) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds((seconds) => seconds + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const minutes = Math.floor(elapsedSeconds / 60)
  const seconds = elapsedSeconds % 60
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  return (
    <header className="flex h-16 items-center justify-between border-b px-4">
      <Button variant="ghost" render={<Link to="/quizzes" />}>
        <ArrowLeft />
        Back
      </Button>

      <div className="flex items-center gap-2">
        <span className="font-medium">{title}</span>
        <Badge variant="outline">Daily Quiz</Badge>
      </div>

      <div className="flex items-center gap-1.5 text-sm tabular-nums">
        <Timer className="size-4" />
        <span>{formattedTime}</span>
      </div>
    </header>
  )
}

export default QuizNavBar
