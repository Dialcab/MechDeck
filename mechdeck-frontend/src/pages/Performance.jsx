import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

function Performance() {
  return (
    <div className="flex flex-col h-full p-8">
      <p className="font-bold text-3xl">Performance and Analytics</p>
      <p className="text-sm text-muted-foreground mt-2">
        In-depth evaluation of your assessment scores, subject proficiencies, and exam readiness.
      </p>

      <div className="grid grid-cols-4 gap-4 mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-bold">OVERALL ACCURACY</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">73%</p>
            <p className="text-xs text-muted-foreground pt-2">
              +3.5% vs target benchmark (75%)
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-bold">QUESTION SOLVED</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">360</p>
            <p className="text-xs text-muted-foreground pt-2">
              Across 24 completed sessions
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-bold">STRONGEST SUBJECT</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">CC2: PIPE</p>
            <p className="text-xs text-muted-foreground pt-2">
              82% mastery accuracy
            </p>
          </CardContent>
        </Card> 
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-bold">PRIORITY FOCUSED</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">CC1: MEEBES</p>
            <p className="text-xs text-muted-foreground pt-2">
              64% accuracy (Priority drill recommended)
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-8">
        <Card>
          Add Recharts Here
        </Card>
        <Card>
          Add Progression Bar Here
        </Card>
      </div>
    </div>
  )
}

export default Performance