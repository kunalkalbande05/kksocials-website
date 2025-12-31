'use client'

import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import { motion } from 'framer-motion'
import { MapPin, Navigation, ZoomIn, ZoomOut, ExternalLink } from 'lucide-react'
import 'mapbox-gl/dist/mapbox-gl.css'

// Add your Mapbox token here (get one from mapbox.com)
const MAPBOX_TOKEN = 'pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbHZxZ2l2Z2owMWI0MmpxcWc2c2V5NnJhIn0.abc123' // Replace with your token

mapboxgl.accessToken = MAPBOX_TOKEN

const MapComponent = () => {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const [zoom, setZoom] = useState(12)
  const [isMapLoaded, setIsMapLoaded] = useState(false)

  useEffect(() => {
    if (!mapContainer.current || map.current) return

    // Initialize map
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11', // Premium dark theme
      center: [-74.006, 40.7128], // NYC coordinates (change to your location)
      zoom: zoom,
      pitch: 45, // 3D tilt effect
      bearing: -17.6,
      antialias: true,
      attributionControl: false
    })

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right')

    // Add custom attribution
    map.current.addControl(
      new mapboxgl.AttributionControl({
        customAttribution: '© KK Socials | Map data © Mapbox'
      })
    )

    // Add 3D buildings
    map.current.on('load', () => {
      setIsMapLoaded(true)
      
      if (map.current) {
        // Add 3D terrain (optional)
        map.current.addSource('mapbox-dem', {
          type: 'raster-dem',
          url: 'mapbox://mapbox.mapbox-terrain-dem-v1',
          tileSize: 512,
          maxzoom: 14
        })

        // Add sky layer for premium look
        map.current.setFog({
          color: 'rgb(186, 210, 235)',
          'high-color': 'rgb(36, 92, 223)',
          'horizon-blend': 0.02,
          'space-color': 'rgb(11, 11, 25)',
          'star-intensity': 0.15
        })

        // Add custom marker
        new mapboxgl.Marker({
          color: '#00FFF0',
          scale: 1.2
        })
          .setLngLat([-74.006, 40.7128])
          .setPopup(
            new mapboxgl.Popup({ offset: 25 })
              .setHTML(`
                <div class="p-3">
                  <h3 class="font-bold text-lg text-gray-900">KK Socials HQ</h3>
                  <p class="text-gray-600">Digital Strategy Headquarters</p>
                  <p class="text-sm text-gray-500 mt-2">Serving clients globally</p>
                </div>
              `)
          )
          .addTo(map.current)

        // Add pulse animation
        const pulseMarker = document.createElement('div')
        pulseMarker.className = 'pulse-marker'
        new mapboxgl.Marker(pulseMarker)
          .setLngLat([-74.006, 40.7128])
          .addTo(map.current)
      }
    })

    // Update zoom state when map zooms
    map.current.on('zoom', () => {
      if (map.current) {
        setZoom(Math.floor(map.current.getZoom()))
      }
    })

    // Cleanup
    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [])

  const handleZoomIn = () => {
    if (map.current && zoom < 20) {
      map.current.zoomIn()
    }
  }

  const handleZoomOut = () => {
    if (map.current && zoom > 10) {
      map.current.zoomOut()
    }
  }

  const handleResetLocation = () => {
    if (map.current) {
      map.current.flyTo({
        center: [-74.006, 40.7128],
        zoom: 12,
        pitch: 45,
        bearing: -17.6,
        duration: 2000
      })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-dark rounded-2xl p-4 md:p-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h3 className="text-xl font-bold mb-1">Our Global Presence</h3>
          <p className="text-gray-400 text-sm">Digital HQ • Worldwide Service Coverage</p>
        </div>
        <div className="flex items-center space-x-2">
          <a
            href="https://www.google.com/maps?q=40.7128,-74.006"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open in Maps</span>
          </a>
          <button
            onClick={handleResetLocation}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            title="Reset view"
          >
            <Navigation className="w-4 h-4" />
          </button>
          <div className="flex items-center space-x-1">
            <button
              onClick={handleZoomOut}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              title="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-sm text-gray-400 px-2">{zoom}x</span>
            <button
              onClick={handleZoomIn}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              title="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative aspect-video rounded-xl overflow-hidden">
        <div 
          ref={mapContainer} 
          className="w-full h-full rounded-xl"
        />
        
        {/* Loading overlay */}
        {!isMapLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-navy to-slate flex items-center justify-center">
            <div className="text-center">
              <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400">Loading interactive map...</p>
            </div>
          </div>
        )}

        {/* Custom marker pulse effect */}
        <style jsx global>{`
          .pulse-marker {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: rgba(0, 255, 240, 0.2);
            border: 2px solid #00FFF0;
            animation: pulse 2s infinite;
          }
          
          @keyframes pulse {
            0% {
              transform: scale(0.8);
              opacity: 1;
            }
            70% {
              transform: scale(1.2);
              opacity: 0.7;
            }
            100% {
              transform: scale(0.8);
              opacity: 1;
            }
          }
          
          .mapboxgl-popup-content {
            background: rgba(15, 23, 42, 0.95) !important;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1) !important;
            border-radius: 0.75rem !important;
            padding: 0 !important;
            color: white !important;
          }
          
          .mapboxgl-popup-tip {
            border-top-color: rgba(15, 23, 42, 0.95) !important;
          }
        `}</style>
      </div>

      {/* Map Info */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-400">
        <div className="flex items-center space-x-2 p-3 rounded-lg bg-white/5">
          <div className="w-2 h-2 rounded-full bg-primary"></div>
          <span>Digital headquarters location</span>
        </div>
        <div className="flex items-center space-x-2 p-3 rounded-lg bg-white/5">
          <div className="w-2 h-2 rounded-full bg-purple"></div>
          <span>Global client service coverage</span>
        </div>
        <div className="flex items-center space-x-2 p-3 rounded-lg bg-white/5">
          <MapPin className="w-4 h-4 text-orange" />
          <span>Click marker for details</span>
        </div>
      </div>

      {/* Setup Instructions */}
      <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
        <h4 className="font-medium text-primary mb-2">Mapbox Setup Required:</h4>
        <ol className="text-sm text-gray-300 space-y-1 list-decimal list-inside">
          <li>Get free token at <a href="https://mapbox.com" className="text-primary hover:underline">mapbox.com</a></li>
          <li>Replace token in MapComponent.tsx (line 11)</li>
          <li>Update coordinates to your location (lines 28, 78, 96)</li>
        </ol>
      </div>
    </motion.div>
  )
}

export default MapComponent