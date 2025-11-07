"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Loader2, CheckCircle2 } from "lucide-react"

export default function SurveysPage({ userId }: { userId?: number }) {
  const [surveys, setSurveys] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [answering, setAnswering] = useState<Record<string, boolean>>({})

  useEffect(() => {
    fetchSurveys()
  }, [userId])

  const fetchSurveys = async () => {
    try {
      const response = await fetch(`/api/surveys?userId=${userId}`)
      const data = await response.json()
      setSurveys(data)
    } catch (error) {
      console.error("Error fetching surveys:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAnswer = async (surveyId: string, answers: any) => {
    setAnswering((prev) => ({ ...prev, [surveyId]: true }))
    try {
      const response = await fetch(`/api/surveys/${surveyId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, answers }),
      })
      if (response.ok) {
        fetchSurveys()
      }
    } catch (error) {
      console.error("Error submitting survey:", error)
    } finally {
      setAnswering((prev) => ({ ...prev, [surveyId]: false }))
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-lg font-semibold">Active Surveys</h2>
        <Badge variant="secondary">{surveys.length}</Badge>
      </div>

      {surveys.length ? (
        surveys.map((survey: any) => (
          <Card key={survey._id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="text-base">{survey.title}</CardTitle>
                  <CardDescription className="text-xs mt-1">{survey.description}</CardDescription>
                </div>
                {survey.hasResponded && <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                {survey.questions?.map((question: any, idx: number) => (
                  <div key={idx}>
                    <p className="text-sm font-medium mb-1">{question.text}</p>
                    <div className="space-y-1">
                      {question.options?.map((option: string, optIdx: number) => (
                        <label key={optIdx} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name={`question-${idx}`}
                            className="w-4 h-4"
                            disabled={survey.hasResponded}
                          />
                          <span className="text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {!survey.hasResponded && (
                <Button
                  onClick={() => handleAnswer(survey._id, {})}
                  disabled={answering[survey._id]}
                  className="w-full"
                >
                  {answering[survey._id] ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Response"
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        ))
      ) : (
        <Card className="border-dashed">
          <CardContent className="pt-6 text-center">
            <p className="text-sm text-muted-foreground">No active surveys</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
