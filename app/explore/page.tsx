import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Star, Music, Filter, TrendingUp, Calendar, Flame } from "lucide-react"
import { BandCard } from "@/components/band-card"
import { GenreFilter } from "@/components/genre-filter"
import { LocationFilter } from "@/components/location-filter"

export default function ExplorePage() {
  return (
    <main className="flex-1">
      <div className="container px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Discover Bands</h1>
            <p className="text-muted-foreground mt-1">Find your next favorite band</p>
          </div>
          <div className="flex gap-2">
            <div className="relative w-full md:w-[300px]">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search bands..." className="pl-8" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
              <span className="sr-only">Filter</span>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="for-you" className="space-y-6">
          <TabsList>
            <TabsTrigger value="for-you">
              <Music className="h-4 w-4 mr-2" />
              For You
            </TabsTrigger>
            <TabsTrigger value="trending">
              <TrendingUp className="h-4 w-4 mr-2" />
              Trending
            </TabsTrigger>
            <TabsTrigger value="nearby">
              <MapPin className="h-4 w-4 mr-2" />
              Nearby
            </TabsTrigger>
            <TabsTrigger value="upcoming">
              <Calendar className="h-4 w-4 mr-2" />
              Upcoming Shows
            </TabsTrigger>
          </TabsList>

          <div className="grid md:grid-cols-[240px_1fr] gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-3">Genres</h3>
                <GenreFilter />
              </div>
              <div>
                <h3 className="font-medium mb-3">Location</h3>
                <LocationFilter />
              </div>
              <div>
                <h3 className="font-medium mb-3">Rating</h3>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="h-8 bg-transparent">
                    <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                    4+
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 bg-transparent">
                    <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                    3+
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <TabsContent value="for-you" className="m-0">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Recommended for You</h2>
                    <Button variant="link" className="text-primary">
                      View All
                    </Button>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <BandCard
                      name="The Midnight Echoes"
                      imageUrl="/images/1.jpg"
                      genre="Alternative Rock"
                      location="Milwaukee, WI"
                      rating={4.8}
                      slug="the-midnight-echoes"
                    />
                    <BandCard
                      name="Neon Skyline"
                      imageUrl="/images/2.jpg"
                      genre="Synth Pop"
                      location="Los Angeles, CA"
                      rating={4.6}
                      slug="neon-skyline"
                    />
                    <BandCard
                      name="Velvet Thunder"
                      imageUrl="/images/3.jpg"
                      genre="Indie Rock"
                      location="Austin, TX"
                      rating={4.7}
                      slug="velvet-thunder"
                    />
                  </div>
                </div>

                <div className="mt-10">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Based on Your Taste</h2>
                    <Button variant="link" className="text-primary">
                      View All
                    </Button>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <BandCard
                      name="Crystal Waves"
                      imageUrl="/images/4.jpg"
                      genre="Dream Pop"
                      location="Seattle, WA"
                      rating={4.5}
                      slug="crystal-waves"
                    />
                    <BandCard
                      name="Lunar Phase"
                      imageUrl="/images/5.jpg"
                      genre="Post-Rock"
                      location="Chicago, IL"
                      rating={4.3}
                      slug="lunar-phase"
                    />
                    <BandCard
                      name="Electric Pulse"
                      imageUrl="/images/6.jpg"
                      genre="Electronic Rock"
                      location="Denver, CO"
                      rating={4.4}
                      slug="electric-pulse"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="trending" className="m-0">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Trending This Week</h2>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <BandCard
                      name="Cosmic Drift"
                      imageUrl="/images/6.jpg"
                      genre="Psychedelic Rock"
                      location="San Francisco, CA"
                      rating={4.9}
                      slug="cosmic-drift"
                      badge={
                        <Badge className="bg-orange-500">
                          <Flame className="h-3 w-3 mr-1" /> Hot
                        </Badge>
                      }
                    />
                    <BandCard
                      name="The Midnight Echoes"
                      imageUrl="/images/1.jpg"
                      genre="Alternative Rock"
                      location="Milwaukee, WI"
                      rating={4.8}
                      slug="the-midnight-echoes"
                      badge={
                        <Badge className="bg-orange-500">
                          <Flame className="h-3 w-3 mr-1" /> Hot
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Neon Skyline"
                      imageUrl="/images/2.jpg"
                      genre="Synth Pop"
                      location="Los Angeles, CA"
                      rating={4.6}
                      slug="neon-skyline"
                      badge={
                        <Badge className="bg-orange-500">
                          <Flame className="h-3 w-3 mr-1" /> Hot
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Velvet Thunder"
                      imageUrl="/images/3.jpg"
                      genre="Indie Rock"
                      location="Austin, TX"
                      rating={4.7}
                      slug="velvet-thunder"
                    />
                    <BandCard
                      name="Crystal Waves"
                      imageUrl="/images/4.jpg"
                      genre="Dream Pop"
                      location="Seattle, WA"
                      rating={4.5}
                      slug="crystal-waves"
                    />
                    <BandCard
                      name="Lunar Phase"
                      imageUrl="/images/5.jpg"
                      genre="Post-Rock"
                      location="Chicago, IL"
                      rating={4.3}
                      slug="lunar-phase"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="nearby" className="m-0">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Bands Near Milwaukee, WI</h2>
                    <Button variant="outline" size="sm">
                      <MapPin className="h-4 w-4 mr-2" />
                      Change Location
                    </Button>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <BandCard
                      name="The Midnight Echoes"
                      imageUrl="/images/1.jpg"
                      genre="Alternative Rock"
                      location="Milwaukee, WI"
                      rating={4.8}
                      slug="the-midnight-echoes"
                      badge={
                        <Badge className="bg-green-500">
                          <MapPin className="h-3 w-3 mr-1" /> 0.5 mi
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Forest Reverie"
                      imageUrl="/images/2.jpg"
                      genre="Folk Rock"
                      location="Milwaukee, WI"
                      rating={4.2}
                      slug="forest-reverie"
                      badge={
                        <Badge className="bg-green-500">
                          <MapPin className="h-3 w-3 mr-1" /> 1.2 mi
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Emerald City Sound"
                      imageUrl="/images/3.jpg"
                      genre="Indie Folk"
                      location="Milwaukee, WI"
                      rating={4.4}
                      slug="emerald-city-sound"
                      badge={
                        <Badge className="bg-green-500">
                          <MapPin className="h-3 w-3 mr-1" /> 2.8 mi
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Rainy Day Reverie"
                      imageUrl="/images/4.jpg"
                      genre="Ambient Rock"
                      location="Vancouver, WA"
                      rating={4.1}
                      slug="rainy-day-reverie"
                      badge={
                        <Badge>
                          <MapPin className="h-3 w-3 mr-1" /> 8.5 mi
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Crystal Waves"
                      imageUrl="/images/5.jpg"
                      genre="Dream Pop"
                      location="Seattle, WA"
                      rating={4.5}
                      slug="crystal-waves"
                      badge={
                        <Badge>
                          <MapPin className="h-3 w-3 mr-1" /> 175 mi
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Cascade Collective"
                      imageUrl="/images/6.jpg"
                      genre="Experimental"
                      location="Eugene, OR"
                      rating={4.0}
                      slug="cascade-collective"
                      badge={
                        <Badge>
                          <MapPin className="h-3 w-3 mr-1" /> 110 mi
                        </Badge>
                      }
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="upcoming" className="m-0">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Bands with Upcoming Shows</h2>
                    <Button variant="outline" size="sm">
                      <Calendar className="h-4 w-4 mr-2" />
                      This Week
                    </Button>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <BandCard
                      name="The Midnight Echoes"
                      imageUrl="/images/1.jpg"
                      genre="Alternative Rock"
                      location="Milwaukee, WI"
                      rating={4.8}
                      slug="the-midnight-echoes"
                      badge={
                        <Badge className="bg-purple-500">
                          <Calendar className="h-3 w-3 mr-1" /> Jun 15
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Neon Skyline"
                      imageUrl="/images/2.jpg"
                      genre="Synth Pop"
                      location="Los Angeles, CA"
                      rating={4.6}
                      slug="neon-skyline"
                      badge={
                        <Badge className="bg-purple-500">
                          <Calendar className="h-3 w-3 mr-1" /> Jun 16
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Velvet Thunder"
                      imageUrl="/images/3.jpg"
                      genre="Indie Rock"
                      location="Austin, TX"
                      rating={4.7}
                      slug="velvet-thunder"
                      badge={
                        <Badge className="bg-purple-500">
                          <Calendar className="h-3 w-3 mr-1" /> Jun 17
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Crystal Waves"
                      imageUrl="/images/4.jpg"
                      genre="Dream Pop"
                      location="Seattle, WA"
                      rating={4.5}
                      slug="crystal-waves"
                      badge={
                        <Badge className="bg-purple-500">
                          <Calendar className="h-3 w-3 mr-1" /> Jun 18
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Lunar Phase"
                      imageUrl="/images/5.jpg"
                      genre="Post-Rock"
                      location="Chicago, IL"
                      rating={4.3}
                      slug="lunar-phase"
                      badge={
                        <Badge className="bg-purple-500">
                          <Calendar className="h-3 w-3 mr-1" /> Jun 19
                        </Badge>
                      }
                    />
                    <BandCard
                      name="Electric Pulse"
                      imageUrl="/images/6.jpg"
                      genre="Electronic Rock"
                      location="Denver, CO"
                      rating={4.4}
                      slug="electric-pulse"
                      badge={
                        <Badge className="bg-purple-500">
                          <Calendar className="h-3 w-3 mr-1" /> Jun 20
                        </Badge>
                      }
                    />
                  </div>
                </div>
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>
    </main>
  )
}
