"use client"

import { useState } from "react"
import { 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight,
  Play,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Image as ImageIcon,
  FileText,
  Wrench,
  AlertCircle,
  CheckCircle2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/utils/utils"

interface BottomBarProps {
  currentImage?: number
  totalImages?: number
  zoom?: number
  onZoomChange?: (zoom: number) => void
  onNavigate?: (direction: "first" | "prev" | "next" | "last") => void
  imageInfo?: {
    name: string
    width: number
    height: number
  }
  annotationCount?: number
  status?: "pending" | "in_progress" | "submitted" | "approved" | "rejected"
}

export function BottomBar({
  currentImage = 1,
  totalImages = 120,
  zoom = 100,
  onZoomChange,
  onNavigate,
  imageInfo = { name: "123_street_view.jpg", width: 1920, height: 1080 },
  annotationCount = 286,
  status = "in_progress"
}: BottomBarProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  const statusConfig = {
    pending: { label: "待标注", color: "#8B949E", icon: AlertCircle },
    in_progress: { label: "标注中", color: "#58A6FF", icon: Play },
    submitted: { label: "已提交", color: "#D29922", icon: CheckCircle2 },
    approved: { label: "已通过", color: "#3FB950", icon: CheckCircle2 },
    rejected: { label: "已打回", color: "#F85149", icon: AlertCircle }
  }

  const currentStatus = statusConfig[status]
  const StatusIcon = currentStatus.icon

  const handleZoomChange = (value: number[]) => {
    onZoomChange?.(value[0])
  }

  return (
    <footer className="h-10 bg-secondary border-t border-border flex items-center justify-between px-4">
      {/* Left Section - Quick Actions */}
      <div className="flex items-center gap-2">
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 text-xs text-muted-foreground hover:text-foreground gap-1.5"
        >
          <FileText className="w-3.5 h-3.5" />
          需求
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 text-xs text-muted-foreground hover:text-foreground gap-1.5"
        >
          <Wrench className="w-3.5 h-3.5" />
          工具
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-7 text-xs text-muted-foreground hover:text-foreground gap-1.5"
        >
          <AlertCircle className="w-3.5 h-3.5" />
          错误
        </Button>
      </div>

      {/* Center Section - Navigation */}
      <div className="flex items-center gap-1">
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-7 w-7"
          onClick={() => onNavigate?.("first")}
        >
          <ChevronsLeft className="w-4 h-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-7 w-7"
          onClick={() => onNavigate?.("prev")}
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        
        <div className="flex items-center gap-2 mx-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-7 w-7"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            <Play className={cn("w-4 h-4", isPlaying && "text-[#58A6FF]")} />
          </Button>
          
          <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded">
            <ImageIcon className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="font-mono text-xs text-foreground">
              {imageInfo.name.length > 12 
                ? `${imageInfo.name.slice(0, 6)}...${imageInfo.name.slice(-6)}`
                : imageInfo.name
              }
            </span>
          </div>
        </div>
        
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-7 w-7"
          onClick={() => onNavigate?.("next")}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-7 w-7"
          onClick={() => onNavigate?.("last")}
        >
          <ChevronsRight className="w-4 h-4" />
        </Button>
        
        {/* Action Buttons */}
        <div className="flex items-center gap-1 ml-4">
          <Button 
            variant="outline" 
            size="sm" 
            className="h-7 text-xs"
          >
            无法标注
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="h-7 text-xs"
            disabled
          >
            跳过
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="h-7 text-xs"
          >
            释放
          </Button>
          <Button 
            size="sm" 
            className="h-7 text-xs bg-[#1F6FEB] hover:bg-[#1F6FEB]/90 text-white"
          >
            提交
          </Button>
          
          {/* Status Dropdown */}
          <Button 
            variant="outline" 
            size="sm" 
            className="h-7 text-xs gap-1.5 ml-2"
            style={{ borderColor: currentStatus.color, color: currentStatus.color }}
          >
            <StatusIcon className="w-3.5 h-3.5" />
            状态变更
          </Button>
        </div>
      </div>

      {/* Right Section - Zoom & Info */}
      <div className="flex items-center gap-4">
        {/* Image Info */}
        <div className="flex items-center gap-3 text-xs">
          <span className="text-muted-foreground">
            <span className="text-foreground font-mono">{imageInfo.width}</span>
            <span className="mx-1">×</span>
            <span className="text-foreground font-mono">{imageInfo.height}</span>
          </span>
          <span className="text-muted-foreground">
            标注: <span className="text-foreground font-mono">{annotationCount}</span>
          </span>
        </div>
        
        <div className="h-4 w-px bg-border" />
        
        {/* Zoom Controls */}
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-6 w-6"
            onClick={() => onZoomChange?.(Math.max(10, zoom - 10))}
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </Button>
          
          <div className="w-20">
            <Slider
              value={[zoom]}
              min={10}
              max={400}
              step={10}
              onValueChange={handleZoomChange}
              className="cursor-pointer"
            />
          </div>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-6 w-6"
            onClick={() => onZoomChange?.(Math.min(400, zoom + 10))}
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </Button>
          
          <span className="font-mono text-xs text-foreground w-10 text-right">
            {zoom}%
          </span>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-6 w-6"
            onClick={() => onZoomChange?.(100)}
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </footer>
  )
}
