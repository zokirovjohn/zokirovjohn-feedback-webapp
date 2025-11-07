"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Loader2, Plus, AlertCircle } from "lucide-react"

export default function TicketsPage({ userId }: { userId?: number }) {
  const [tickets, setTickets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchTickets()
  }, [userId])

  const fetchTickets = async () => {
    try {
      const response = await fetch(`/api/tickets?userId=${userId}`)
      const data = await response.json()
      setTickets(data)
    } catch (error) {
      console.error("Error fetching tickets:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const response = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, title, description }),
      })
      if (response.ok) {
        setTitle("")
        setDescription("")
        fetchTickets()
      }
    } catch (error) {
      console.error("Error creating ticket:", error)
    } finally {
      setSubmitting(false)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      open: "bg-secondary text-secondary-foreground",
      in_progress: "bg-accent text-accent-foreground",
      resolved: "bg-primary text-primary-foreground",
      closed: "bg-muted text-muted-foreground",
    }
    return colors[status] || colors.open
  }

  if (loading && !tickets.length) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Create Ticket Form */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Create New Ticket</CardTitle>
          <CardDescription>Report an issue or submit a suggestion</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              placeholder="Ticket title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="text-sm"
            />
            <textarea
              placeholder="Describe your issue or suggestion..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={3}
              className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background text-foreground"
            />
            <Button type="submit" disabled={submitting} className="w-full">
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Submit Ticket
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Tickets List */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold px-1">My Tickets</h3>
        {tickets.length ? (
          tickets.map((ticket: any) => (
            <Card key={ticket._id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="text-sm font-medium flex-1">{ticket.title}</h4>
                  <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{ticket.description}</p>
                <p className="text-xs text-muted-foreground">{new Date(ticket.createdAt).toLocaleDateString()}</p>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="border-dashed">
            <CardContent className="pt-6 text-center">
              <AlertCircle className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">No tickets yet</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
