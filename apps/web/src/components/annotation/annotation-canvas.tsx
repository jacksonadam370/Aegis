"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/utils/utils"

interface Annotation {
  id: string
  type: "bbox" | "polygon" | "keypoint" | "mask"
  label: string
  color: string
  points?: { x: number; y: number }[]
  bbox?: { x: number; y: number; width: number; height: number }
  selected?: boolean
}

interface AnnotationCanvasProps {
  annotations?: Annotation[]
  selectedId?: string | null
  onSelect?: (id: string | null) => void
  zoom?: number
}

const mockAnnotations: Annotation[] = [
  {
    id: "1",
    type: "bbox",
    label: "轿车",
    color: "#58A6FF",
    bbox: { x: 120, y: 280, width: 100, height: 60 }
  },
  {
    id: "2",
    type: "bbox",
    label: "SUV",
    color: "#3FB950",
    bbox: { x: 280, y: 300, width: 120, height: 70 }
  },
  {
    id: "3",
    type: "bbox",
    label: "行人",
    color: "#F0883E",
    bbox: { x: 450, y: 250, width: 40, height: 100 }
  },
  {
    id: "4",
    type: "polygon",
    label: "道路",
    color: "#A371F7",
    points: [
      { x: 0, y: 350 },
      { x: 200, y: 320 },
      { x: 500, y: 330 },
      { x: 700, y: 350 },
      { x: 700, y: 450 },
      { x: 0, y: 450 }
    ]
  },
  {
    id: "5",
    type: "mask",
    label: "天空",
    color: "#39D0D8"
  }
]

export function AnnotationCanvas({ 
  annotations = mockAnnotations, 
  selectedId = null,
  onSelect,
  zoom = 100
}: AnnotationCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [isPanning, setIsPanning] = useState(false)
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 })
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (rect) {
      setCursorPos({
        x: Math.round((e.clientX - rect.left) / (zoom / 100)),
        y: Math.round((e.clientY - rect.top) / (zoom / 100))
      })
    }
  }

  return (
    <div 
      className="flex-1 relative overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(45deg, #1C2128 25%, transparent 25%),
          linear-gradient(-45deg, #1C2128 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, #1C2128 75%),
          linear-gradient(-45deg, transparent 75%, #1C2128 75%)
        `,
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
        backgroundColor: '#161B22'
      }}
    >
      {/* Canvas Container */}
      <div 
        ref={canvasRef}
        className="absolute inset-0 flex items-center justify-center"
        onMouseMove={handleMouseMove}
      >
        <div 
          className="relative bg-[#1C2128] rounded-lg overflow-hidden shadow-2xl"
          style={{
            width: 700,
            height: 450,
            transform: `scale(${zoom / 100}) translate(${panOffset.x}px, ${panOffset.y}px)`
          }}
        >
          {/* Placeholder Image */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#87CEEB] to-[#E0F4FF]">
            {/* Sky gradient */}
            <div className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-[#87CEEB] to-[#B0E0E6]" />
            
            {/* Buildings silhouette */}
            <div className="absolute bottom-[40%] left-[10%] w-[30%] h-[35%] bg-[#2C3E50]/30 rounded-t-lg" />
            <div className="absolute bottom-[40%] left-[35%] w-[20%] h-[40%] bg-[#34495E]/30 rounded-t-lg" />
            <div className="absolute bottom-[40%] right-[15%] w-[25%] h-[45%] bg-[#2C3E50]/30 rounded-t-lg" />
            
            {/* Road */}
            <div className="absolute bottom-0 inset-x-0 h-[35%] bg-[#485460]" />
            <div className="absolute bottom-[15%] inset-x-0 h-1 bg-[#D29922]/70" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #D29922 0, #D29922 30px, transparent 30px, transparent 60px)' }} />
            
            {/* Trees */}
            <div className="absolute bottom-[35%] left-[5%]">
              <div className="w-12 h-20 bg-[#2D5016]/60 rounded-full" />
            </div>
            <div className="absolute bottom-[38%] left-[8%]">
              <div className="w-16 h-24 bg-[#3D6B1F]/60 rounded-full" />
            </div>
          </div>
          
          {/* Annotations SVG Overlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Polygon annotations */}
            {annotations.filter(a => a.type === "polygon" && a.points).map((annotation) => (
              <g key={annotation.id}>
                <polygon
                  points={annotation.points!.map(p => `${p.x},${p.y}`).join(' ')}
                  fill={`${annotation.color}40`}
                  stroke={annotation.color}
                  strokeWidth={selectedId === annotation.id ? 3 : 2}
                  className={cn(
                    "pointer-events-auto cursor-pointer transition-all",
                    selectedId === annotation.id && "filter drop-shadow-[0_0_4px_rgba(88,166,255,0.5)]"
                  )}
                  onClick={() => onSelect?.(annotation.id)}
                />
              </g>
            ))}
            
            {/* BBox annotations */}
            {annotations.filter(a => a.type === "bbox" && a.bbox).map((annotation) => (
              <g key={annotation.id}>
                <rect
                  x={annotation.bbox!.x}
                  y={annotation.bbox!.y}
                  width={annotation.bbox!.width}
                  height={annotation.bbox!.height}
                  fill={`${annotation.color}20`}
                  stroke={annotation.color}
                  strokeWidth={selectedId === annotation.id ? 3 : 2}
                  strokeDasharray={selectedId === annotation.id ? "none" : "none"}
                  className={cn(
                    "pointer-events-auto cursor-pointer transition-all",
                    selectedId === annotation.id && "filter drop-shadow-[0_0_4px_rgba(88,166,255,0.5)]"
                  )}
                  onClick={() => onSelect?.(annotation.id)}
                />
                {/* Label */}
                <rect
                  x={annotation.bbox!.x}
                  y={annotation.bbox!.y - 20}
                  width={annotation.label.length * 12 + 16}
                  height={20}
                  fill={annotation.color}
                  rx={4}
                />
                <text
                  x={annotation.bbox!.x + 8}
                  y={annotation.bbox!.y - 6}
                  fill="#0D1117"
                  fontSize={12}
                  fontWeight={500}
                  fontFamily="Inter, sans-serif"
                >
                  {annotation.label}
                </text>
                
                {/* Resize handles for selected */}
                {selectedId === annotation.id && (
                  <>
                    {/* Corner handles */}
                    {[
                      { x: annotation.bbox!.x, y: annotation.bbox!.y },
                      { x: annotation.bbox!.x + annotation.bbox!.width, y: annotation.bbox!.y },
                      { x: annotation.bbox!.x, y: annotation.bbox!.y + annotation.bbox!.height },
                      { x: annotation.bbox!.x + annotation.bbox!.width, y: annotation.bbox!.y + annotation.bbox!.height }
                    ].map((handle, i) => (
                      <circle
                        key={i}
                        cx={handle.x}
                        cy={handle.y}
                        r={5}
                        fill="#0D1117"
                        stroke="#58A6FF"
                        strokeWidth={2}
                        className="pointer-events-auto cursor-nwse-resize"
                      />
                    ))}
                  </>
                )}
              </g>
            ))}
          </svg>
          
          {/* Ruler - Top */}
          <div className="absolute top-0 left-8 right-0 h-6 bg-[#161B22]/90 flex items-end border-b border-border">
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="flex-1 flex items-end justify-center">
                <span className="text-[10px] font-mono text-muted-foreground mb-0.5">
                  {i * 50}
                </span>
              </div>
            ))}
          </div>
          
          {/* Ruler - Left */}
          <div className="absolute left-0 top-6 bottom-0 w-8 bg-[#161B22]/90 flex flex-col items-end border-r border-border">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex-1 flex items-center justify-center w-full">
                <span className="text-[10px] font-mono text-muted-foreground -rotate-90">
                  {i * 50}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Cursor Position Indicator */}
      <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-[#161B22]/90 backdrop-blur-sm rounded-md border border-border">
        <span className="font-mono text-xs text-muted-foreground">
          X: <span className="text-foreground">{cursorPos.x}</span>
          <span className="mx-2">|</span>
          Y: <span className="text-foreground">{cursorPos.y}</span>
        </span>
      </div>
    </div>
  )
}
