import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  Target,
  Share2,
  BarChart3,
  Users,
  Calendar,
  Music,
  MapPin,
  Star,
  Megaphone,
  ArrowRight,
} from "lucide-react"

export default function PromotionPage() {
  return (
    <main className="flex-1">
      <div className="container px-4 md:px-6 py-12">
        {/* Header */}
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">Promotion Tools</Badge>
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Amplify Your Reach</h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
            Powerful promotion tools to help you reach new fans, increase engagement, and grow your audience
            organically.
          </p>
        </div>

        {/* Hero Feature */}
        <div className="grid gap-8 lg:grid-cols-2 items-center mb-16">
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold">Get Featured & Discovered</h2>
              <p className="text-muted-foreground text-lg">
                Our algorithm promotes bands based on engagement, quality, and fan feedback. The more active you are,
                the more visibility you get.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Trending Algorithm</h3>
                  <p className="text-sm text-muted-foreground">
                    Get featured in trending sections based on your activity and fan engagement
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Smart Recommendations</h3>
                  <p className="text-sm text-muted-foreground">
                    Appear in personalized recommendations for fans who like similar music
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Local Discovery</h3>
                  <p className="text-sm text-muted-foreground">
                    Get discovered by fans in your area looking for local bands
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Trending dashboard"
                width={600}
                height={400}
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-background border rounded-lg p-4 shadow-lg">
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-green-500" />
                <span className="font-medium">+247% reach</span>
              </div>
            </div>
          </div>
        </div>

        {/* Promotion Tools Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <Share2 className="h-6 w-6" />
              </div>
              <CardTitle>Social Media Integration</CardTitle>
              <CardDescription>
                Automatically share your updates across all social platforms with one click.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Cross-platform posting
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Scheduled content
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Engagement tracking
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <BarChart3 className="h-6 w-6" />
              </div>
              <CardTitle>Performance Analytics</CardTitle>
              <CardDescription>
                Track your growth with detailed insights into fan behavior and engagement.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Profile view analytics
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Song play statistics
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Fan demographics
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <Users className="h-6 w-6" />
              </div>
              <CardTitle>Fan Engagement Tools</CardTitle>
              <CardDescription>
                Build stronger connections with your audience through interactive features.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Fan messaging
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Update notifications
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Exclusive content
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <Calendar className="h-6 w-6" />
              </div>
              <CardTitle>Event Promotion</CardTitle>
              <CardDescription>
                Promote your shows and gigs to reach the right audience at the right time.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Show announcements
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Local event listings
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Ticket integration
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <Music className="h-6 w-6" />
              </div>
              <CardTitle>Content Optimization</CardTitle>
              <CardDescription>
                Get recommendations on how to optimize your profile for maximum visibility.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  SEO optimization
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Content suggestions
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Best practices guide
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <Megaphone className="h-6 w-6" />
              </div>
              <CardTitle>Promotional Campaigns</CardTitle>
              <CardDescription>
                Run targeted campaigns to promote new releases, shows, or special announcements.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Release campaigns
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Show promotion
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Fan acquisition
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Success Metrics */}
        <div className="bg-muted/50 rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Proven Results</h2>
            <p className="text-muted-foreground">
              Bands using our promotion tools see significant growth in their audience and engagement.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">247%</div>
              <div className="text-sm text-muted-foreground">Average increase in profile views</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">3.2x</div>
              <div className="text-sm text-muted-foreground">More fan engagement</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">85%</div>
              <div className="text-sm text-muted-foreground">Of bands book more shows</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">12x</div>
              <div className="text-sm text-muted-foreground">Faster follower growth</div>
            </div>
          </div>
        </div>

        {/* Case Study */}
        <div className="grid gap-8 lg:grid-cols-2 items-center mb-16">
          <div className="relative">
            <div className="aspect-video rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Band performing live"
                width={600}
                height={400}
                className="object-cover"
              />
            </div>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <Badge className="w-fit">Case Study</Badge>
              <h2 className="text-3xl font-bold">From Coffee Shops to Festivals</h2>
              <p className="text-muted-foreground text-lg">
                See how Velvet Thunder used SETLIST's promotion tools to grow from local coffee shop gigs to headlining
                regional festivals.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-green-500/10 text-green-600">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">3,500 new followers</div>
                  <div className="text-sm text-muted-foreground">in 6 months</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-blue-500/10 text-blue-600">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">25 festival bookings</div>
                  <div className="text-sm text-muted-foreground">across 3 states</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-purple-500/10 text-purple-600">
                  <Star className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">4.7 star rating</div>
                  <div className="text-sm text-muted-foreground">from 200+ reviews</div>
                </div>
              </div>
            </div>
            <blockquote className="border-l-4 border-primary pl-4 italic">
              "SETLIST's promotion tools helped us reach fans we never would have found otherwise. The trending
              algorithm got us featured, and our audience exploded."
            </blockquote>
            <div className="text-sm text-muted-foreground">— Sarah Johnson, Lead Singer of Velvet Thunder</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Ready to Amplify Your Reach?</h2>
            <p className="text-lg opacity-90 max-w-[600px] mx-auto">
              Start using our powerful promotion tools today and watch your fanbase grow.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
              <Link href="/for-bands/create-profile">
                <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-white/90">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/for-bands/pricing">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 bg-transparent"
                >
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
