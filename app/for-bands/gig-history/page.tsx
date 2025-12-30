import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  Calendar,
  MapPin,
  Star,
  Users,
  DollarSign,
  Clock,
  Music,
  TrendingUp,
  Plus,
  Search,
  Filter,
  Download,
  BarChart3,
} from "lucide-react"

const gigHistory = [
  {
    id: 1,
    venue: "The Crystal Ballroom",
    location: "Milwaukee, WI",
    date: "2023-06-15",
    time: "8:00 PM",
    type: "Headliner",
    attendance: 450,
    capacity: 500,
    payment: 2500,
    rating: 4.8,
    reviews: 23,
    setlistId: "midnight-echoes-crystal-2023",
    status: "completed",
  },
  {
    id: 2,
    venue: "Doug Fir Lounge",
    location: "Milwaukee, WI",
    date: "2023-05-28",
    time: "9:30 PM",
    type: "Support",
    attendance: 280,
    capacity: 300,
    payment: 800,
    rating: 4.6,
    reviews: 15,
    setlistId: "midnight-echoes-doug-fir-2023",
    status: "completed",
  },
  {
    id: 3,
    venue: "The Crocodile",
    location: "Seattle, WA",
    date: "2023-07-22",
    time: "7:00 PM",
    type: "Headliner",
    attendance: null,
    capacity: 400,
    payment: 2000,
    rating: null,
    reviews: 0,
    setlistId: null,
    status: "upcoming",
  },
  {
    id: 4,
    venue: "The Independent",
    location: "San Francisco, CA",
    date: "2023-04-10",
    time: "8:30 PM",
    type: "Co-headliner",
    attendance: 320,
    capacity: 350,
    payment: 1500,
    rating: 4.9,
    reviews: 31,
    setlistId: "midnight-echoes-independent-2023",
    status: "completed",
  },
]

export default function GigHistoryPage() {
  const completedGigs = gigHistory.filter((gig) => gig.status === "completed")
  const upcomingGigs = gigHistory.filter((gig) => gig.status === "upcoming")

  const totalEarnings = completedGigs.reduce((sum, gig) => sum + gig.payment, 0)
  const totalAttendance = completedGigs.reduce((sum, gig) => sum + (gig.attendance || 0), 0)
  const averageRating = completedGigs.reduce((sum, gig) => sum + (gig.rating || 0), 0) / completedGigs.length

  return (
    <main className="flex-1">
      <div className="container px-4 md:px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gig History</h1>
            <p className="text-muted-foreground mt-1">Track your performances and build your reputation</p>
          </div>
          <div className="flex gap-2">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Gig
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Gigs</p>
                  <p className="text-2xl font-bold">{gigHistory.length}</p>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>+3 this month</span>
                  </div>
                </div>
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Music className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Earnings</p>
                  <p className="text-2xl font-bold">${totalEarnings.toLocaleString()}</p>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>+$2,500 this month</span>
                  </div>
                </div>
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <DollarSign className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Attendance</p>
                  <p className="text-2xl font-bold">{totalAttendance.toLocaleString()}</p>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>+450 this month</span>
                  </div>
                </div>
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                  <p className="text-2xl font-bold">{averageRating.toFixed(1)}</p>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>Excellent</span>
                  </div>
                </div>
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Star className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search venues, locations..." className="pl-8" />
          </div>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>

        {/* Gig History Tabs */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Gigs ({gigHistory.length})</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming ({upcomingGigs.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({completedGigs.length})</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {gigHistory.map((gig) => (
              <Card key={gig.id} className={gig.status === "upcoming" ? "border-primary/50" : ""}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold">{gig.venue}</h3>
                        <Badge variant={gig.type === "Headliner" ? "default" : "secondary"}>{gig.type}</Badge>
                        {gig.status === "upcoming" && <Badge className="bg-green-500">Upcoming</Badge>}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{gig.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(gig.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{gig.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 lg:items-center">
                      {gig.status === "completed" && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-sm text-muted-foreground">Attendance</div>
                            <div className="font-semibold">
                              {gig.attendance}/{gig.capacity}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Payment</div>
                            <div className="font-semibold">${gig.payment}</div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Rating</div>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-semibold">{gig.rating}</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Reviews</div>
                            <div className="font-semibold">{gig.reviews}</div>
                          </div>
                        </div>
                      )}

                      {gig.status === "upcoming" && (
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div>
                            <div className="text-sm text-muted-foreground">Capacity</div>
                            <div className="font-semibold">{gig.capacity}</div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Payment</div>
                            <div className="font-semibold">${gig.payment}</div>
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2">
                        {gig.setlistId && (
                          <Link href={`/for-bands/setlists/${gig.setlistId}`}>
                            <Button variant="outline" size="sm">
                              View Setlist
                            </Button>
                          </Link>
                        )}
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-4">
            {upcomingGigs.map((gig) => (
              <Card key={gig.id} className="border-primary/50">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold">{gig.venue}</h3>
                        <Badge variant={gig.type === "Headliner" ? "default" : "secondary"}>{gig.type}</Badge>
                        <Badge className="bg-green-500">Upcoming</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{gig.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(gig.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{gig.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button>Create Setlist</Button>
                      <Button variant="outline">Edit Details</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {completedGigs.map((gig) => (
              <Card key={gig.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold">{gig.venue}</h3>
                        <Badge variant={gig.type === "Headliner" ? "default" : "secondary"}>{gig.type}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{gig.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(gig.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-sm text-muted-foreground">Attendance</div>
                        <div className="font-semibold">
                          {gig.attendance}/{gig.capacity}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Payment</div>
                        <div className="font-semibold">${gig.payment}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Rating</div>
                        <div className="flex items-center gap-1 justify-center">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{gig.rating}</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Reviews</div>
                        <div className="font-semibold">{gig.reviews}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Performance Trends
                  </CardTitle>
                  <CardDescription>Your gig performance over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Average Attendance Rate</span>
                      <span className="font-semibold">89%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Repeat Venues</span>
                      <span className="font-semibold">3</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Best Month</span>
                      <span className="font-semibold">June 2023</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Top Location</span>
                      <span className="font-semibold">Milwaukee, WI</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Revenue Breakdown</CardTitle>
                  <CardDescription>Earnings by gig type</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Headliner Shows</span>
                      <span className="font-semibold">$4,500 (75%)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Co-headliner</span>
                      <span className="font-semibold">$1,500 (25%)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Support Slots</span>
                      <span className="font-semibold">$800 (13%)</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="font-semibold">Total</span>
                      <span className="font-semibold">${totalEarnings.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
