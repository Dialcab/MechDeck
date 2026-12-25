import { Link } from 'react-router'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectLabel,
} from "@/components/ui/select"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, FileQuestionMark, UserRoundCog, Timer } from 'lucide-react'

function Quizzes() {
  return (
    <div className="flex flex-col h-full p-8">
      <p className="font-bold text-3xl">Select a Quiz Session</p>
      <p className="text-sm text-muted-foreground mt-2">
        Select an assessment mode to practice questions, drill weak subjects, or take a timed exam.
      </p>

      <div className="grid grid-cols-3 gap-4 mt-8">
        <Card>
          <CardHeader>
            <div className="size-15 bg-primary/10 items-center justify-center mb-4 flex rounded-md">
              <FileQuestionMark className="size-8" />
            </div>
            <CardTitle className="text-2xl font-semibold">Daily Quiz</CardTitle>
            <CardAction><Badge variant="secondary">STREAK ELIGIBLE</Badge></CardAction>
            <CardDescription className="text-xs font-semibold">
              8 QUESTIONS • ALL SUBJECTS • RECORDED
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm pb-6">
              A balanced 10-question assessment spanning CC1, CC2, and CC3 modules. Complete daily to maintain your study streak and build accuracy.
            </p>
            <Card className="flex flex-col gap-2 px-4 py-2">
              <p className="text-xs">
                <span className="font-semibold">Key Focus: </span>Logic
              </p>
              <p className="text-xs">
                <span className="font-semibold">Estimated Time: </span>~10 minutes
              </p>
            </Card>
          </CardContent>
          <CardFooter>
            <Button className="w-full rounded-md bg-primary px-4 py-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              <Play className="w-4 h-4 mr-2" data-icon="inline-start" />
              Start Daily Quiz
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <div className="size-15 bg-primary/10 items-center justify-center mb-4 flex rounded-md">
              <UserRoundCog className="size-8" />
            </div>
            <CardTitle className="text-2xl font-semibold">Practice Mode</CardTitle>
            <CardAction><Badge variant="secondary">STRESS FREE</Badge></CardAction>
            <CardDescription className="text-xs font-semibold">
              TARGET WEAKNESSES • CUSTOM TOPIC
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm pb-6">
              Focus specifically on your identified weak subject or choose a specific category to study.
            </p>
            <Select items={["CC1", "CC2", "CC3"]} defaultValue="CC1">
              <SelectTrigger className="w-full">
                <SelectValue>
                  {(value) => (
                    <>
                      <span>{value}</span>
                      {value === "CC1" && (
                        <Badge variant="secondary">Accuracy: 85%</Badge>
                      )}
                    </>
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Choose a module</SelectLabel>
                  <SelectItem value="CC1">CC1 <Badge variant="secondary">Accuracy: 85%</Badge></SelectItem>
                  <SelectItem value="CC2">CC2 <Badge variant="secondary">Accuracy: 75%</Badge></SelectItem>
                  <SelectItem value="CC3">CC3 <Badge variant="secondary">Accuracy: 65%</Badge></SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <div className="flex items-center  justify-between gap-2">
              <div className="flex items-center justify-between gap-2 mt-4">
                <p className="text-sm font-medium">Question Amount:</p>
                <ToggleGroup type="single" defaultValue="10">
                  <ToggleGroupItem value="10">10Qs</ToggleGroupItem>  
                  <ToggleGroupItem value="20">20Qs</ToggleGroupItem>
                  <ToggleGroupItem value="30">30Qs</ToggleGroupItem>
                </ToggleGroup>
              </div>
            </div>
            
          </CardContent>
          <CardFooter>
            <Button className="w-full rounded-md bg-primary px-4 py-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90" asChild render={<Link to="/quiz-session" />}>
                <Play className="w-4 h-4 mr-2" data-icon="inline-start" />
                Start Practice Session
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <div className="size-15 bg-primary/10 items-center justify-center mb-4 flex rounded-md">
              <Timer className="size-8" />
            </div>
            <CardTitle className="text-2xl font-semibold">Mock Exam</CardTitle>
            <CardAction><Badge variant="secondary">STREAK ELIGIBLE</Badge></CardAction>
            <CardDescription className="text-xs font-semibold">
              12 QUESTIONS • STRICT TIMER • FULL EXAM SIM
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm pb-6">
              Simulates official PRC Board Examination conditions. Strict 12-minute countdown timer with comprehensive weighted grading and passing benchmark at 70%.
            </p>
            <Card className="flex flex-col gap-2 px-4 py-2">
              <p className="text-xs">
                <span className="font-semibold">Pass Benchmark: </span>70% or higher
              </p>
              <p className="text-xs">
                <span className="font-semibold">Time Limit: </span>60 seconds per question
              </p>
            </Card>
          </CardContent>
          <CardFooter>
            <Button className="w-full rounded-md bg-primary px-4 py-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              <Play className="w-4 h-4 mr-2" data-icon="inline-start" />
              Start Mock Exam
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

export default Quizzes