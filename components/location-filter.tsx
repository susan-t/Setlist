"use client"

import { useState } from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

const locations = [
  { value: "milwaukee", label: "Milwaukee, WI" },
  { value: "seattle", label: "Seattle, WA" },
  { value: "san-francisco", label: "San Francisco, CA" },
  { value: "los-angeles", label: "Los Angeles, CA" },
  { value: "new-york", label: "New York, NY" },
  { value: "austin", label: "Austin, TX" },
  { value: "chicago", label: "Chicago, IL" },
  { value: "nashville", label: "Nashville, TN" },
  { value: "denver", label: "Denver, CO" },
  { value: "atlanta", label: "Atlanta, GA" },
]

export function LocationFilter() {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("milwaukee")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between bg-transparent"
        >
          {value ? locations.find((location) => location.value === value)?.label : "Select location..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder="Search location..." />
          <CommandList>
            <CommandEmpty>No location found.</CommandEmpty>
            <CommandGroup>
              {locations.map((location) => (
                <CommandItem
                  key={location.value}
                  value={location.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  <Check className={cn("mr-2 h-4 w-4", value === location.value ? "opacity-100" : "opacity-0")} />
                  {location.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
