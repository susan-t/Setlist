"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Music,
  Users,
  Upload,
  Camera,
  Calendar,
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  Plus,
  X,
  CheckCircle,
} from "lucide-react"

const steps = [
  { id: 1, name: "Basic Info", icon: Music },
  { id: 2, name: "Band Members", icon: Users },
  { id: 3, name: "Media Upload", icon: Upload },
  { id: 4, name: "Social & Events", icon: Calendar },
  { id: 5, name: "Preview", icon: CheckCircle },
]

const genres = [
  "Rock",
  "Pop",
  "Hip Hop",
  "Electronic",
  "Jazz",
  "Classical",
  "Country",
  "R&B",
  "Metal",
  "Folk",
  "Blues",
  "Alternative",
  "Indie",
  "Punk",
  "Reggae",
  "World",
]

const locations = [
  "Milwaukee, WI",
  "Chicago, IL",
  "Minneapolis, MN",
  "Detroit, MI",
  "Madison, WI",
  "Green Bay, WI",
  "Rockford, IL",
  "Grand Rapids, MI",
]

export default function CreateProfile() {
  const [currentStep, setCurrentStep] = useState(1)
  const [profileData, setProfileData] = useState({
    bandName: "",
    location: "",
    genres: [],
    description: "",
    members: [],
    coverPhoto: null,
    profilePicture: null,
    musicTracks: [],
    videos: [],
    events: [],
    socialLinks: {},
    merchItems: [],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleNextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Create slug from band name
      const slug = profileData.bandName
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "")

      // Show success message
      alert(`Profile Created Successfully! Your band "${profileData.bandName}" is now live on SETLIST!`)

      // Redirect to the band's profile page
      router.push(`/band/${slug}`)
    } catch (error) {
      console.error("Error submitting profile:", error)
      alert("There was a problem creating your profile. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const updateProfileData = (newData) => {
    setProfileData((prevData) => ({ ...prevData, ...newData }))
  }

  const addGenre = (genre) => {
    if (!profileData.genres.includes(genre)) {
      updateProfileData({ genres: [...profileData.genres, genre] })
    }
  }

  const removeGenre = (genre) => {
    updateProfileData({ genres: profileData.genres.filter((g) => g !== genre) })
  }

  const addMember = () => {
    updateProfileData({
      members: [...profileData.members, { name: "", role: "", bio: "" }],
    })
  }

  const updateMember = (index, field, value) => {
    const updatedMembers = profileData.members.map((member, i) => {
      if (i === index) {
        return { ...member, [field]: value }
      }
      return member
    })
    updateProfileData({ members: updatedMembers })
  }

  const removeMember = (index) => {
    updateProfileData({
      members: profileData.members.filter((_, i) => i !== index),
    })
  }

  const addMusicTrack = () => {
    updateProfileData({
      musicTracks: [...profileData.musicTracks, { title: "", url: "", description: "" }],
    })
  }

  const updateMusicTrack = (index, field, value) => {
    const updatedTracks = profileData.musicTracks.map((track, i) => {
      if (i === index) {
        return { ...track, [field]: value }
      }
      return track
    })
    updateProfileData({ musicTracks: updatedTracks })
  }

  const removeMusicTrack = (index) => {
    updateProfileData({
      musicTracks: profileData.musicTracks.filter((_, i) => i !== index),
    })
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return profileData.bandName && profileData.location && profileData.genres.length > 0
      case 2:
        return true // Band members are optional
      case 3:
        return true // Media is optional
      case 4:
        return true // Social links are optional
      default:
        return true
    }
  }

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Create Your Band Profile</h1>
        <p className="text-muted-foreground">Join the SETLIST community and start connecting with fans</p>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <Progress value={(currentStep / steps.length) * 100} className="mb-4" />
        <div className="flex justify-between">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.id}
                className={`flex flex-col items-center ${
                  step.id === currentStep
                    ? "text-primary"
                    : step.id < currentStep
                      ? "text-green-600"
                      : "text-muted-foreground"
                }`}
              >
                <div
                  className={`rounded-full p-2 mb-1 ${
                    step.id === currentStep ? "bg-primary/10" : step.id < currentStep ? "bg-green-100" : "bg-muted"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-xs font-medium">{step.name}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Step Content */}
      <Card className="mb-8">
        <CardContent className="p-6">
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <CardTitle className="mb-4">Tell us about your band</CardTitle>
                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="bandName">Band Name *</Label>
                    <Input
                      id="bandName"
                      placeholder="Enter your band name"
                      value={profileData.bandName}
                      onChange={(e) => updateProfileData({ bandName: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location *</Label>
                    <Select
                      value={profileData.location}
                      onValueChange={(value) => updateProfileData({ location: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your location" />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((location) => (
                          <SelectItem key={location} value={location}>
                            {location}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Genres * (Select at least one)</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {genres.map((genre) => (
                        <Badge
                          key={genre}
                          variant={profileData.genres.includes(genre) ? "default" : "outline"}
                          className="cursor-pointer"
                          onClick={() => (profileData.genres.includes(genre) ? removeGenre(genre) : addGenre(genre))}
                        >
                          {genre}
                        </Badge>
                      ))}
                    </div>
                    {profileData.genres.length > 0 && (
                      <div className="mt-2">
                        <p className="text-sm text-muted-foreground">Selected genres:</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {profileData.genres.map((genre) => (
                            <Badge key={genre} className="text-xs">
                              {genre}
                              <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => removeGenre(genre)} />
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="description">Band Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Tell us about your band, influences, and background..."
                      value={profileData.description}
                      onChange={(e) => updateProfileData({ description: e.target.value })}
                      rows={4}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Band Members */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <CardTitle className="mb-4">Band Members</CardTitle>
                <CardDescription className="mb-4">
                  Add your band members to showcase your team (optional)
                </CardDescription>

                {profileData.members.map((member, index) => (
                  <Card key={index} className="mb-4">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-semibold">Member {index + 1}</h4>
                        <Button variant="ghost" size="sm" onClick={() => removeMember(index)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid gap-3">
                        <div>
                          <Label>Name</Label>
                          <Input
                            value={member.name}
                            onChange={(e) => updateMember(index, "name", e.target.value)}
                            placeholder="Member name"
                          />
                        </div>
                        <div>
                          <Label>Role</Label>
                          <Input
                            value={member.role}
                            onChange={(e) => updateMember(index, "role", e.target.value)}
                            placeholder="e.g. Lead Guitar, Vocals"
                          />
                        </div>
                        <div>
                          <Label>Bio</Label>
                          <Textarea
                            value={member.bio}
                            onChange={(e) => updateMember(index, "bio", e.target.value)}
                            placeholder="Short bio"
                            rows={2}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Button onClick={addMember} variant="outline" className="w-full bg-transparent">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Band Member
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Media Upload */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <CardTitle className="mb-4">Media & Music</CardTitle>
                <CardDescription className="mb-4">Upload photos and add links to your music (optional)</CardDescription>

                <Tabs defaultValue="photos" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="photos">Photos</TabsTrigger>
                    <TabsTrigger value="music">Music</TabsTrigger>
                  </TabsList>

                  <TabsContent value="photos" className="space-y-4">
                    <div>
                      <Label>Cover Photo</Label>
                      <div className="mt-2 flex items-center justify-center w-full h-32 border-2 border-dashed rounded-lg">
                        <div className="text-center">
                          <Camera className="mx-auto h-8 w-8 text-muted-foreground" />
                          <p className="mt-2 text-sm text-muted-foreground">Upload cover photo</p>
                          <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                            Choose File
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label>Profile Picture</Label>
                      <div className="mt-2 flex items-center justify-center w-24 h-24 border-2 border-dashed rounded-full">
                        <div className="text-center">
                          <Camera className="mx-auto h-6 w-6 text-muted-foreground" />
                          <Button variant="outline" size="sm" className="mt-1 text-xs bg-transparent">
                            Upload
                          </Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="music" className="space-y-4">
                    {profileData.musicTracks.map((track, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="font-semibold">Track {index + 1}</h4>
                            <Button variant="ghost" size="sm" onClick={() => removeMusicTrack(index)}>
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="grid gap-3">
                            <Input
                              placeholder="Track title"
                              value={track.title}
                              onChange={(e) => updateMusicTrack(index, "title", e.target.value)}
                            />
                            <Input
                              placeholder="Track URL (Spotify, SoundCloud, etc.)"
                              value={track.url}
                              onChange={(e) => updateMusicTrack(index, "url", e.target.value)}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    ))}

                    <Button onClick={addMusicTrack} variant="outline" className="w-full bg-transparent">
                      <Music className="mr-2 h-4 w-4" />
                      Add Music Track
                    </Button>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          )}

          {/* Step 4: Social & Events */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <CardTitle className="mb-4">Social Media & Contact</CardTitle>
                <CardDescription className="mb-4">
                  Add your social media links to help fans connect with you (optional)
                </CardDescription>

                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="instagram">Instagram</Label>
                    <div className="flex">
                      <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-muted">
                        <Instagram className="h-4 w-4" />
                      </div>
                      <Input
                        id="instagram"
                        placeholder="@yourbandname"
                        className="rounded-l-none"
                        value={profileData.socialLinks.instagram || ""}
                        onChange={(e) =>
                          updateProfileData({
                            socialLinks: { ...profileData.socialLinks, instagram: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="twitter">Twitter</Label>
                    <div className="flex">
                      <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-muted">
                        <Twitter className="h-4 w-4" />
                      </div>
                      <Input
                        id="twitter"
                        placeholder="@yourbandname"
                        className="rounded-l-none"
                        value={profileData.socialLinks.twitter || ""}
                        onChange={(e) =>
                          updateProfileData({
                            socialLinks: { ...profileData.socialLinks, twitter: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="facebook">Facebook</Label>
                    <div className="flex">
                      <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-muted">
                        <Facebook className="h-4 w-4" />
                      </div>
                      <Input
                        id="facebook"
                        placeholder="facebook.com/yourbandname"
                        className="rounded-l-none"
                        value={profileData.socialLinks.facebook || ""}
                        onChange={(e) =>
                          updateProfileData({
                            socialLinks: { ...profileData.socialLinks, facebook: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="youtube">YouTube</Label>
                    <div className="flex">
                      <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-muted">
                        <Youtube className="h-4 w-4" />
                      </div>
                      <Input
                        id="youtube"
                        placeholder="youtube.com/@yourbandname"
                        className="rounded-l-none"
                        value={profileData.socialLinks.youtube || ""}
                        onChange={(e) =>
                          updateProfileData({
                            socialLinks: { ...profileData.socialLinks, youtube: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Preview */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div>
                <CardTitle className="mb-4">Profile Preview</CardTitle>
                <CardDescription className="mb-4">Review your band profile before publishing</CardDescription>

                <div className="space-y-6">
                  <div className="border rounded-lg p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                        <Music className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">{profileData.bandName || "Your Band Name"}</h2>
                        <p className="text-muted-foreground">{profileData.location || "Your Location"}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {profileData.genres.map((genre) => (
                            <Badge key={genre} variant="secondary" className="text-xs">
                              {genre}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {profileData.description && (
                      <div className="mb-4">
                        <h3 className="font-semibold mb-2">About</h3>
                        <p className="text-sm text-muted-foreground">{profileData.description}</p>
                      </div>
                    )}

                    {profileData.members.length > 0 && (
                      <div className="mb-4">
                        <h3 className="font-semibold mb-2">Band Members</h3>
                        <div className="space-y-2">
                          {profileData.members.map((member, index) => (
                            <div key={index} className="text-sm">
                              <span className="font-medium">{member.name}</span>
                              {member.role && <span className="text-muted-foreground"> - {member.role}</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {profileData.musicTracks.length > 0 && (
                      <div className="mb-4">
                        <h3 className="font-semibold mb-2">Music</h3>
                        <div className="space-y-1">
                          {profileData.musicTracks.map((track, index) => (
                            <div key={index} className="text-sm">
                              <span className="font-medium">{track.title}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button onClick={handlePreviousStep} disabled={currentStep === 1} variant="outline">
          Previous
        </Button>

        {currentStep < steps.length ? (
          <Button onClick={handleNextStep} disabled={!canProceed()}>
            Next
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={!canProceed() || isSubmitting}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            {isSubmitting ? "Creating Profile..." : "Create Profile"}
          </Button>
        )}
      </div>
    </div>
  )
}
