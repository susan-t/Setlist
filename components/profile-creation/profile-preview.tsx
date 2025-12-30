import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Music, ShoppingBag } from "lucide-react"

export function ProfilePreview({ profileData }) {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Profile Preview</h2>
      <div className="relative w-full h-48 rounded-lg overflow-hidden">
        {profileData.coverPhoto && (
          <Image src={profileData.coverPhoto || "/placeholder.svg"} alt="Cover Photo" layout="fill" objectFit="cover" />
        )}
      </div>
      <div className="flex items-center space-x-4">
        <div className="relative w-24 h-24 rounded-full overflow-hidden">
          {profileData.profilePicture && (
            <Image
              src={profileData.profilePicture || "/placeholder.svg"}
              alt="Profile Picture"
              layout="fill"
              objectFit="cover"
            />
          )}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{profileData.bandName}</h1>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{profileData.location}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {profileData.genres &&
          profileData.genres.map((genre) => (
            <Badge key={genre} variant="secondary">
              {genre}
            </Badge>
          ))}
      </div>
      <Tabs defaultValue="about">
        <TabsList>
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="music">Music</TabsTrigger>
          <TabsTrigger value="shows">Shows</TabsTrigger>
          <TabsTrigger value="merch">Merch</TabsTrigger>
        </TabsList>
        <TabsContent value="about">
          <Card>
            <CardContent className="pt-6">
              <p>{profileData.description}</p>
            </CardContent>
          </Card>
          {profileData.members && profileData.members.length > 0 && (
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Band Members</CardTitle>
              </CardHeader>
              <CardContent>
                {profileData.members.map((member, index) => (
                  <div key={index} className="mb-4">
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                    <p className="text-sm">{member.bio}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </TabsContent>
        <TabsContent value="music">
          <Card>
            <CardContent className="pt-6">
              {profileData.musicTracks &&
                profileData.musicTracks.map((track, index) => (
                  <div key={index} className="flex items-center space-x-4 mb-4">
                    <Music className="h-6 w-6 text-muted-foreground" />
                    <div>
                      <h3 className="font-semibold">{track.title}</h3>
                      <a
                        href={track.url}
                        className="text-sm text-primary hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Listen
                      </a>
                    </div>
                  </div>
                ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="shows">
          <Card>
            <CardContent className="pt-6">
              {profileData.events &&
                profileData.events.map((event, index) => (
                  <div key={index} className="flex items-center space-x-4 mb-4">
                    <Calendar className="h-6 w-6 text-muted-foreground" />
                    <div>
                      <h3 className="font-semibold">{event.venue}</h3>
                      <p className="text-sm text-muted-foreground">{event.date}</p>
                      <a
                        href={event.ticketLink}
                        className="text-sm text-primary hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Tickets
                      </a>
                    </div>
                  </div>
                ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="merch">
          <Card>
            <CardContent className="pt-6">
              {profileData.merchItems &&
                profileData.merchItems.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 mb-4">
                    <ShoppingBag className="h-6 w-6 text-muted-foreground" />
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm">{item.description}</p>
                      <p className="text-sm font-medium">${item.price}</p>
                    </div>
                  </div>
                ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
