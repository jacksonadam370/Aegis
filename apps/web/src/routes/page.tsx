"use client"

import { useState } from "react"
import { TopBar } from "@/components/annotation/top-bar"
import { ToolPanel } from "@/components/annotation/tool-panel"
import { AnnotationCanvas } from "@/components/annotation/annotation-canvas"
import { LabelPanel } from "@/components/annotation/label-panel"
import { AnnotationList } from "@/components/annotation/annotation-list"
import { BottomBar } from "@/components/annotation/bottom-bar"

export default function AnnotationPlatform() {
  const [selectedAnnotationId, setSelectedAnnotationId] = useState<string | null>(null)
  const [zoom, setZoom] = useState(100)
  const [currentImage, setCurrentImage] = useState(1)

  const handleNavigate = (direction: "first" | "prev" | "next" | "last") => {
    const totalImages = 120
    switch (direction) {
      case "first":
        setCurrentImage(1)
        break
      case "prev":
        setCurrentImage(prev => Math.max(1, prev - 1))
        break
      case "next":
        setCurrentImage(prev => Math.min(totalImages, prev + 1))
        break
      case "last":
        setCurrentImage(totalImages)
        break
    }
  }

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Top Bar */}
      <TopBar 
        taskName="全景语义分割"
        progress={{ current: 45, total: 120 }}
        autoSaveStatus="saved"
      />
      
      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Tool Panel */}
        <ToolPanel />
        
        {/* Left Label Panel */}
        <LabelPanel />
        
        {/* Center Canvas Area */}
        <AnnotationCanvas 
          selectedId={selectedAnnotationId}
          onSelect={setSelectedAnnotationId}
          zoom={zoom}
        />
        
        {/* Right Annotation List */}
        <AnnotationList 
          selectedId={selectedAnnotationId}
          onSelect={setSelectedAnnotationId}
        />
      </div>
      
      {/* Bottom Bar */}
      <BottomBar 
        currentImage={currentImage}
        totalImages={120}
        zoom={zoom}
        onZoomChange={setZoom}
        onNavigate={handleNavigate}
        annotationCount={286}
        status="in_progress"
      />
    </div>
  )
}
