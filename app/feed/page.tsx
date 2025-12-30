"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  MessageCircle,
  Share2,
  Music,
  MapPin,
  Calendar,
  Star,
  TrendingUp,
  Users,
  Camera,
  Play,
  Bookmark,
} from "lucide-react"
import Image from "next/image"

export default function FeedPage() {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set())
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Set<string>>(new Set())

  const toggleLike = (postId: string) => {
    const newLikedPosts = new Set(likedPosts)
    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId)
    } else {
      newLikedPosts.add(postId)
    }
    setLikedPosts(newLikedPosts)
  }

  const toggleBookmark = (postId: string) => {
    const newBookmarkedPosts = new Set(bookmarkedPosts)
    if (newBookmarkedPosts.has(postId)) {
      newBookmarkedPosts.delete(postId)
    } else {
      newBookmarkedPosts.add(postId)
    }
    setBookmarkedPosts(newBookmarkedPosts)
  }

  return (
    <main className="flex-1">
      <div className="container px-4 md:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Music Feed</h1>
              <p className="text-muted-foreground mt-1">Stay connected with the music community</p>
            </div>
          </div>

          <Tabs defaultValue="following" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="following">
                <Users className="h-4 w-4 mr-2" />
                Following
              </TabsTrigger>
              <TabsTrigger value="trending">
                <TrendingUp className="h-4 w-4 mr-2" />
                Trending
              </TabsTrigger>
              <TabsTrigger value="local">
                <MapPin className="h-4 w-4 mr-2" />
                Local
              </TabsTrigger>
              <TabsTrigger value="discover">
                <Music className="h-4 w-4 mr-2" />
                Discover
              </TabsTrigger>
            </TabsList>

            <div className="grid md:grid-cols-[1fr_300px] gap-8">
              <div className="space-y-6">
                {/* Create Post */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="/images/avatars/user1.jpg" />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-3">
                        <Textarea
                          placeholder="Share your thoughts about music, concerts, or bands..."
                          className="min-h-[80px] resize-none"
                        />
                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Camera className="h-4 w-4 mr-2" />
                              Photo
                            </Button>
                            <Button variant="outline" size="sm">
                              <Music className="h-4 w-4 mr-2" />
                              Track
                            </Button>
                            <Button variant="outline" size="sm">
                              <MapPin className="h-4 w-4 mr-2" />
                              Location
                            </Button>
                          </div>
                          <Button>Post</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <TabsContent value="following" className="m-0 space-y-6">
                  {/* Concert Review Post */}
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/images/avatars/sarah.jpg" />
                          <AvatarFallback>SM</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">Sarah Martinez</h4>
                            <Badge variant="secondary" className="text-xs">
                              Music Blogger
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">2 hours ago • Milwaukee, WI</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p>
                        Just witnessed an incredible performance by The Midnight Echoes at The Rave! Their new track
                        "Neon Dreams" had the entire crowd mesmerized. The energy was absolutely electric! 🎸✨
                      </p>

                      <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image
                          src="/images/1.jpg"
                          alt="The Midnight Echoes performing live"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                          <div className="flex items-center gap-2 mb-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          </div>
                          <h3 className="font-bold">The Midnight Echoes</h3>
                          <p className="text-sm opacity-90">Live at The Rave</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleLike("post1")}
                            className={likedPosts.has("post1") ? "text-red-500" : ""}
                          >
                            <Heart className={`h-4 w-4 mr-2 ${likedPosts.has("post1") ? "fill-current" : ""}`} />
                            {likedPosts.has("post1") ? "124" : "123"}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            18
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleBookmark("post1")}
                          className={bookmarkedPosts.has("post1") ? "text-blue-500" : ""}
                        >
                          <Bookmark className={`h-4 w-4 ${bookmarkedPosts.has("post1") ? "fill-current" : ""}`} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Band Announcement Post */}
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/images/avatars/midnight-echoes.jpg" />
                          <AvatarFallback>ME</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">The Midnight Echoes</h4>
                            <Badge className="text-xs bg-purple-500">Verified Band</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">4 hours ago</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p>
                        🎵 NEW SINGLE ALERT! 🎵<br />
                        "Neon Dreams" is now live on all streaming platforms! This track means everything to us - it's
                        about chasing your dreams even when the world feels dark. Thank you Milwaukee for the incredible
                        support! 💜
                      </p>

                      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                        <div className="flex items-center gap-4">
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                            <Image src="/images/2.jpg" alt="Neon Dreams single cover" fill className="object-cover" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold">Neon Dreams</h4>
                            <p className="text-sm text-muted-foreground">The Midnight Echoes</p>
                            <p className="text-xs text-muted-foreground">Alternative Rock • 3:42</p>
                          </div>
                          <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                            <Play className="h-4 w-4 mr-2" />
                            Play
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleLike("post2")}
                            className={likedPosts.has("post2") ? "text-red-500" : ""}
                          >
                            <Heart className={`h-4 w-4 mr-2 ${likedPosts.has("post2") ? "fill-current" : ""}`} />
                            {likedPosts.has("post2") ? "287" : "286"}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            42
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleBookmark("post2")}
                          className={bookmarkedPosts.has("post2") ? "text-blue-500" : ""}
                        >
                          <Bookmark className={`h-4 w-4 ${bookmarkedPosts.has("post2") ? "fill-current" : ""}`} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Fan Post */}
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/images/avatars/alex.jpg" />
                          <AvatarFallback>AJ</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">Alex Johnson</h4>
                            <Badge variant="outline" className="text-xs">
                              Music Fan
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">6 hours ago • Chicago, IL</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p>
                        Discovered this amazing acoustic session by Velvet Thunder last night. Their stripped-down
                        version of "Midnight Rain" gave me chills. Sometimes the simplest performances are the most
                        powerful 🎸
                      </p>

                      <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image
                          src="/images/3.jpg"
                          alt="Velvet Thunder acoustic session"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                          <h3 className="font-bold">Velvet Thunder</h3>
                          <p className="text-sm opacity-90">Acoustic Session</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleLike("post3")}
                            className={likedPosts.has("post3") ? "text-red-500" : ""}
                          >
                            <Heart className={`h-4 w-4 mr-2 ${likedPosts.has("post3") ? "fill-current" : ""}`} />
                            {likedPosts.has("post3") ? "89" : "88"}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            12
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleBookmark("post3")}
                          className={bookmarkedPosts.has("post3") ? "text-blue-500" : ""}
                        >
                          <Bookmark className={`h-4 w-4 ${bookmarkedPosts.has("post3") ? "fill-current" : ""}`} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Festival Post */}
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/images/avatars/festival.jpg" />
                          <AvatarFallback>SF</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">Summer Fest Milwaukee</h4>
                            <Badge className="text-xs bg-green-500">Event Organizer</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">8 hours ago</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p>
                        🎪 LINEUP ANNOUNCEMENT 🎪<br />
                        We're thrilled to announce that Crystal Waves will be headlining our main stage this Saturday!
                        Get ready for an unforgettable night of dream pop magic under the stars ✨
                      </p>

                      <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image
                          src="/images/4.jpg"
                          alt="Crystal Waves festival performance"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-bold text-lg">Crystal Waves</h3>
                              <p className="text-sm opacity-90">Saturday 8:00 PM • Main Stage</p>
                            </div>
                            <Badge className="bg-green-500">
                              <Calendar className="h-3 w-3 mr-1" />
                              This Weekend
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleLike("post4")}
                            className={likedPosts.has("post4") ? "text-red-500" : ""}
                          >
                            <Heart className={`h-4 w-4 mr-2 ${likedPosts.has("post4") ? "fill-current" : ""}`} />
                            {likedPosts.has("post4") ? "156" : "155"}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            28
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleBookmark("post4")}
                          className={bookmarkedPosts.has("post4") ? "text-blue-500" : ""}
                        >
                          <Bookmark className={`h-4 w-4 ${bookmarkedPosts.has("post4") ? "fill-current" : ""}`} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="trending" className="m-0 space-y-6">
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/images/avatars/lunar-phase.jpg" />
                          <AvatarFallback>LP</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">Lunar Phase</h4>
                            <Badge className="text-xs bg-purple-500">Verified Band</Badge>
                            <Badge className="text-xs bg-orange-500">Trending</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">1 day ago</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p>
                        Behind the scenes from our latest music video shoot! The creative process has been incredible,
                        and we can't wait to share the final result with you all 🌙
                      </p>

                      <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image
                          src="/images/5.jpg"
                          alt="Lunar Phase music video behind the scenes"
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-4">
                          <Button variant="ghost" size="sm">
                            <Heart className="h-4 w-4 mr-2" />
                            342
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            67
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Bookmark className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="local" className="m-0 space-y-6">
                  <Card>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/images/avatars/electric-pulse.jpg" />
                          <AvatarFallback>EP</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">Electric Pulse</h4>
                            <Badge className="text-xs bg-purple-500">Verified Band</Badge>
                            <Badge variant="outline" className="text-xs">
                              Milwaukee, WI
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">3 hours ago • Local</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p>
                        Incredible energy at last night's show at Turner Hall Ballroom! Milwaukee, you never disappoint.
                        The way you sang along to every word gave us chills 🎸⚡
                      </p>

                      <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image
                          src="/images/6.jpg"
                          alt="Electric Pulse live at Turner Hall"
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-4">
                          <Button variant="ghost" size="sm">
                            <Heart className="h-4 w-4 mr-2" />
                            198
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            34
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Bookmark className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="discover" className="m-0 space-y-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <Music className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-semibold mb-2">Discover New Music</h3>
                      <p className="text-muted-foreground mb-4">
                        Explore trending tracks, new releases, and hidden gems from artists around the world.
                      </p>
                      <Button>Start Discovering</Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <h3 className="font-semibold">Trending in Milwaukee</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">#MilwaukeeMusic</p>
                        <p className="text-xs text-muted-foreground">2.1K posts</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">#NeonDreams</p>
                        <p className="text-xs text-muted-foreground">1.8K posts</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">#SummerFest2024</p>
                        <p className="text-xs text-muted-foreground">1.2K posts</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h3 className="font-semibold">Suggested Bands</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/images/avatars/cosmic-drift.jpg" />
                        <AvatarFallback>CD</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-sm">Cosmic Drift</p>
                        <p className="text-xs text-muted-foreground">Psychedelic Rock</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Follow
                      </Button>
                    </div>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/images/avatars/neon-skyline.jpg" />
                        <AvatarFallback>NS</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-sm">Neon Skyline</p>
                        <p className="text-xs text-muted-foreground">Synth Pop</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Follow
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h3 className="font-semibold">Upcoming Shows</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm">The Midnight Echoes</p>
                        <Badge variant="outline" className="text-xs">
                          Tonight
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">The Rave • 8:00 PM</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm">Crystal Waves</p>
                        <Badge variant="outline" className="text-xs">
                          Sat
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">Summer Fest • 8:00 PM</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Tabs>
        </div>
      </div>
    </main>
  )
}
