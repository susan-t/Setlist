import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BarChart3,
  TrendingUp,
  Users,
  Eye,
  Play,
  MapPin,
  Calendar,
  Music,
  Target,
  PieChart,
  LineChart,
  ArrowRight,
} from "lucide-react"

export default function AnalyticsPage() {
  return (
    <main className="flex-1">
      <div className="container px-4 md:px-6 py-12">
        {/* Header */}
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">Analytics & Insights</Badge>
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Data-Driven Growth</h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
            Get deep insights into your audience, track your growth, and make informed decisions to advance your music
            career.
          </p>
        </div>

        {/* Analytics Dashboard Preview */}
        <div className="relative mb-16">
          <div className="aspect-video rounded-xl overflow-hidden shadow-2xl border">
            <Image
              src="/placeholder.svg?height=600&width=1000"
              alt="Analytics dashboard"
              width={1000}
              height={600}
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl"></div>
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h2 className="text-2xl font-bold mb-2">Your Complete Analytics Dashboard</h2>
            <p className="text-lg opacity-90">Track everything from profile views to fan demographics in one place</p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
          <Card className="border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Profile Views</p>
                  <p className="text-2xl font-bold">12,847</p>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>+23% this month</span>
                  </div>
                </div>
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Eye className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Song Plays</p>
                  <p className="text-2xl font-bold">8,392</p>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>+41% this month</span>
                  </div>
                </div>
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Play className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">New Followers</p>
                  <p className="text-2xl font-bold">247</p>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>+18% this month</span>
                  </div>
                </div>
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Engagement Rate</p>
                  <p className="text-2xl font-bold">7.3%</p>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span>+12% this month</span>
                  </div>
                </div>
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <BarChart3 className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Features */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <Users className="h-6 w-6" />
              </div>
              <CardTitle>Audience Demographics</CardTitle>
              <CardDescription>Understand who your fans are with detailed demographic breakdowns.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Age 18-24</span>
                    <span>35%</span>
                  </div>
                  <Progress value={35} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Age 25-34</span>
                    <span>42%</span>
                  </div>
                  <Progress value={42} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Age 35+</span>
                    <span>23%</span>
                  </div>
                  <Progress value={23} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <MapPin className="h-6 w-6" />
              </div>
              <CardTitle>Geographic Insights</CardTitle>
              <CardDescription>See where your fans are located and plan tours accordingly.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Milwaukee, WI</span>
                  <Badge variant="secondary">28%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Seattle, WA</span>
                  <Badge variant="secondary">18%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">San Francisco, CA</span>
                  <Badge variant="secondary">15%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Los Angeles, CA</span>
                  <Badge variant="secondary">12%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Other</span>
                  <Badge variant="secondary">27%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <Music className="h-6 w-6" />
              </div>
              <CardTitle>Song Performance</CardTitle>
              <CardDescription>Track which songs resonate most with your audience.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-sm">Midnight Drive</div>
                    <div className="text-xs text-muted-foreground">2,847 plays</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">4.8★</div>
                    <div className="text-xs text-muted-foreground">124 ratings</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-sm">Echoes of You</div>
                    <div className="text-xs text-muted-foreground">2,193 plays</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">4.6★</div>
                    <div className="text-xs text-muted-foreground">98 ratings</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-sm">City Lights</div>
                    <div className="text-xs text-muted-foreground">1,852 plays</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">4.7★</div>
                    <div className="text-xs text-muted-foreground">87 ratings</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <Calendar className="h-6 w-6" />
              </div>
              <CardTitle>Growth Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">This Week</span>
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span className="text-sm font-medium">+12%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">This Month</span>
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span className="text-sm font-medium">+23%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Last 3 Months</span>
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="h-3 w-3" />
                    <span className="text-sm font-medium">+67%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <Target className="h-6 w-6" />
              </div>
              <CardTitle>Engagement Analysis</CardTitle>
              <CardDescription>Deep dive into how fans interact with your content.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Profile Views</span>
                  <span className="text-sm font-medium">45%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Song Plays</span>
                  <span className="text-sm font-medium">32%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Social Shares</span>
                  <span className="text-sm font-medium">15%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Reviews</span>
                  <span className="text-sm font-medium">8%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <div className="p-2 rounded-full bg-primary/10 text-primary w-fit">
                <PieChart className="h-6 w-6" />
              </div>
              <CardTitle>Traffic Sources</CardTitle>
              <CardDescription>Understand how fans discover your music.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">SETLIST Discovery</span>
                  <Badge variant="secondary">38%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Social Media</span>
                  <Badge variant="secondary">25%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Direct</span>
                  <Badge variant="secondary">20%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Search</span>
                  <Badge variant="secondary">17%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Advanced Analytics Features */}
        <div className="bg-muted/50 rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Advanced Analytics Features</h2>
            <p className="text-muted-foreground">Get even deeper insights with our premium analytics tools.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                <LineChart className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Predictive Analytics</h3>
                <p className="text-sm text-muted-foreground">
                  AI-powered predictions for your growth trajectory and optimal posting times.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Fan Journey Mapping</h3>
                <p className="text-sm text-muted-foreground">
                  Track how fans discover and engage with your music over time.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                <Target className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">A/B Testing</h3>
                <p className="text-sm text-muted-foreground">
                  Test different profile elements to optimize for maximum engagement.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Custom Reports</h3>
                <p className="text-sm text-muted-foreground">
                  Generate custom reports for specific time periods and metrics.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Competitive Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  See how you stack up against similar bands in your genre and area.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Event Analytics</h3>
                <p className="text-sm text-muted-foreground">
                  Track the impact of your shows on fan growth and engagement.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Success Story */}
        <div className="grid gap-8 lg:grid-cols-2 items-center mb-16">
          <div className="space-y-6">
            <div className="space-y-2">
              <Badge className="w-fit">Success Story</Badge>
              <h2 className="text-3xl font-bold">Data-Driven Decisions</h2>
              <p className="text-muted-foreground text-lg">
                See how The Midnight Echoes used analytics to identify their most popular songs and optimize their
                setlist for maximum fan engagement.
              </p>
            </div>
            <blockquote className="border-l-4 border-primary pl-4 italic">
              "The analytics showed us that 'Midnight Drive' was our most-played song, but 'Echoes of You' had the
              highest rating. We restructured our setlist to feature both prominently, and our show reviews improved
              dramatically."
            </blockquote>
            <div className="text-sm text-muted-foreground">— Alex Rivers, The Midnight Echoes</div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-green-500/10 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">4.8★</div>
                <div className="text-sm text-muted-foreground">Average show rating</div>
              </div>
              <div className="bg-blue-500/10 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">+156%</div>
                <div className="text-sm text-muted-foreground">Engagement increase</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Analytics dashboard"
                width={600}
                height={400}
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Start Making Data-Driven Decisions</h2>
            <p className="text-lg opacity-90 max-w-[600px] mx-auto">
              Get the insights you need to grow your fanbase and advance your music career.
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
