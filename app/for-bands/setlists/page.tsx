import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Music,
  Plus,
  Search,
  Calendar,
  MapPin,
  Clock,
  Copy,
  Edit,
  Trash2,
  Star,
  Play,
  MoreHorizontal,
} from "lucide-react"

const setlists = [
  {
    id: "midnight-echoes-crystal-2023",
    name: "Crystal Ballroom - June 2023",
    venue: "The Crystal Ballroom",
    location: "Portland, OR",
    date: "2023-06-15",
    duration: "75 minutes",
    songs: [
      { title: "Midnight Drive", duration: "3:45", key: "Am", tempo: 120 },
      { title: "Echoes of You", duration: "4:12", key: "C", tempo: 95 },
      { title: "City Lights", duration: "3:58", key: "G", tempo: 110 },
      { title: "Neon Dreams", duration: "4:25", key: "Em", tempo: 105 },
      { title: "Electric Pulse", duration: "3:33", key: "D", tempo: 130 },
      { title: "Shadows & Light", duration: "5:15", key: "Bm", tempo: 85 },
      { title: "Digital Heart", duration: "3:47", key: "F", tempo: 115 },
      { title: "Midnight Drive (Encore)", duration: "4:02", key: "Am", tempo: 120 },
    ],
    rating: 4.8,
    reviews: 23,
    status: "performed",
  },
  {
    id: "midnight-echoes-doug-fir-2023",
    name: "Doug Fir Lounge - May 2023",
    venue: "Doug Fir Lounge",
    location: "Portland, OR",
    date: "2023-05-28",
    duration: "45 minutes",
    songs: [
      { title: "City Lights", duration: "3:58", key: "G", tempo: 110 },
      { title: "Echoes of You", duration: "4:12", key: "C", tempo: 95 },
      { title: "Electric Pulse", duration: "3:33", key: "D", tempo: 130 },
      { title: "Neon Dreams", duration: "4:25", key: "Em", tempo: 105 },
      { title: "Midnight Drive", duration: "3:45", key: "Am", tempo: 120 },
    ],
    rating: 4.6,
    reviews: 15,
    status: "performed",
  },
  {
    id: "midnight-echoes-crocodile-2023",
    name: "The Crocodile - July 2023",
    venue: "The Crocodile",
    location: "Seattle, WA",
    date: "2023-07-22",
    duration: "60 minutes",
    songs: [
      { title: "Digital Heart", duration: "3:47", key: "F", tempo: 115 },
      { title: "Midnight Drive", duration: "3:45", key: "Am", tempo: 120 },
      { title: "Echoes of You", duration: "4:12", key: "C", tempo: 95 },
      { title: "City Lights", duration: "3:58", key: "G", tempo: 110 },
      { title: "Neon Dreams", duration: "4:25", key: "Em", tempo: 105 },
      { title: "Shadows & Light", duration: "5:15", key: "Bm", tempo: 85 },
      { title: "Electric Pulse", duration: "3:33", key: "D", tempo: 130 },
    ],
    rating: null,
    reviews: 0,
    status: "planned",
  },
  {
    id: "midnight-echoes-template",
    name: "Standard Set Template",
    venue: null,
    location: null,
    date: null,
    duration: "50 minutes",
    songs: [
      { title: "Midnight Drive", duration: "3:45", key: "Am", tempo: 120 },
      { title: "City Lights", duration: "3:58", key: "G", tempo: 110 },
      { title: "Echoes of You", duration: "4:12", key: "C", tempo: 95 },
      { title: "Electric Pulse", duration: "3:33", key: "D", tempo: 130 },
      { title: "Neon Dreams", duration: "4:25", key: "Em", tempo: 105 },
    ],
    rating: null,
    reviews: 0,
    status: "template",
  },
]

export default function SetlistsPage() {
  const performedSetlists = setlists.filter((s) => s.status === "performed")
  const plannedSetlists = setlists.filter((s) => s.status === "planned")
  const templates = setlists.filter((s) => s.status === "template")

  return (
    <main className="flex-1">
      <div className="container px-4 md:px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Setlist Manager</h1>
            <p className="text-muted-foreground mt-1">Create and manage your performance setlists</p>
          </div>
          <div className="flex gap-2">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Setlist
            </Button>
            <Button variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Create Template
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Setlists</p>
                  <p className="text-2xl font-bold">{setlists.length}</p>
                </div>
                <Music className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Performed</p>
                  <p className="text-2xl font-bold">{performedSetlists.length}</p>
                </div>
                <Play className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Planned</p>
                  <p className="text-2xl font-bold">{plannedSetlists.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Templates</p>
                  <p className="text-2xl font-bold">{templates.length}</p>
                </div>
                <Copy className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search setlists..." className="pl-8" />
        </div>

        {/* Setlists Grid */}
        <div className="space-y-8">
          {/* Performed Setlists */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Recent Performances</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {performedSetlists.map((setlist) => (
                <Card key={setlist.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{setlist.name}</CardTitle>
                        <CardDescription className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>{setlist.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(setlist.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{setlist.duration}</span>
                          </div>
                        </CardDescription>
                      </div>
                      <Badge className="bg-green-500">Performed</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Songs ({setlist.songs.length})</h4>
                      <div className="space-y-1">
                        {setlist.songs.slice(0, 3).map((song, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <span>
                              {index + 1}. {song.title}
                            </span>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <span>{song.key}</span>
                              <span>{song.duration}</span>
                            </div>
                          </div>
                        ))}
                        {setlist.songs.length > 3 && (
                          <div className="text-sm text-muted-foreground">+{setlist.songs.length - 3} more songs</div>
                        )}
                      </div>
                    </div>

                    {setlist.rating && (
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{setlist.rating}</span>
                        <span className="text-sm text-muted-foreground">({setlist.reviews} reviews)</span>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Link href={`/for-bands/setlists/${setlist.id}`}>
                        <Button size="sm">View Details</Button>
                      </Link>
                      <Button size="sm" variant="outline">
                        <Copy className="h-3 w-3 mr-1" />
                        Duplicate
                      </Button>
                      <Button size="sm" variant="ghost">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Planned Setlists */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Upcoming Shows</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {plannedSetlists.map((setlist) => (
                <Card key={setlist.id} className="hover:shadow-md transition-shadow border-primary/20">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{setlist.name}</CardTitle>
                        <CardDescription className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>{setlist.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(setlist.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{setlist.duration}</span>
                          </div>
                        </CardDescription>
                      </div>
                      <Badge className="bg-blue-500">Planned</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Songs ({setlist.songs.length})</h4>
                      <div className="space-y-1">
                        {setlist.songs.slice(0, 3).map((song, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <span>
                              {index + 1}. {song.title}
                            </span>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <span>{song.key}</span>
                              <span>{song.duration}</span>
                            </div>
                          </div>
                        ))}
                        {setlist.songs.length > 3 && (
                          <div className="text-sm text-muted-foreground">+{setlist.songs.length - 3} more songs</div>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link href={`/for-bands/setlists/${setlist.id}`}>
                        <Button size="sm">Edit Setlist</Button>
                      </Link>
                      <Button size="sm" variant="outline">
                        <Copy className="h-3 w-3 mr-1" />
                        Duplicate
                      </Button>
                      <Button size="sm" variant="ghost">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Templates */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Setlist Templates</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {templates.map((setlist) => (
                <Card key={setlist.id} className="hover:shadow-md transition-shadow border-dashed">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{setlist.name}</CardTitle>
                        <CardDescription className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{setlist.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Music className="h-3 w-3" />
                            <span>{setlist.songs.length} songs</span>
                          </div>
                        </CardDescription>
                      </div>
                      <Badge variant="outline">Template</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Songs ({setlist.songs.length})</h4>
                      <div className="space-y-1">
                        {setlist.songs.map((song, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <span>
                              {index + 1}. {song.title}
                            </span>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <span>{song.key}</span>
                              <span>{song.duration}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm">
                        <Copy className="h-3 w-3 mr-1" />
                        Use Template
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
