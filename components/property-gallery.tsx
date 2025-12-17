"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

interface PropertyGalleryProps {
  images: string[]
  videos?: string[]
  name: string
}

export function PropertyGallery({ images, videos, name }: PropertyGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const allMedia = [...images, ...(videos || [])]

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? allMedia.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === allMedia.length - 1 ? 0 : prev + 1))
  }

  const isVideo = (url: string) => url.includes("youtube") || url.includes("vimeo") || url.includes("embed")

  return (
    <>
      <div className="grid gap-2 md:grid-cols-4 md:grid-rows-2">
        {/* Main Image */}
        <button
          onClick={() => {
            setSelectedIndex(0)
            setIsOpen(true)
          }}
          className="group relative h-[300px] overflow-hidden rounded-lg md:col-span-2 md:row-span-2 md:h-full"
        >
          <Image
            src={images[0] || "/placeholder.svg"}
            alt={`${name} - Main`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
        </button>

        {/* Thumbnail Images */}
        {images.slice(1, 5).map((image, index) => (
          <button
            key={index + 1}
            onClick={() => {
              setSelectedIndex(index + 1)
              setIsOpen(true)
            }}
            className="group relative h-[150px] overflow-hidden rounded-lg"
          >
            <Image
              src={image || "/placeholder.svg"}
              alt={`${name} - ${index + 2}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
            {index === 3 && images.length > 5 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-xl font-bold text-white">
                +{images.length - 5}
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-6xl p-0">
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 z-50 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>

            <div className="relative flex h-[80vh] items-center justify-center bg-black">
              {isVideo(allMedia[selectedIndex]) ? (
                <iframe
                  src={allMedia[selectedIndex]}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <Image
                  src={allMedia[selectedIndex] || "/placeholder.svg"}
                  alt={`${name} - ${selectedIndex + 1}`}
                  fill
                  className="object-contain"
                />
              )}
            </div>

            {allMedia.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 top-1/2 z-50 -translate-y-1/2 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white"
                  onClick={handlePrevious}
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 z-50 -translate-y-1/2 rounded-full bg-black/50 text-white hover:bg-black/70 hover:text-white"
                  onClick={handleNext}
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </>
            )}

            <div className="absolute bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white">
              {selectedIndex + 1} / {allMedia.length}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
