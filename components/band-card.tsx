import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { Star, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface BandCardProps {
  name: string
  imageUrl: string
  genre: string
  location: string
  rating: number
  slug: string
  badge?: React.ReactNode
}

export function BandCard({ name, imageUrl, genre, location, rating, slug, badge }: BandCardProps) {
  return (
    <Link href={`/band/${slug}`}>
      <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="relative aspect-[3/2] w-full">
          <Image src={imageUrl || "/placeholder.svg"} alt={name} fill className="object-cover" />
          {badge && <div className="absolute top-2 right-2">{badge}</div>}
        </div>
        <CardContent className="p-4">
          <h3 className="font-bold text-lg truncate">{name}</h3>
          <p className="text-sm text-muted-foreground">{genre}</p>
          <div className="flex justify-between items-center mt-2">
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="h-3 w-3 mr-1" />
              {location}
            </div>
            <div className="flex items-center">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
              <span className="text-sm font-medium">{rating}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
