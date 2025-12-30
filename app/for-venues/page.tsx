import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  MapPin,
  Users,
  Calendar,
  Star,
  Search,
  Filter,
  MessageSquare,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Building,
} from "lucide-react"

const featuredBands = [
  {
    id: 1,
    name: "The Midnight Echoes",
    genre: "Alternative Rock",
    location: "Milwaukee, WI",
    rating: 4.8,
    followers: 1200,
    image: "/images/1.jpg",
    recentShows: 15,
    availability: "Available weekends",
    priceRange: "$800-1500",
  },
  {
    id: 2,
    name: "Neon Skyline",
    genre: "Synth Pop",
    location: "Los Angeles, CA",
    rating: 4.6,
    followers: 2800,
    image: "/images/2.jpg",
    recentShows: 23,
    availability: "Touring West Coast",
    priceRange: "$1200-2000",
  },
  {
    id: 3,
    name: "Velvet Thunder",
    genre: "Indie Rock",
    location: "Austin, TX",
    rating: 4.7,
    followers: 3500,
    image: "/images/3.jpg",
    recentShows: 31,
    availability: "Available nationwide",
    priceRange: "$1500-2500",
  },
]

export default function ForVenuesPage() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-blue-900/20 via-background to-purple-900/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <Badge className="w-fit bg-gradient-to-r from-blue-600 to-purple-600">For Venues</Badge>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Discover Local Talent
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Connect with talented bands in your area. Find the perfect acts for your venue, from intimate acoustic
                  sets to high-energy rock shows.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Browse Bands
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline">
                  Create Venue Profile
                </Button>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Verified bands</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Direct booking</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>No booking fees</span>
                </div>
              </div>
            </div>
            <div className="mx-auto lg:ml-auto">
              <div className="relative w-full max-w-[500px] aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/6.jpg"
                  alt="Live music venue"
                  width={500}
                  height={400}
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Bookings This Month</span>
                      <TrendingUp className="h-4 w-4" />
                    </div>
                    <div className="text-2xl font-bold">47</div>
                    <div className="text-xs opacity-90">+23% from last month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="w-full py-12 border-b">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <h2 className="text-3xl font-bold tracking-tighter">Find the Perfect Band</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Search by genre, location, availability, and more to find bands that match your venue's style.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search bands, genres, or locations..." className="pl-8" />
              </div>
              <Button>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
                Rock
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
                Jazz
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
                Folk
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
                Electronic
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
                Available This Week
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10">
                Local Bands
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Bands */}
      <section className="w-full py-12">
        <div className="container px-4 md:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tighter">Featured Bands</h2>
              <p className="text-muted-foreground mt-1">Top-rated bands available for booking</p>
            </div>
            <Link href="/explore">
              <Button variant="outline">View All Bands</Button>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredBands.map((band) => (
              <Card key={band.id} className="hover:shadow-lg transition-shadow">
                <div className="relative aspect-video w-full">
                  <Image
                    src={band.image || "/placeholder.svg"}
                    alt={band.name}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-green-500">Available</Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-bold text-lg">{band.name}</h3>
                      <p className="text-sm text-muted-foreground">{band.genre}</p>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{band.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{band.rating}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Recent Shows:</span>
                        <span className="font-medium">{band.recentShows}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Followers:</span>
                        <span className="font-medium">{band.followers.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Price Range:</span>
                        <span className="font-medium">{band.priceRange}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <p className="text-sm text-muted-foreground mb-3">{band.availability}</p>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <MessageSquare className="h-3 w-3 mr-1" />
                          Contact
                        </Button>
                        <Link href={`/band/${band.name.toLowerCase().replace(/\s+/g, "-")}`}>
                          <Button size="sm" variant="outline">
                            View Profile
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features for Venues */}
      <section className="w-full py-12 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter">Why Venues Choose SETLIST</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Everything you need to discover, connect with, and book talented bands for your venue.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                  <Search className="h-6 w-6" />
                </div>
                <CardTitle>Advanced Search</CardTitle>
                <CardDescription>
                  Filter bands by genre, location, availability, price range, and performance history.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                  <Star className="h-6 w-6" />
                </div>
                <CardTitle>Verified Reviews</CardTitle>
                <CardDescription>
                  Read authentic reviews from other venues and fans to make informed booking decisions.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <CardTitle>Direct Communication</CardTitle>
                <CardDescription>
                  Contact bands directly through our platform to discuss availability and requirements.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                  <Calendar className="h-6 w-6" />
                </div>
                <CardTitle>Booking Management</CardTitle>
                <CardDescription>
                  Manage your bookings, track upcoming shows, and maintain relationships with bands.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                  <Users className="h-6 w-6" />
                </div>
                <CardTitle>Audience Insights</CardTitle>
                <CardDescription>
                  See which bands draw crowds and match your venue's demographic and style.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                  <Building className="h-6 w-6" />
                </div>
                <CardTitle>Venue Profiles</CardTitle>
                <CardDescription>
                  Create your venue profile to attract bands and showcase your space to musicians.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="w-full py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter">Success Stories</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              See how venues are using SETLIST to discover amazing talent and fill their calendars.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Building className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold">The Echo Chamber</h3>
                    <p className="text-sm text-muted-foreground">Milwaukee, WI</p>
                  </div>
                </div>
                <blockquote className="text-sm italic mb-4">
                  "SETLIST helped us discover incredible local talent we never would have found otherwise. We've booked
                  15 new bands this year and our attendance has increased by 40%."
                </blockquote>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>47 shows booked</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    <span>+40% attendance</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Building className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold">Blue Moon Tavern</h3>
                    <p className="text-sm text-muted-foreground">Austin, TX</p>
                  </div>
                </div>
                <blockquote className="text-sm italic mb-4">
                  "The review system is fantastic. We can see which bands consistently deliver great performances. Our
                  customers love the variety of acts we've been able to book."
                </blockquote>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>4.9 venue rating</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span>32 bands booked</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Building className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold">Riverside Amphitheater</h3>
                    <p className="text-sm text-muted-foreground">Seattle, WA</p>
                  </div>
                </div>
                <blockquote className="text-sm italic mb-4">
                  "SETLIST streamlined our booking process completely. We can now easily find bands that match our venue
                  size and audience. The direct messaging feature is a game-changer."
                </blockquote>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MessageSquare className="h-3 w-3" />
                    <span>Direct bookings</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>85% capacity</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center text-white">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Ready to Discover Great Bands?
              </h2>
              <p className="max-w-[600px] md:text-xl/relaxed">
                Join hundreds of venues using SETLIST to find and book talented musicians.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/explore">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-white/90">
                  Browse Bands Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                Create Venue Profile
              </Button>
            </div>
            <div className="flex items-center gap-6 text-sm opacity-90 mt-4">
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4" />
                <span>Free to browse</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4" />
                <span>No booking fees</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4" />
                <span>Verified bands</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
