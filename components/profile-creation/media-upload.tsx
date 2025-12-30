"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, Music, Video } from "lucide-react"

export function MediaUpload({ profileData, updateProfileData }) {
  const [coverPhoto, setCoverPhoto] = useState(profileData.coverPhoto || null)
  const [profilePicture, setProfilePicture] = useState(profileData.profilePicture || null)
  const [musicTracks, setMusicTracks] = useState(profileData.musicTracks || [])
  const [videos, setVideos] = useState(profileData.videos || [])

  const handleFileUpload = (event, type) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        switch (type) {
          case "cover":
            setCoverPhoto(reader.result)
            updateProfileData({ coverPhoto: reader.result })
            break
          case "profile":
            setProfilePicture(reader.result)
            updateProfileData({ profilePicture: reader.result })
            break
          default:
            break
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const addMusicTrack = () => {
    setMusicTracks([...musicTracks, { title: "", url: "" }])
    updateProfileData({ musicTracks: [...musicTracks, { title: "", url: "" }] })
  }

  const updateMusicTrack = (index, field, value) => {
    const updatedTracks = musicTracks.map((track, i) => {
      if (i === index) {
        return { ...track, [field]: value }
      }
      return track
    })
    setMusicTracks(updatedTracks)
    updateProfileData({ musicTracks: updatedTracks })
  }

  const addVideo = () => {
    setVideos([...videos, { title: "", url: "" }])
    updateProfileData({ videos: [...videos, { title: "", url: "" }] })
  }

  const updateVideo = (index, field, value) => {
    const updatedVideos = videos.map((video, i) => {
      if (i === index) {
        return { ...video, [field]: value }
      }
      return video
    })
    setVideos(updatedVideos)
    updateProfileData({ videos: updatedVideos })
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Media Upload</h2>
      <div>
        <Label htmlFor="coverPhoto">Cover Photo</Label>
        <div className="mt-2 flex items-center justify-center w-full h-48 border-2 border-dashed rounded-lg">
          {coverPhoto ? (
            <img src={coverPhoto || "/placeholder.svg"} alt="Cover" className="w-full h-full object-cover rounded-lg" />
          ) : (
            <Button variant="outline" onClick={() => document.getElementById("coverPhotoInput").click()}>
              <Upload className="mr-2 h-4 w-4" />
              Upload Cover Photo
            </Button>
          )}
          <Input
            id="coverPhotoInput"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileUpload(e, "cover")}
          />
        </div>
      </div>
      <div>
        <Label htmlFor="profilePicture">Profile Picture</Label>
        <div className="mt-2 flex items-center justify-center w-32 h-32 border-2 border-dashed rounded-full">
          {profilePicture ? (
            <img
              src={profilePicture || "/placeholder.svg"}
              alt="Profile"
              className="w-full h-full object-cover rounded-full"
            />
          ) : (
            <Button variant="outline" onClick={() => document.getElementById("profilePictureInput").click()}>
              <Upload className="mr-2 h-4 w-4" />
              Upload
            </Button>
          )}
          <Input
            id="profilePictureInput"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileUpload(e, "profile")}
          />
        </div>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-4">Music Tracks</h3>
        {musicTracks.map((track, index) => (
          <Card key={index} className="mb-4">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <Music className="h-6 w-6 text-muted-foreground" />
                <div className="flex-grow space-y-2">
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
              </div>
            </CardContent>
          </Card>
        ))}
        <Button onClick={addMusicTrack} variant="outline" className="w-full">
          <Music className="mr-2 h-4 w-4" />
          Add Music Track
        </Button>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-4">Videos</h3>
        {videos.map((video, index) => (
          <Card key={index} className="mb-4">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <Video className="h-6 w-6 text-muted-foreground" />
                <div className="flex-grow space-y-2">
                  <Input
                    placeholder="Video title"
                    value={video.title}
                    onChange={(e) => updateVideo(index, "title", e.target.value)}
                  />
                  <Input
                    placeholder="Video URL (YouTube, Vimeo, etc.)"
                    value={video.url}
                    onChange={(e) => updateVideo(index, "url", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        <Button onClick={addVideo} variant="outline" className="w-full">
          <Video className="mr-2 h-4 w-4" />
          Add Video
        </Button>
      </div>
    </div>
  )
}
