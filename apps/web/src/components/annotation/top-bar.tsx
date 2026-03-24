"use client"

import { useState } from "react"
import { 
  Save, 
  Undo2, 
  Redo2, 
  Settings, 
  HelpCircle, 
  History, 
  Layers,
  Grid3X3,
  Eye,
  ChevronDown
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface TopBarProps {
  taskName?: string
  progress?: { current: number; total: number }
  autoSaveStatus?: "saving" | "saved" | "error"
}

export function TopBar({ 
  taskName = "全景语义分割", 
  progress = { current: 45, total: 120 },
  autoSaveStatus = "saved"
}: TopBarProps) {
  const [canUndo] = useState(true)
  const [canRedo] = useState(false)

  const progressPercentage = (progress.current / progress.total) * 100

  return (
    <header className="h-12 bg-secondary border-b border-border flex items-center justify-between px-4">
      {/* Left Section - Logo & Task */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#A371F7] to-[#58A6FF] flex items-center justify-center">
            <span className="text-white font-bold text-sm">LS</span>
          </div>
          <span className="font-semibold text-foreground">LabelStudio</span>
        </div>
        
        <div className="h-6 w-px bg-border" />
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground gap-1">
              {taskName}
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="bg-popover border-border">
            <DropdownMenuItem>全景语义分割</DropdownMenuItem>
            <DropdownMenuItem>目标检测</DropdownMenuItem>
            <DropdownMenuItem>实例分割</DropdownMenuItem>
            <DropdownMenuItem>关键点标注</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Center Section - Actions */}
      <div className="flex items-center gap-1">
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-muted-foreground hover:text-foreground"
          disabled={!canUndo}
        >
          <Undo2 className="w-4 h-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-muted-foreground hover:text-foreground"
          disabled={!canRedo}
        >
          <Redo2 className="w-4 h-4" />
        </Button>
        
        <div className="h-6 w-px bg-border mx-2" />
        
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Settings className="w-4 h-4" />
        </Button>
        
        <div className="h-6 w-px bg-border mx-2" />
        
        {/* Progress */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-muted-foreground">任务进度</span>
              <span className="font-mono text-foreground">{progress.current}/{progress.total}</span>
            </div>
            <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-[#58A6FF] to-[#39D0D8] transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
        
        <div className="h-6 w-px bg-border mx-2" />
        
        {/* Auto-save status */}
        <div className="flex items-center gap-2 text-xs">
          <div className={`w-2 h-2 rounded-full ${
            autoSaveStatus === "saving" 
              ? "bg-[#3FB950] animate-pulse" 
              : autoSaveStatus === "saved" 
                ? "bg-[#3FB950]" 
                : "bg-[#F85149]"
          }`} />
          <span className="text-muted-foreground">
            {autoSaveStatus === "saving" ? "保存中..." : autoSaveStatus === "saved" ? "已保存" : "保存失败"}
          </span>
        </div>
      </div>

      {/* Right Section - View & Help */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Layers className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Grid3X3 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <History className="w-4 h-4" />
        </Button>
        
        <div className="h-6 w-px bg-border mx-2" />
        
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <HelpCircle className="w-4 h-4" />
        </Button>
        
        <Button className="ml-2 bg-[#1F6FEB] hover:bg-[#1F6FEB]/90 text-white">
          <Save className="w-4 h-4 mr-2" />
          提交
        </Button>
      </div>
    </header>
  )
}
