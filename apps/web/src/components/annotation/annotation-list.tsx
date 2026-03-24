"use client"

import { useState } from "react"
import { 
  Search, 
  Eye, 
  EyeOff, 
  Star,
  Trash2,
  ChevronDown,
  Filter,
  SlidersHorizontal,
  X,
  Square,
  Pentagon,
  Circle
} from "lucide-react"
import { cn } from "@/utils/utils"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

interface AnnotationItem {
  id: string
  type: "bbox" | "polygon" | "keypoint" | "mask"
  label: string
  color: string
  visible?: boolean
  starred?: boolean
}

const mockAnnotations: AnnotationItem[] = [
  { id: "370", type: "polygon", label: "绿植", color: "#3FB950", visible: true, starred: false },
  { id: "365", type: "polygon", label: "绿植", color: "#3FB950", visible: true, starred: true },
  { id: "360", type: "bbox", label: "绿植", color: "#3FB950", visible: true, starred: true },
  { id: "357", type: "polygon", label: "绿植", color: "#3FB950", visible: true, starred: false },
  { id: "358", type: "polygon", label: "绿植", color: "#3FB950", visible: true, starred: false },
  { id: "352", type: "mask", label: "天空", color: "#87CEEB", visible: true, starred: false },
  { id: "351", type: "mask", label: "天空", color: "#87CEEB", visible: true, starred: false },
  { id: "350", type: "mask", label: "天空", color: "#87CEEB", visible: true, starred: false },
  { id: "349", type: "polygon", label: "道路可行驶区域", color: "#58A6FF", visible: true, starred: true },
  { id: "348", type: "polygon", label: "白色车道线", color: "#FFFFFF", visible: true, starred: false },
  { id: "347", type: "polygon", label: "白色车道线", color: "#FFFFFF", visible: true, starred: false },
  { id: "345", type: "mask", label: "天空", color: "#87CEEB", visible: true, starred: false },
  { id: "343", type: "bbox", label: "路灯", color: "#D29922", visible: true, starred: false },
  { id: "340", type: "mask", label: "天空", color: "#87CEEB", visible: true, starred: false },
  { id: "339", type: "mask", label: "天空", color: "#87CEEB", visible: true, starred: false },
  { id: "333", type: "polygon", label: "建筑", color: "#8B949E", visible: true, starred: false },
]

interface AnnotationListProps {
  selectedId?: string | null
  onSelect?: (id: string) => void
  viewMode?: "annotation" | "review"
}

export function AnnotationList({ 
  selectedId,
  onSelect,
  viewMode = "annotation" 
}: AnnotationListProps) {
  const [annotations, setAnnotations] = useState<AnnotationItem[]>(mockAnnotations)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [showAllLabels, setShowAllLabels] = useState(true)

  const filteredAnnotations = annotations.filter(ann => {
    const matchesSearch = ann.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ann.id.includes(searchQuery)
    const matchesType = filterType === "all" || ann.type === filterType
    return matchesSearch && matchesType
  })

  const toggleVisibility = (id: string) => {
    setAnnotations(prev => prev.map(ann => 
      ann.id === id ? { ...ann, visible: !ann.visible } : ann
    ))
  }

  const toggleStar = (id: string) => {
    setAnnotations(prev => prev.map(ann => 
      ann.id === id ? { ...ann, starred: !ann.starred } : ann
    ))
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "bbox":
        return <Square className="w-3 h-3" />
      case "polygon":
        return <Pentagon className="w-3 h-3" />
      case "keypoint":
        return <Circle className="w-3 h-3" />
      case "mask":
        return <div className="w-3 h-3 rounded-sm bg-current opacity-40" />
      default:
        return null
    }
  }

  return (
    <div className="w-64 bg-secondary border-l border-border flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="font-medium text-sm text-foreground">对象列表</span>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setShowAllLabels(!showAllLabels)}
              className={cn(
                "p-1 rounded transition-colors",
                showAllLabels ? "text-foreground bg-accent" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Eye className="w-4 h-4" />
            </button>
            <button className="p-1 text-muted-foreground hover:text-foreground rounded hover:bg-accent">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* View Mode Toggle */}
        <div className="flex gap-1 mb-3">
          <Button 
            variant={viewMode === "annotation" ? "secondary" : "ghost"} 
            size="sm"
            className="flex-1 h-7 text-xs"
          >
            标注模式
          </Button>
          <Button 
            variant={viewMode === "review" ? "secondary" : "ghost"} 
            size="sm"
            className="flex-1 h-7 text-xs"
          >
            检查模式
          </Button>
        </div>
        
        {/* Filter Controls */}
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                <Filter className="w-3 h-3" />
                所有分类目
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-popover border-border">
              <DropdownMenuItem onClick={() => setFilterType("all")}>所有类型</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setFilterType("bbox")}>矩形框</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("polygon")}>多边形</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("mask")}>蒙版</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("keypoint")}>关键点</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                所有标注结果
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-popover border-border">
              <DropdownMenuItem>所有结果</DropdownMenuItem>
              <DropdownMenuItem>已审核</DropdownMenuItem>
              <DropdownMenuItem>待审核</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      
      {/* Count Info */}
      <div className="px-3 py-2 border-b border-border bg-muted/30">
        <span className="text-xs text-muted-foreground">
          当前共有 <span className="text-foreground font-mono">{filteredAnnotations.length}</span> 个可导出标注对象
        </span>
      </div>
      
      {/* Annotations List */}
      <ScrollArea className="flex-1">
        <div className="p-1">
          {filteredAnnotations.map((annotation) => (
            <div
              key={annotation.id}
              onClick={() => onSelect?.(annotation.id)}
              className={cn(
                "group flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors",
                selectedId === annotation.id 
                  ? "bg-[#1F6FEB]/10" 
                  : "hover:bg-accent"
              )}
            >
              {/* Star */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  toggleStar(annotation.id)
                }}
                className={cn(
                  "transition-colors flex-shrink-0",
                  annotation.starred ? "text-[#D29922]" : "text-muted-foreground hover:text-[#D29922]"
                )}
              >
                <Star className="w-3.5 h-3.5" fill={annotation.starred ? "currentColor" : "none"} />
              </button>
              
              {/* Type Icon with Color */}
              <div 
                className="flex-shrink-0"
                style={{ color: annotation.color }}
              >
                {getTypeIcon(annotation.type)}
              </div>
              
              {/* Color Indicator */}
              <div 
                className="w-4 h-3 rounded-sm flex-shrink-0 border border-border/50"
                style={{ backgroundColor: annotation.color }}
              />
              
              {/* ID & Label */}
              <span className={cn(
                "flex-1 text-sm truncate",
                !annotation.visible && "text-muted-foreground"
              )}>
                #{annotation.id}-{annotation.label}
              </span>
              
              {/* Actions - visible on hover */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleVisibility(annotation.id)
                  }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {annotation.visible ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      
      {/* Footer Controls */}
      <div className="p-3 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
          <span className="text-xs text-muted-foreground">透明度</span>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs">
          <span className="text-foreground">100%</span>
        </div>
      </div>
    </div>
  )
}
