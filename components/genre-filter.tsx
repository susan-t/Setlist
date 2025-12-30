"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"

export function GenreFilter() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])

  const genres = [
    "Rock",
    "Alternative",
    "Indie",
    "Pop",
    "Electronic",
    "Hip Hop",
    "R&B",
    "Jazz",
    "Blues",
    "Folk",
    "Country",
    "Metal",
    "Punk",
    "Classical",
    "World",
  ]

  const toggleGenre = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre))
    } else {
      setSelectedGenres([...selectedGenres, genre])
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => (
        <Badge
          key={genre}
          variant={selectedGenres.includes(genre) ? "default" : "outline"}
          className="cursor-pointer"
          onClick={() => toggleGenre(genre)}
        >
          {genre}
        </Badge>
      ))}
    </div>
  )
}
