import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Music,
  Users,
  MapPin,
  Calendar,
  Star,
  TrendingUp,
  ShoppingBag,
  BarChart3,
  MessageSquare,
  Ticket,
} from "lucide-react"

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-background to-background/80 border-b">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                  Where Small Bands Make a Big Impact
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  SETLIST helps emerging musicians showcase their talent, connect with fans, and grow their audience.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/explore">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    Discover Bands
                  </Button>
                </Link>
                <Link href="/for-bands">
                  <Button size="lg" variant="outline">
                    Create Band Profile
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mx-auto lg:ml-auto flex items-center justify-center">
              <div className="relative w-full max-w-[500px] aspect-video rounded-xl overflow-hidden shadow-2xl shadow-purple-900/20">
                <Image
                  src="/images/1.jpg"
                  alt="The Midnight Echoes performing on stage"
                  width={600}
                  height={400}
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <Star className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />
                    <span className="text-sm font-medium">(128 reviews)</span>
                  </div>
                  <h3 className="text-lg font-bold">The Midnight Echoes</h3>
                  <p className="text-sm opacity-90">Alternative Rock • Milwaukee, WI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Platform Features</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Everything Bands Need to Grow</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                SETLIST provides all the tools bands need to showcase their talent, connect with fans, and take their
                career to the next level.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
            <Card className="bg-background/50 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Band Profiles</h3>
                <p className="text-muted-foreground">Create detailed profiles for your band and each band member.</p>
              </CardContent>
            </Card>
            <Card className="bg-background/50 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Music className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Music & Videos</h3>
                <p className="text-muted-foreground">
                  Upload your tracks and performance videos to showcase your sound.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-background/50 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Star className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Ratings & Reviews</h3>
                <p className="text-muted-foreground">Receive feedback from fans and build your reputation.</p>
              </CardContent>
            </Card>
            <Card className="bg-background/50 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Calendar className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Shows & Gigs</h3>
                <p className="text-muted-foreground">Post your upcoming performances and tour dates.</p>
              </CardContent>
            </Card>
            <Card className="bg-background/50 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Location-Based</h3>
                <p className="text-muted-foreground">Connect with local fans and discover bands in your area.</p>
              </CardContent>
            </Card>
            <Card className="bg-background/50 backdrop-blur-sm border-primary/20">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Trending & Popular</h3>
                <p className="text-muted-foreground">Get featured in trending sections as your popularity grows.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Expansion Features */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary">Coming Soon</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Additional Features & Expansion
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We're constantly improving SETLIST with new features to help bands grow their audience.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Collaboration Hub</h3>
              <p className="text-muted-foreground">Connect with other musicians, venues, and producers.</p>
            </div>
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Booking & Contact</h3>
              <p className="text-muted-foreground">Allow event organizers to reach out directly for gigs.</p>
            </div>
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Merch Store</h3>
              <p className="text-muted-foreground">Sell merchandise like T-shirts, vinyl, or digital downloads.</p>
            </div>
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Star className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Fan Memberships</h3>
              <p className="text-muted-foreground">Offer premium content and exclusive access to dedicated fans.</p>
            </div>
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Ticket className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Event Calendar & Tickets</h3>
              <p className="text-muted-foreground">Let fans buy tickets directly through the platform.</p>
            </div>
            <div className="flex flex-col items-center space-y-2 text-center">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Analytics Dashboard</h3>
              <p className="text-muted-foreground">Track engagement, fan demographics, and performance insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 border-t">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to Take the Stage?</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join SETLIST today and start connecting with fans who love your music.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/explore">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  Discover Bands
                </Button>
              </Link>
              <Link href="/for-bands">
                <Button size="lg" variant="outline">
                  Create Band Profile
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
