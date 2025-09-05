import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scissors, Target, Clock, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Widget } from "@/entities/Widget";
import { CrochetProject } from "@/entities/CrochetProject";

export default function CrochetProgressWidget({ widget, onUpdate }) {
  const [projectData, setProjectData] = useState({
    activeProjects: 0,
    completedProjects: 0,
    currentProject: null
  });

  useEffect(() => {
    loadProjectData();
  }, []);

  const loadProjectData = async () => {
    try {
      const projects = await CrochetProject.list('-created_date');
      const active = projects.filter(p => p.status === 'in_progress');
      const completed = projects.filter(p => p.status === 'completed');
      const current = active[0] || null;

      setProjectData({
        activeProjects: active.length,
        completedProjects: completed.length,
        currentProject: current
      });
    } catch (error) {
      console.error("Error loading crochet data:", error);
    }
  };

  const removeWidget = async () => {
    await Widget.update(widget.id, { is_active: false });
    onUpdate();
  };

  return (
    <Card className="bg-gradient-to-br from-rose-50 to-pink-100 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-rose-800 text-sm font-medium flex items-center gap-2">
          <Scissors className="w-4 h-4" />
          Crochet Progress
        </CardTitle>
        <Button
          variant="ghost"
          size="icon"
          className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6"
          onClick={removeWidget}
        >
          <X className="h-4 w-4 text-gray-500" />
        </Button>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-rose-600" />
              <span className="text-sm text-rose-700">Active Projects</span>
            </div>
            <span className="font-bold text-rose-900">{projectData.activeProjects}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-rose-600" />
              <span className="text-sm text-rose-700">Completed</span>
            </div>
            <span className="font-bold text-rose-900">{projectData.completedProjects}</span>
          </div>
          
          {projectData.currentProject && (
            <div className="pt-2 border-t border-rose-200">
              <p className="text-xs text-rose-600 mb-1">Current Project:</p>
              <p className="text-sm font-medium text-rose-900 truncate">
                {projectData.currentProject.name}
              </p>
              <div className="mt-2 bg-rose-200 rounded-full h-2">
                <div 
                  className="bg-rose-500 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${projectData.currentProject.progress_percentage || 0}%` 
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}