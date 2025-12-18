'use client'

import Image from 'next/image'
import { useState } from 'react'

/**
 * Motorized Pergolas – Mobile-first hero carousel
 * - Vertical swipe (scroll)
 * - Locked colors
 * - Clean indicators
 * - No accidental clicks
 */

const images = [
  '/images/pergolas/motorized-1.jpg',
  '/images/pergolas/motorized-2.jpg',
  '/images/pergolas/motorized-3.jpg',
]

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-start pt-12">
      
      {/* Header */}
      <div className="w-full max-w-md px-6 flex items-center justify-between mb-6">
        <div>
          <p className="text-xs tracking-widest text-gray-400">PERGOLAS</p>
          <h1 className="text-2xl font-semibold">Pergolas</h1>
          <p className="text-xs text-gray-400 mt-1">
            Motorized • Architectural • Wood
          </p>
        </div>

        {/* Details button */}
        <button
          className="rounded-full border border-gray-700 px-4 py-1 text-sm
                     hover:bg-white hover:text-black transition-all"
        >
          Details
        </button>
      </div>

      {/* Image viewport */}
      <div className="relative w-[320px] h-[520px] rounded-2xl overflow-hidden border border-gray-800">

        {/* Vertical image stack */}
        <div
          className="h-full w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth"
          onScroll={(e) => {
            const scrollTop = e.currentTarget.scrollTop
            const height = e.currentTarget.clientHeight
            setActiveIndex(Math.round(scrollTop / height))
          }}
        >
          {images.map((src, i) => (
            <div
              key={i}
              className="relative h-[520px] w-full snap-start"
            >
              <Image
                src={src}
                alt={`Motorized pergola ${i + 1}`}
                fill
                priority={i === 0}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Vertical indicators */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          {images.map((_, i) => (
            <div
              key={i}
              className={`w-[3px] h-6 rounded-full transition-all ${
                activeIndex === i ? 'bg-orange-500' : 'bg-gray-700'
              }`}
            />
          ))}
        </div>

        {/* Caption */}
        <div className="absolute bottom-4 left-4 right-4 bg-black/70 rounded-xl p-4">
          <p className="text-[10px] tracking-widest text-gray-400 mb-1">
            FEATURED
          </p>
          <h2 className="text-lg font-semibold">Motorized Pergolas</h2>
          <p className="text-sm text-gray-300 mt-1">
            Adjustable louvers. Rain-ready. Built for year-round comfort.
          </p>
        </div>
      </div>

      {/* CTA */}
      <button
        className="mt-8 w-[320px] rounded-xl bg-orange-600 py-3 font-semibold
                   hover:bg-orange-500 active:scale-[0.98] transition-all"
      >
        Schedule Consultation
      </button>
    </main>
  )
}
