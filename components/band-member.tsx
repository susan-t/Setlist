import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

interface BandMemberProps {
  name: string
  role: string
  imageUrl: string
  bio: string
}

export function BandMember({ name, role, imageUrl, bio }: BandMemberProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="shrink-0">
            <div className="w-24 h-24 rounded-full overflow-hidden">
              <Image
                src={imageUrl || "/placeholder.svg"}
                alt={name}
                width={100}
                height={100}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold">{name}</h3>
            <p className="text-sm text-muted-foreground mb-2">{role}</p>
            <p className="text-sm">{bio}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
