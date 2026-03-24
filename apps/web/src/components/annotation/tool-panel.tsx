"use client"

import { useState } from "react"
import { 
  MousePointer2, 
  Square, 
  Pentagon, 
  Circle, 
  Hand, 
  ZoomIn,
  Eraser,
  Wand2,
  Sparkles,
  Move,
  Eye,
  EyeOff,
  Settings2
} from "lucide-react"
import { cn } from "@/utils/utils"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

type Tool = "select" | "bbox" | "polygon" | "keypoint" | "pan" | "zoom" | "eraser" | "sam" | "yolo"

interface ToolButtonProps {
  icon: React.ReactNode
  label: string
  shortcut?: string
  isActive?: boolean
  isAI?: boolean
  onClick?: () => void
}

function ToolButton({ icon, label, shortcut, isActive, isAI, onClick }: ToolButtonProps) {
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={onClick}
            className={cn(
              "relative w-10 h-10 flex items-center justify-center rounded-md transition-all duration-150",
              isAI 
                ? "bg-gradient-to-br from-[#A371F7] to-[#58A6FF] text-white hover:opacity-90"
                : isActive 
                  ? "text-[#58A6FF] bg-[#58A6FF]/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
            )}
          >
            {isActive && !isAI && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#58A6FF] rounded-r" />
            )}
            {icon}
          </button>
        </TooltipTrigger>
        <TooltipContent 
          side="right" 
          className="bg-popover/95 backdrop-blur-md border-border px-3 py-2"
        >
          <div className="flex items-center gap-2">
            <span className="text-foreground">{label}</span>
            {shortcut && (
              <kbd className="px-1.5 py-0.5 text-xs font-mono bg-muted rounded text-muted-foreground">
                {shortcut}
              </kbd>
            )}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

interface ToolPanelProps {
  onToolChange?: (tool: Tool) => void
}

export function ToolPanel({ onToolChange }: ToolPanelProps) {
  const [activeTool, setActiveTool] = useState<Tool>("select")
  const [showLabels, setShowLabels] = useState(true)

  const handleToolChange = (tool: Tool) => {
    setActiveTool(tool)
    onToolChange?.(tool)
  }

  return (
    <div className="w-14 bg-secondary border-r border-border flex flex-col items-center py-3 gap-1">
      {/* Navigation Tools */}
      <ToolButton
        icon={<MousePointer2 className="w-5 h-5" />}
        label="选择工具"
        shortcut="V"
        isActive={activeTool === "select"}
        onClick={() => handleToolChange("select")}
      />
      <ToolButton
        icon={<Hand className="w-5 h-5" />}
        label="平移画布"
        shortcut="H"
        isActive={activeTool === "pan"}
        onClick={() => handleToolChange("pan")}
      />
      <ToolButton
        icon={<ZoomIn className="w-5 h-5" />}
        label="缩放工具"
        shortcut="Z"
        isActive={activeTool === "zoom"}
        onClick={() => handleToolChange("zoom")}
      />
      
      <div className="w-8 h-px bg-border my-2" />
      
      {/* Annotation Tools */}
      <ToolButton
        icon={<Square className="w-5 h-5" />}
        label="矩形框"
        shortcut="B"
        isActive={activeTool === "bbox"}
        onClick={() => handleToolChange("bbox")}
      />
      <ToolButton
        icon={<Pentagon className="w-5 h-5" />}
        label="多边形"
        shortcut="P"
        isActive={activeTool === "polygon"}
        onClick={() => handleToolChange("polygon")}
      />
      <ToolButton
        icon={<Circle className="w-5 h-5" />}
        label="关键点"
        shortcut="K"
        isActive={activeTool === "keypoint"}
        onClick={() => handleToolChange("keypoint")}
      />
      <ToolButton
        icon={<Eraser className="w-5 h-5" />}
        label="橡皮擦"
        shortcut="E"
        isActive={activeTool === "eraser"}
        onClick={() => handleToolChange("eraser")}
      />
      
      <div className="w-8 h-px bg-border my-2" />
      
      {/* AI Tools */}
      <ToolButton
        icon={<Wand2 className="w-5 h-5" />}
        label="SAM 智能分割"
        shortcut="S"
        isActive={activeTool === "sam"}
        isAI={true}
        onClick={() => handleToolChange("sam")}
      />
      <ToolButton
        icon={<Sparkles className="w-5 h-5" />}
        label="YOLO 自动检测"
        shortcut="Y"
        isActive={activeTool === "yolo"}
        isAI={true}
        onClick={() => handleToolChange("yolo")}
      />
      
      {/* Spacer */}
      <div className="flex-1" />
      
      {/* Bottom Actions */}
      <div className="w-8 h-px bg-border mb-2" />
      
      <ToolButton
        icon={showLabels ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
        label={showLabels ? "隐藏标签" : "显示标签"}
        onClick={() => setShowLabels(!showLabels)}
      />
      <ToolButton
        icon={<Settings2 className="w-5 h-5" />}
        label="工具设置"
      />
    </div>
  )
}
