"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, ShoppingBag } from "lucide-react"

export function EngagementFeatures({ profileData, updateProfileData }) {
  const [events, setEvents] = useState(profileData.events || [])
  const [merchItems, setMerchItems] = useState(profileData.merchItems || [])
  const [socialLinks, setSocialLinks] = useState(profileData.socialLinks || {})

  const addEvent = () => {
    setEvents([...events, { date: "", venue: "", ticketLink: "" }])
    updateProfileData({ events: [...events, { date: "", venue: "", ticketLink: "" }] })
  }

  const updateEvent = (index, field, value) => {
    const updatedEvents = events.map((event, i) => {
      if (i === index) {
        return { ...event, [field]: value }
      }
      return event
    })
    setEvents(updatedEvents)
    updateProfileData({ events: updatedEvents })
  }

  const addMerchItem = () => {
    setMerchItems([...merchItems, { name: "", description: "", price: "" }])
    updateProfileData({ merchItems: [...merchItems, { name: "", description: "", price: "" }] })
  }

  const updateMerchItem = (index, field, value) => {
    const updatedItems = merchItems.map((item, i) => {
      if (i === index) {
        return { ...item, [field]: value }
      }
      return item
    })
    setMerchItems(updatedItems)
    updateProfileData({ merchItems: updatedItems })
  }

  const updateSocialLink = (platform, value) => {
    const updatedLinks = { ...socialLinks, [platform]: value }
    setSocialLinks(updatedLinks)
    updateProfileData({ socialLinks: updatedLinks })
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Upcoming Shows & Gigs</h2>
        {events.map((event, index) => (
          <Card key={index} className="mb-4">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <Calendar className="h-6 w-6 text-muted-foreground" />
                <div className="flex-grow space-y-2">
                  <Input type="date" value={event.date} onChange={(e) => updateEvent(index, "date", e.target.value)} />
                  <Input
                    placeholder="Venue"
                    value={event.venue}
                    onChange={(e) => updateEvent(index, "venue", e.target.value)}
                  />
                  <Input
                    placeholder="Ticket Link"
                    value={event.ticketLink}
                    onChange={(e) => updateEvent(index, "ticketLink", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        <Button onClick={addEvent} variant="outline" className="w-full">
          <Calendar className="mr-2 h-4 w-4" />
          Add Event
        </Button>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Merch Store</h2>
        {merchItems.map((item, index) => (
          <Card key={index} className="mb-4">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <ShoppingBag className="h-6 w-6 text-muted-foreground" />
                <div className="flex-grow space-y-2">
                  <Input
                    placeholder="Item Name"
                    value={item.name}
                    onChange={(e) => updateMerchItem(index, "name", e.target.value)}
                  />
                  <Textarea
                    placeholder="Item Description"
                    value={item.description}
                    onChange={(e) => updateMerchItem(index, "description", e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Price"
                    value={item.price}
                    onChange={(e) => updateMerchItem(index, "price", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        <Button onClick={addMerchItem} variant="outline" className="w-full">
          <ShoppingBag className="mr-2 h-4 w-4" />
          Add Merch Item
        </Button>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Social Media Links</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="instagram">Instagram</Label>
                <Input
                  id="instagram"
                  placeholder="Instagram profile URL"
                  value={socialLinks.instagram || ""}
                  onChange={(e) => updateSocialLink("instagram", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="twitter">Twitter</Label>
                <Input
                  id="twitter"
                  placeholder="Twitter profile URL"
                  value={socialLinks.twitter || ""}
                  onChange={(e) => updateSocialLink("twitter", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="facebook">Facebook</Label>
                <Input
                  id="facebook"
                  placeholder="Facebook page URL"
                  value={socialLinks.facebook || ""}
                  onChange={(e) => updateSocialLink("facebook", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="youtube">YouTube</Label>
                <Input
                  id="youtube"
                  placeholder="YouTube channel URL"
                  value={socialLinks.youtube || ""}
                  onChange={(e) => updateSocialLink("youtube", e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
