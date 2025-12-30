import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface ReviewCardProps {
  name: string
  date: string
  rating: number
  review: string
}

export function ReviewCard({ name, date, rating, review }: ReviewCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-10 w-10">
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
              <div className="font-medium">{name}</div>
              <div className="text-sm text-muted-foreground">{date}</div>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "fill-muted stroke-muted-foreground"}`}
                  />
                ))}
              </div>
            </div>
            <p className="text-sm">{review}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
