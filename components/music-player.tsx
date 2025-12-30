"use client"

import { useState } from "react"
import Image from "next/image"
import { Play, Pause, SkipBack, SkipForward } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent } from "@/components/ui/card"

interface MusicPlayerProps {
  title: string
  album: string
  duration: string
  coverUrl: string
}

export function MusicPlayer({ title, album, duration, coverUrl }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="shrink-0">
            <Image
              src={coverUrl || "/placeholder.svg"}
              alt={`${title} album cover`}
              width={60}
              height={60}
              className="rounded-md"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-medium truncate">{title}</h3>
                <p className="text-xs text-muted-foreground">{album}</p>
              </div>
              <div className="text-xs text-muted-foreground">{duration}</div>
            </div>
            <div className="flex items-center gap-2">
              <Slider defaultValue={[0]} max={100} step={1} className="flex-1" />
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <SkipBack className="h-4 w-4" />
              <span className="sr-only">Previous</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span className="sr-only">{isPlaying ? "Pause" : "Play"}</span>
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <SkipForward className="h-4 w-4" />
              <span className="sr-only">Next</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
