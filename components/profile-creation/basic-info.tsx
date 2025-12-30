"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MultiSelect } from "@/components/ui/multi-select"

const genres = ["Rock", "Pop", "Hip Hop", "Electronic", "Jazz", "Classical", "Country", "R&B", "Metal", "Folk", "Blues"]

export function BasicInfo({ profileData, updateProfileData }) {
  const [selectedGenres, setSelectedGenres] = useState(profileData.genres || [])

  const handleGenreChange = (newGenres) => {
    setSelectedGenres(newGenres)
    updateProfileData({ genres: newGenres })
  }

  return (
    <div className="space-y-6">
      <div>
        <Label htmlFor="bandName">Band Name</Label>
        <Input
          id="bandName"
          placeholder="Enter your band name"
          value={profileData.bandName || ""}
          onChange={(e) => updateProfileData({ bandName: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor="location">Location</Label>
        <Select value={profileData.location || ""} onValueChange={(value) => updateProfileData({ location: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select your location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="new-york">New York, NY</SelectItem>
            <SelectItem value="los-angeles">Los Angeles, CA</SelectItem>
            <SelectItem value="chicago">Chicago, IL</SelectItem>
            <SelectItem value="austin">Austin, TX</SelectItem>
            <SelectItem value="nashville">Nashville, TN</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="genres">Genres</Label>
        <MultiSelect
          options={genres.map((genre) => ({ label: genre, value: genre }))}
          selected={selectedGenres}
          onChange={handleGenreChange}
          placeholder="Select genres"
        />
      </div>
      <div>
        <Label htmlFor="description">Band Description</Label>
        <Textarea
          id="description"
          placeholder="Tell us about your band, influences, and background"
          value={profileData.description || ""}
          onChange={(e) => updateProfileData({ description: e.target.value })}
          rows={5}
        />
      </div>
    </div>
  )
}
