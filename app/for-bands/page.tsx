"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  Music,
  Calendar,
  BarChart3,
  Star,
  TrendingUp,
  MessageSquare,
  Heart,
  Play,
  Upload,
  Send,
  Crown,
  Gift,
  Zap,
  ThumbsUp,
  Reply,
  Bell,
  Video,
  Headphones,
  Camera,
  PlusCircle,
  Settings,
  Target,
  Award,
  Mic,
  Radio,
} from "lucide-react"

export default function BandHubPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [newMessage, setNewMessage] = useState("")
  const [newAnnouncement, setNewAnnouncement] = useState("")
  const [fanMessages, setFanMessages] = useState([
    {
      id: 1,
      fan: {
        name: "Sarah M.",
        avatar: "/images/fan-avatar-1.png",
        tier: "VIP",
        isVerified: true,
      },
      message: "Can't wait for your next album! The new single is absolutely amazing! 🎵",
      timestamp: "2 hours ago",
      likes: 12,
      isLiked: false,
      replies: [],
    },
    {
      id: 2,
      fan: {
        name: "Mike R.",
        avatar: "/images/fan-avatar-2.png",
        tier: "Premium",
        isVerified: false,
      },
      message: "That acoustic version you shared was incredible. More acoustic stuff please!",
      timestamp: "4 hours ago",
      likes: 8,
      isLiked: true,
      replies: [
        {
          id: 1,
          author: "The Midnight Echoes",
          message: "Thanks Mike! We're working on a full acoustic EP. Stay tuned! 🎸",
          timestamp: "3 hours ago",
        },
      ],
    },
    {
      id: 3,
      fan: {
        name: "Emma L.",
        avatar: "/images/fan-avatar-3.png",
        tier: "Standard",
        isVerified: false,
      },
      message: "Love the behind-the-scenes content! Keep it coming!",
      timestamp: "6 hours ago",
      likes: 5,
      isLiked: false,
      replies: [],
    },
  ])

  const handleLikeFanMessage = (messageId: number) => {
    setFanMessages(
      fanMessages.map((msg) =>
        msg.id === messageId
          ? {
              ...msg,
              isLiked: !msg.isLiked,
              likes: msg.isLiked ? msg.likes - 1 : msg.likes + 1,
            }
          : msg,
      ),
    )
  }

  const handleReplyToFan = (messageId: number, reply: string) => {
    if (!reply.trim()) return

    setFanMessages(
      fanMessages.map((msg) =>
        msg.id === messageId
          ? {
              ...msg,
              replies: [
                ...msg.replies,
                {
                  id: msg.replies.length + 1,
                  author: "The Midnight Echoes",
                  message: reply,
                  timestamp: "now",
                },
              ],
            }
          : msg,
      ),
    )
  }

  const handleSendAnnouncement = () => {
    if (newAnnouncement.trim()) {
      // In a real app, this would send to all fans
      console.log("Sending announcement to all fans:", newAnnouncement)
      setNewAnnouncement("")
    }
  }

  return (
    <main className="flex-1">
      <div className="container px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Band Hub</h1>
            <p className="text-muted-foreground mt-1">Manage your band's presence and connect with fans</p>
          </div>
          <div className="flex gap-2">
            <Link href="/for-bands/create-profile">
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            </Link>
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              <PlusCircle className="h-4 w-4 mr-2" />
              New Post
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Followers</p>
                  <p className="text-2xl font-bold">1,247</p>
                  <p className="text-xs text-green-600">+12% this month</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Monthly Plays</p>
                  <p className="text-2xl font-bold">8,432</p>
                  <p className="text-xs text-green-600">+23% this month</p>
                </div>
                <Play className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Upcoming Shows</p>
                  <p className="text-2xl font-bold">3</p>
                  <p className="text-xs text-blue-600">Next: Jun 15</p>
                </div>
                <Calendar className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Fan Club Members</p>
                  <p className="text-2xl font-bold">342</p>
                  <p className="text-xs text-purple-600">89 VIP members</p>
                </div>
                <Crown className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="fanclub">Fan Club</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/for-bands/create-profile">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <Settings className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Update Profile</h3>
                        <p className="text-sm text-muted-foreground">Edit your band information</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/for-bands/gig-history">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <Calendar className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Manage Gigs</h3>
                        <p className="text-sm text-muted-foreground">View and add performances</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/for-bands/analytics">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <BarChart3 className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold">View Analytics</h3>
                        <p className="text-sm text-muted-foreground">Track your performance</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest updates and achievements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-full bg-green-100 text-green-600">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium">Your song "Midnight Drive" reached 1,000 plays!</p>
                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-full bg-blue-100 text-blue-600">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium">15 new followers this week</p>
                    <p className="text-sm text-muted-foreground">1 day ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-full bg-purple-100 text-purple-600">
                    <Star className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium">New 5-star review from Sarah M.</p>
                    <p className="text-sm text-muted-foreground">3 days ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fan Club Tab */}
          <TabsContent value="fanclub" className="space-y-6">
            {/* Fan Club Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Fans</p>
                      <p className="text-2xl font-bold">342</p>
                      <p className="text-xs text-green-600">+18 this week</p>
                    </div>
                    <Heart className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">VIP Members</p>
                      <p className="text-2xl font-bold">89</p>
                      <p className="text-xs text-purple-600">26% of total</p>
                    </div>
                    <Crown className="h-8 w-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Messages</p>
                      <p className="text-2xl font-bold">127</p>
                      <p className="text-xs text-blue-600">This month</p>
                    </div>
                    <MessageSquare className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Engagement</p>
                      <p className="text-2xl font-bold">94%</p>
                      <p className="text-xs text-green-600">Active fans</p>
                    </div>
                    <Zap className="h-8 w-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Fan Interaction Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Fan Messages */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Fan Messages
                  </CardTitle>
                  <CardDescription>Recent messages from your fan club members</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                  {fanMessages.map((message) => (
                    <div key={message.id} className="space-y-3 p-4 border rounded-lg">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={message.fan.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{message.fan.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-sm">{message.fan.name}</span>
                            {message.fan.tier === "VIP" && (
                              <Badge className="bg-yellow-500 text-xs">
                                <Crown className="h-3 w-3 mr-1" />
                                VIP
                              </Badge>
                            )}
                            {message.fan.tier === "Premium" && (
                              <Badge className="bg-purple-500 text-xs">
                                <Star className="h-3 w-3 mr-1" />
                                Premium
                              </Badge>
                            )}
                            {message.fan.tier === "Standard" && (
                              <Badge variant="secondary" className="text-xs">
                                Standard
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm">{message.message}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span>{message.timestamp}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-auto p-0 text-xs"
                              onClick={() => handleLikeFanMessage(message.id)}
                            >
                              <ThumbsUp
                                className={`h-3 w-3 mr-1 ${message.isLiked ? "fill-current text-blue-500" : ""}`}
                              />
                              {message.likes}
                            </Button>
                            <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                              <Reply className="h-3 w-3 mr-1" />
                              Reply
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Replies */}
                      {message.replies.length > 0 && (
                        <div className="ml-11 space-y-2">
                          {message.replies.map((reply) => (
                            <div key={reply.id} className="bg-muted/50 p-3 rounded-lg">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-sm text-primary">{reply.author}</span>
                                <Badge className="bg-blue-500 text-xs">Band</Badge>
                              </div>
                              <p className="text-sm">{reply.message}</p>
                              <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reply Box */}
                      <div className="ml-11">
                        <div className="flex gap-2">
                          <Textarea
                            placeholder="Reply to this fan..."
                            className="min-h-[60px] text-sm"
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault()
                                const reply = e.currentTarget.value
                                if (reply.trim()) {
                                  handleReplyToFan(message.id, reply)
                                  e.currentTarget.value = ""
                                }
                              }
                            }}
                          />
                          <Button size="sm" className="shrink-0">
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Exclusive Content */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gift className="h-5 w-5" />
                    Exclusive Content
                  </CardTitle>
                  <CardDescription>Share special content with your fan club</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="p-2 rounded bg-purple-100 text-purple-600">
                        <Video className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">Behind the Scenes: Studio Session</p>
                        <p className="text-xs text-muted-foreground">VIP Only • 234 views</p>
                      </div>
                      <Badge className="bg-yellow-500">VIP</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="p-2 rounded bg-blue-100 text-blue-600">
                        <Headphones className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">Acoustic Version: Midnight Drive</p>
                        <p className="text-xs text-muted-foreground">Premium+ • 156 plays</p>
                      </div>
                      <Badge className="bg-purple-500">Premium</Badge>
                    </div>

                    <div className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="p-2 rounded bg-green-100 text-green-600">
                        <Radio className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">Live Q&A Session</p>
                        <p className="text-xs text-muted-foreground">All Fans • Tomorrow 8PM</p>
                      </div>
                      <Badge variant="secondary">Live</Badge>
                    </div>
                  </div>

                  <Button className="w-full bg-transparent" variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload New Content
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Fan Engagement Tools */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Bell className="h-5 w-5" />
                    Announcements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Share an announcement with all your fans..."
                    value={newAnnouncement}
                    onChange={(e) => setNewAnnouncement(e.target.value)}
                    className="min-h-[100px]"
                  />
                  <Button onClick={handleSendAnnouncement} className="w-full" disabled={!newAnnouncement.trim()}>
                    <Bell className="h-4 w-4 mr-2" />
                    Send to All Fans
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Mic className="h-5 w-5" />
                    Live Q&A
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Host live question and answer sessions with your fans</p>
                  <Button className="w-full">
                    <Radio className="h-4 w-4 mr-2" />
                    Start Live Session
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Q&A
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Target className="h-5 w-5" />
                    Fan Polls
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Let fans vote on setlists, merch, or tour locations</p>
                  <Button className="w-full">
                    <PlusCircle className="h-4 w-4 mr-2" />
                    Create Poll
                  </Button>
                  <div className="text-xs text-muted-foreground">
                    <p>Active Poll: "Next Single Choice"</p>
                    <Progress value={67} className="mt-1" />
                    <p className="mt-1">127 votes • 2 days left</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Featured Bands</CardTitle>
                  <CardDescription>Connect with other bands in your area</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/images/band-neon-skyline.png"
                      alt="Neon Skyline"
                      width={60}
                      height={60}
                      className="rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="font-semibold">Neon Skyline</h4>
                      <p className="text-sm text-muted-foreground">Synth Pop • Los Angeles, CA</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs">4.6 (89 reviews)</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Image
                      src="/images/band-velvet-thunder.png"
                      alt="Velvet Thunder"
                      width={60}
                      height={60}
                      className="rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="font-semibold">Velvet Thunder</h4>
                      <p className="text-sm text-muted-foreground">Indie Rock • Austin, TX</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs">4.7 (156 reviews)</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Collaboration Opportunities</CardTitle>
                  <CardDescription>Find bands to collaborate with</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Looking for Opening Act</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Crystal Waves is looking for an opening act for their Milwaukee show on July 15th.
                    </p>
                    <Button size="sm">Apply</Button>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Split Bill Opportunity</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Lunar Phase wants to share a bill at The Rave on August 3rd.
                    </p>
                    <Button size="sm">Interested</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Success Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <h4 className="font-medium mb-1">Growing Your Fanbase</h4>
                    <p className="text-muted-foreground">Learn effective strategies to attract new fans</p>
                  </div>
                  <div className="text-sm">
                    <h4 className="font-medium mb-1">Social Media Marketing</h4>
                    <p className="text-muted-foreground">Maximize your online presence</p>
                  </div>
                  <div className="text-sm">
                    <h4 className="font-medium mb-1">Live Performance Tips</h4>
                    <p className="text-muted-foreground">Make your shows unforgettable</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Music className="h-5 w-5" />
                    Music Tools
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload New Track
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Camera className="h-4 w-4 mr-2" />
                    Add Music Video
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Release
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Support
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Help Center
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Contact Support
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Community Forum
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
