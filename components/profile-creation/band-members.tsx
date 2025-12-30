"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PlusCircle, X } from "lucide-react"

export function BandMembers({ profileData, updateProfileData }) {
  const [members, setMembers] = useState(profileData.members || [])

  const addMember = () => {
    setMembers([...members, { name: "", role: "", bio: "" }])
  }

  const updateMember = (index, field, value) => {
    const updatedMembers = members.map((member, i) => {
      if (i === index) {
        return { ...member, [field]: value }
      }
      return member
    })
    setMembers(updatedMembers)
    updateProfileData({ members: updatedMembers })
  }

  const removeMember = (index) => {
    const updatedMembers = members.filter((_, i) => i !== index)
    setMembers(updatedMembers)
    updateProfileData({ members: updatedMembers })
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Band Members</h2>
      {members.map((member, index) => (
        <Card key={index} className="relative">
          <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeMember(index)}>
            <X className="h-4 w-4" />
          </Button>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor={`name-${index}`}>Name</Label>
                <Input
                  id={`name-${index}`}
                  value={member.name}
                  onChange={(e) => updateMember(index, "name", e.target.value)}
                  placeholder="Member name"
                />
              </div>
              <div>
                <Label htmlFor={`role-${index}`}>Role</Label>
                <Input
                  id={`role-${index}`}
                  value={member.role}
                  onChange={(e) => updateMember(index, "role", e.target.value)}
                  placeholder="e.g. Lead Guitar, Vocals"
                />
              </div>
              <div>
                <Label htmlFor={`bio-${index}`}>Bio</Label>
                <Textarea
                  id={`bio-${index}`}
                  value={member.bio}
                  onChange={(e) => updateMember(index, "bio", e.target.value)}
                  placeholder="Short bio"
                  rows={3}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      <Button onClick={addMember} variant="outline" className="w-full">
        <PlusCircle className="mr-2 h-4 w-4" />
        Add Band Member
      </Button>
    </div>
  )
}
