import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Calendar,
  Star,
  Play,
  Heart,
  Share2,
  MessageSquare,
  Users,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  AirplayIcon as Spotify,
  Ticket,
} from "lucide-react"
import { MusicPlayer } from "@/components/music-player"
import { BandMember } from "@/components/band-member"
import { ReviewCard } from "@/components/review-card"
import { notFound } from "next/navigation"

// This is a placeholder for the actual data fetching function
async function getBandData(slug: string) {
  // In a real application, you would fetch this data from your backend
  // For now, we'll return some dummy data
  return {
    bandName: slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
    location: "Milwaukee, WI",
    genres: ["Rock", "Alternative"],
    description: "This is a newly created band profile.",
  }
}

export default async function BandProfile({ params }: { params: { slug: string } }) {
  const bandData = await getBandData(params.slug)

  if (!bandData) {
    notFound()
  }

  return (
    <main className="flex-1">
      {/* Hero Banner */}
      <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
        <Image
          src="/placeholder.svg?height=400&width=1200"
          alt="The Midnight Echoes performing live"
          width={1200}
          height={400}
          className="object-cover w-full h-full"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
      </div>

      {/* Band Profile Header */}
      <div className="container px-4 md:px-6 relative">
        <div className="flex flex-col md:flex-row gap-6 -mt-20 md:-mt-24">
          <div className="relative z-10 shrink-0">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-xl overflow-hidden border-4 border-background shadow-xl">
              <Image
                src="/placeholder.svg?height=200&width=200"
                alt="The Midnight Echoes logo"
                width={200}
                height={200}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
          <div className="flex flex-col justify-end pb-4 space-y-2">
            <div className="flex flex-wrap gap-2 mb-2">
              {bandData.genres.map((genre) => (
                <Badge key={genre} variant="secondary">
                  {genre}
                </Badge>
              ))}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">{bandData.bandName}</h1>
            <div className="flex items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{bandData.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>4.8 (128 reviews)</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>1.2K followers</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 md:ml-auto md:self-end">
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              <Heart className="w-4 h-4 mr-2" />
              Follow
            </Button>
            <Button variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="flex gap-4 mt-4 text-muted-foreground">
          <Link href="#" className="hover:text-primary transition-colors">
            <Instagram className="w-5 h-5" />
            <span className="sr-only">Instagram</span>
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            <Facebook className="w-5 h-5" />
            <span className="sr-only">Facebook</span>
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            <Twitter className="w-5 h-5" />
            <span className="sr-only">Twitter</span>
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            <Youtube className="w-5 h-5" />
            <span className="sr-only">YouTube</span>
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            <Spotify className="w-5 h-5" />
            <span className="sr-only">Spotify</span>
          </Link>
        </div>

        {/* Tabs Navigation */}
        <Tabs defaultValue="about" className="mt-8">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
            <TabsTrigger
              value="about"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none py-3 px-4"
            >
              About
            </TabsTrigger>
            <TabsTrigger
              value="music"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none py-3 px-4"
            >
              Music & Videos
            </TabsTrigger>
            <TabsTrigger
              value="shows"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none py-3 px-4"
            >
              Shows & Gigs
            </TabsTrigger>
            <TabsTrigger
              value="members"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none py-3 px-4"
            >
              Band Members
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none py-3 px-4"
            >
              Reviews
            </TabsTrigger>
          </TabsList>

          {/* About Tab */}
          <TabsContent value="about" className="pt-6">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-4">About The Midnight Echoes</h2>
                  <div className="prose prose-invert max-w-none">
                    <p>
                      The Midnight Echoes formed in 2018 when four friends from Milwaukee's vibrant music scene decided
                      to combine their diverse musical influences into something new. Drawing inspiration from
                      post-punk, alternative rock, and indie, the band quickly developed a unique sound characterized by
                      atmospheric guitars, driving rhythms, and introspective lyrics.
                    </p>
                    <p>
                      After releasing their debut EP "Shadows & Light" in 2019, The Midnight Echoes built a dedicated
                      local following through energetic live performances at venues across the Great Lakes region. Their
                      first full-length album, "Neon Wilderness," released in 2021, expanded their audience nationally
                      and earned critical acclaim for its sonic depth and emotional resonance.
                    </p>
                    <p>
                      Known for their captivating live shows that blend carefully crafted soundscapes with raw energy,
                      The Midnight Echoes create an immersive experience that resonates with audiences long after the
                      final note. The band continues to push their creative boundaries while staying true to their
                      distinctive sound.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-3">Discography</h3>
                  <div className="grid gap-4">
                    <div className="flex gap-4 items-start">
                      <div className="w-16 h-16 rounded overflow-hidden shrink-0">
                        <Image
                          src="/placeholder.svg?height=100&width=100"
                          alt="Neon Wilderness album cover"
                          width={100}
                          height={100}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium">Neon Wilderness</h4>
                        <p className="text-sm text-muted-foreground">Full-length Album • 2021</p>
                        <div className="flex gap-2 mt-1">
                          <Link href="#" className="text-xs text-primary hover:underline">
                            Spotify
                          </Link>
                          <Link href="#" className="text-xs text-primary hover:underline">
                            Apple Music
                          </Link>
                          <Link href="#" className="text-xs text-primary hover:underline">
                            Bandcamp
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="w-16 h-16 rounded overflow-hidden shrink-0">
                        <Image
                          src="/placeholder.svg?height=100&width=100"
                          alt="Shadows & Light EP cover"
                          width={100}
                          height={100}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium">Shadows & Light</h4>
                        <p className="text-sm text-muted-foreground">EP • 2019</p>
                        <div className="flex gap-2 mt-1">
                          <Link href="#" className="text-xs text-primary hover:underline">
                            Spotify
                          </Link>
                          <Link href="#" className="text-xs text-primary hover:underline">
                            Apple Music
                          </Link>
                          <Link href="#" className="text-xs text-primary hover:underline">
                            Bandcamp
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Contact & Booking</CardTitle>
                    <CardDescription>Interested in booking The Midnight Echoes?</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-1">Management</h4>
                      <p className="text-sm">Sarah Johnson</p>
                      <Link href="mailto:booking@midnightechoes.com" className="text-sm text-primary hover:underline">
                        booking@midnightechoes.com
                      </Link>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Press Inquiries</h4>
                      <Link href="mailto:press@midnightechoes.com" className="text-sm text-primary hover:underline">
                        press@midnightechoes.com
                      </Link>
                    </div>
                    <Button className="w-full">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Contact for Booking
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Music & Videos Tab */}
          <TabsContent value="music" className="pt-6">
            <div className="grid gap-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Featured Tracks</h2>
                <div className="grid gap-4">
                  <MusicPlayer
                    title="Midnight Drive"
                    album="Neon Wilderness"
                    duration="3:45"
                    coverUrl="/placeholder.svg?height=60&width=60"
                  />
                  <MusicPlayer
                    title="Echoes of You"
                    album="Neon Wilderness"
                    duration="4:12"
                    coverUrl="/placeholder.svg?height=60&width=60"
                  />
                  <MusicPlayer
                    title="City Lights"
                    album="Neon Wilderness"
                    duration="3:58"
                    coverUrl="/placeholder.svg?height=60&width=60"
                  />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">Videos</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=300&width=500"
                        alt="Midnight Drive music video thumbnail"
                        width={500}
                        height={300}
                        className="object-cover w-full h-full"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="rounded-full bg-background/80 p-3">
                          <Play className="w-8 h-8 fill-primary text-primary" />
                        </div>
                      </div>
                    </div>
                    <h3 className="font-medium">Midnight Drive (Official Video)</h3>
                    <p className="text-sm text-muted-foreground">From the album "Neon Wilderness" • 2021</p>
                  </div>
                  <div className="space-y-2">
                    <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=300&width=500"
                        alt="Live at The Echo Chamber thumbnail"
                        width={500}
                        alt="Live at The Echo Chamber thumbnail"
                        width={500}
                        height={300}
                        className="object-cover w-full h-full"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="rounded-full bg-background/80 p-3">
                          <Play className="w-8 h-8 fill-primary text-primary" />
                        </div>
                      </div>
                    </div>
                    <h3 className="font-medium">Live at The Echo Chamber</h3>
                    <p className="text-sm text-muted-foreground">Live Performance • 2022</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Shows & Gigs Tab */}
          <TabsContent value="shows" className="pt-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Upcoming Shows</h2>
                <Button variant="outline" size="sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Add to Calendar
                </Button>
              </div>

              <div className="grid gap-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4 md:items-center">
                      <div className="md:w-32 text-center shrink-0">
                        <div className="text-3xl font-bold">15</div>
                        <div className="text-muted-foreground">JUN 2023</div>
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="font-bold text-xl">The Crystal Ballroom</h3>
                        <div className="flex items-center text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-1" />
                          Portland, OR
                        </div>
                        <div className="text-sm">With special guests The Neon Lights</div>
                      </div>
                      <div className="flex flex-col gap-2 md:text-right">
                        <div className="font-medium">$20 - $25</div>
                        <Button size="sm">
                          <Ticket className="w-4 h-4 mr-2" />
                          Get Tickets
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4 md:items-center">
                      <div className="md:w-32 text-center shrink-0">
                        <div className="text-3xl font-bold">22</div>
                        <div className="text-muted-foreground">JUN 2023</div>
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="font-bold text-xl">Neumos</h3>
                        <div className="flex items-center text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-1" />
                          Seattle, WA
                        </div>
                        <div className="text-sm">Album release tour</div>
                      </div>
                      <div className="flex flex-col gap-2 md:text-right">
                        <div className="font-medium">$18 - $22</div>
                        <Button size="sm">
                          <Ticket className="w-4 h-4 mr-2" />
                          Get Tickets
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4 md:items-center">
                      <div className="md:w-32 text-center shrink-0">
                        <div className="text-3xl font-bold">29</div>
                        <div className="text-muted-foreground">JUN 2023</div>
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="font-bold text-xl">The Independent</h3>
                        <div className="flex items-center text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-1" />
                          San Francisco, CA
                        </div>
                        <div className="text-sm">West Coast Tour</div>
                      </div>
                      <div className="flex flex-col gap-2 md:text-right">
                        <div className="font-medium">$22 - $28</div>
                        <Button size="sm">
                          <Ticket className="w-4 h-4 mr-2" />
                          Get Tickets
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center mt-8">
                <h3 className="text-xl font-bold mb-2">Past Shows</h3>
                <Button variant="outline">View Past Shows</Button>
              </div>
            </div>
          </TabsContent>

          {/* Band Members Tab */}
          <TabsContent value="members" className="pt-6">
            <h2 className="text-2xl font-bold mb-6">Meet The Band</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <BandMember
                name="Alex Rivers"
                role="Vocals, Guitar"
                imageUrl="/placeholder.svg?height=300&width=300"
                bio="Alex founded The Midnight Echoes in 2018 after moving to Portland from Chicago. With influences ranging from The Cure to The National, Alex's songwriting forms the core of the band's sound."
              />
              <BandMember
                name="Jamie Chen"
                role="Lead Guitar"
                imageUrl="/placeholder.svg?height=300&width=300"
                bio="A classically trained musician who found her passion in alternative rock, Jamie's intricate guitar work creates the atmospheric textures that define the band's unique sound."
              />
              <BandMember
                name="Marcus Thompson"
                role="Bass, Backing Vocals"
                imageUrl="/placeholder.svg?height=300&width=300"
                bio="Marcus brings a background in jazz and funk to the band, providing both the rhythmic foundation and melodic counterpoint that drives The Midnight Echoes' music forward."
              />
              <BandMember
                name="Sophia Rodriguez"
                role="Drums, Percussion"
                imageUrl="/placeholder.svg?height=300&width=300"
                bio="With her dynamic playing style and impeccable timing, Sophia is the rhythmic heart of The Midnight Echoes, bringing energy and precision to every performance."
              />
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="pt-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Fan Reviews</h2>
              <Button>
                <Star className="w-4 h-4 mr-2" />
                Write a Review
              </Button>
            </div>

            <div className="grid gap-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl font-bold">4.8</div>
                <div>
                  <div className="flex items-center">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400/50 text-yellow-400" />
                  </div>
                  <div className="text-sm text-muted-foreground">Based on 128 reviews</div>
                </div>
              </div>

              <ReviewCard
                name="Michael J."
                date="May 15, 2023"
                rating={5}
                review="Saw The Midnight Echoes at The Crystal Ballroom last month and they absolutely blew me away. Their energy on stage is incredible, and Alex's vocals were even better live than on the album. Can't wait to see them again!"
              />

              <ReviewCard
                name="Sarah T."
                date="April 28, 2023"
                rating={5}
                review="I've been following this band since their first EP, and they just keep getting better. The new material they played at the Seattle show was mind-blowing. Jamie's guitar work is out of this world!"
              />

              <ReviewCard
                name="David L."
                date="April 10, 2023"
                rating={4}
                review="Great show at Neumos. The sound was a bit off at the beginning, but they quickly found their groove. 'Midnight Drive' live is an experience everyone should have at least once. Solid performance overall."
              />

              <div className="text-center mt-4">
                <Button variant="outline">Load More Reviews</Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
