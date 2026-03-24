"use client"

import { useState } from "react"
import { 
  Search, 
  Eye, 
  EyeOff, 
  Star, 
  ChevronDown,
  ChevronRight,
  X
} from "lucide-react"
import { cn } from "@/utils/utils"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

interface LabelCategory {
  id: string
  name: string
  color: string
  shortcut?: string
  count?: number
  visible?: boolean
  starred?: boolean
}

interface LabelPanelProps {
  onLabelSelect?: (label: LabelCategory) => void
}

const defaultCategories: LabelCategory[] = [
  { id: "1", name: "两厢轿车", color: "#F85149", shortcut: "1", count: 12, visible: true, starred: false },
  { id: "2", name: "三厢轿车", color: "#F0883E", shortcut: "2", count: 8, visible: true, starred: true },
  { id: "3", name: "SUV", color: "#F0883E", shortcut: "3", count: 5, visible: true, starred: true },
  { id: "4", name: "客车", color: "#3FB950", shortcut: "4", count: 2, visible: true, starred: false },
  { id: "5", name: "公交车", color: "#3FB950", shortcut: "5", count: 1, visible: true, starred: false },
  { id: "6", name: "出租车", color: "#39D0D8", shortcut: "6", count: 3, visible: true, starred: false },
  { id: "7", name: "白色车道线", color: "#58A6FF", shortcut: "7", count: 15, visible: true, starred: false },
  { id: "8", name: "黄色车道线", color: "#58A6FF", shortcut: "8", count: 8, visible: true, starred: false },
  { id: "9", name: "导流线", color: "#58A6FF", shortcut: "9", count: 4, visible: true, starred: true },
  { id: "10", name: "行人", color: "#A371F7", shortcut: "C+1", count: 23, visible: true, starred: false },
  { id: "11", name: "绿植", color: "#3FB950", shortcut: "C+2", count: 18, visible: true, starred: true },
  { id: "12", name: "石墩", color: "#58A6FF", shortcut: "C+3", count: 6, visible: true, starred: false },
  { id: "13", name: "石墩栅栏", color: "#39D0D8", shortcut: "C+4", count: 4, visible: true, starred: false },
  { id: "14", name: "隔离栏", color: "#A371F7", shortcut: "C+5", count: 7, visible: true, starred: false },
  { id: "15", name: "红绿灯", color: "#58A6FF", shortcut: "C+6", count: 9, visible: true, starred: false },
  { id: "16", name: "杆状物", color: "#8B949E", shortcut: "C+7", count: 11, visible: true, starred: false },
]

export function LabelPanel({ onLabelSelect }: LabelPanelProps) {
  const [categories, setCategories] = useState<LabelCategory[]>(defaultCategories)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isExpanded, setIsExpanded] = useState(true)

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const toggleVisibility = (id: string) => {
    setCategories(prev => prev.map(cat => 
      cat.id === id ? { ...cat, visible: !cat.visible } : cat
    ))
  }

  const toggleStar = (id: string) => {
    setCategories(prev => prev.map(cat => 
      cat.id === id ? { ...cat, starred: !cat.starred } : cat
    ))
  }

  const handleSelect = (category: LabelCategory) => {
    setSelectedId(category.id)
    onLabelSelect?.(category)
  }

  return (
    <div className="w-56 bg-secondary border-l border-border flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-muted-foreground hover:text-foreground"
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
            <span className="font-medium text-sm text-foreground">工具</span>
          </div>
          <button className="text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="搜索类别..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 h-8 bg-background border-border text-sm"
          />
        </div>
      </div>
      
      {/* Category Header */}
      <div className="px-3 py-2 border-b border-border flex items-center justify-between">
        <span className="text-xs text-muted-foreground">个体分类</span>
        <span className="text-xs font-mono text-muted-foreground">{categories.length}</span>
      </div>
      
      {/* Categories List */}
      <ScrollArea className="flex-1">
        <div className="p-1">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleSelect(category)}
              className={cn(
                "group flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors",
                selectedId === category.id 
                  ? "bg-[#1F6FEB]/10" 
                  : "hover:bg-accent"
              )}
            >
              {/* Visibility Toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  toggleVisibility(category.id)
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                {category.visible ? (
                  <Eye className="w-3.5 h-3.5" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" />
                )}
              </button>
              
              {/* Star Toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  toggleStar(category.id)
                }}
                className={cn(
                  "transition-colors",
                  category.starred ? "text-[#D29922]" : "text-muted-foreground hover:text-[#D29922]"
                )}
              >
                <Star className="w-3.5 h-3.5" fill={category.starred ? "currentColor" : "none"} />
              </button>
              
              {/* Color Indicator */}
              <div 
                className="w-3 h-3 rounded-sm flex-shrink-0"
                style={{ backgroundColor: category.color }}
              />
              
              {/* Label Name */}
              <span className={cn(
                "flex-1 text-sm truncate",
                !category.visible && "text-muted-foreground"
              )}>
                {searchQuery && category.name.toLowerCase().includes(searchQuery.toLowerCase()) ? (
                  <HighlightText text={category.name} query={searchQuery} />
                ) : (
                  category.name
                )}
              </span>
              
              {/* Shortcut */}
              {category.shortcut && (
                <kbd className="px-1 py-0.5 text-[10px] font-mono bg-muted rounded text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  {category.shortcut}
                </kbd>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      
      {/* Stats Footer */}
      <div className="p-3 border-t border-border">
        <div className="text-xs text-muted-foreground">
          共 <span className="text-foreground font-mono">{categories.reduce((acc, cat) => acc + (cat.count || 0), 0)}</span> 个标注对象
        </div>
      </div>
    </div>
  )
}

function HighlightText({ text, query }: { text: string; query: string }) {
  const parts = text.split(new RegExp(`(${query})`, 'gi'))
  return (
    <>
      {parts.map((part, i) => 
        part.toLowerCase() === query.toLowerCase() ? (
          <span key={i} className="bg-[#58A6FF]/30 text-foreground">{part}</span>
        ) : (
          part
        )
      )}
    </>
  )
}
