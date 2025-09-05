import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Widget } from "@/entities/Widget";
import {
  Cloud,
  DollarSign,
  ChefHat,
  Bell,
  Camera,
  Heart,
  Scissors
} from "lucide-react";

const WIDGET_TYPES = [
  {
    type: "weather",
    title: "Weather",
    description: "Current weather and forecast",
    icon: Cloud,
    color: "from-blue-500 to-indigo-500"
  },
  {
    type: "finance_summary",
    title: "Finance Overview",
    description: "Savings and financial goals summary",
    icon: DollarSign,
    color: "from-green-500 to-emerald-500"
  },
  {
    type: "meal_today",
    title: "Today's Meals",
    description: "Your planned meals for today",
    icon: ChefHat,
    color: "from-orange-500 to-amber-500"
  },
  {
    type: "reminders",
    title: "Reminders",
    description: "Important tasks and appointments",
    icon: Bell,
    color: "from-yellow-500 to-amber-500"
  },
  {
    type: "photos",
    title: "Memory Photos",
    description: "Your favorite photo memories",
    icon: Camera,
    color: "from-cyan-500 to-blue-500"
  },
  {
    type: "wellness_quote",
    title: "Wellness Moment",
    description: "Daily inspiration and motivation",
    icon: Heart,
    color: "from-purple-500 to-pink-500"
  },
  {
    type: "crochet_progress",
    title: "Crochet Progress",
    description: "Track your current crochet projects",
    icon: Scissors,
    color: "from-rose-500 to-pink-500"
  }
];

export default function AddWidgetModal({ isOpen, onClose, onWidgetAdded, existingWidgets }) {
  const [isAdding, setIsAdding] = useState(false);

  const addWidget = async (widgetType) => {
    setIsAdding(true);
    try {
      const maxPosition = existingWidgets.length > 0 
        ? Math.max(...existingWidgets.map(w => w.position))
        : -1;
      
      await Widget.create({
        type: widgetType,
        position: maxPosition + 1,
        is_active: true
      });
      
      onWidgetAdded();
      onClose();
    } catch (error) {
      console.error("Error adding widget:", error);
    }
    setIsAdding(false);
  };

  const existingTypes = existingWidgets.map(w => w.type);
  const availableWidgets = WIDGET_TYPES.filter(w => !existingTypes.includes(w.type));

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Add New Widget
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {availableWidgets.map((widget) => {
            const IconComponent = widget.icon;
            return (
              <Card 
                key={widget.type} 
                className="cursor-pointer hover:shadow-lg transition-all duration-300 group border-0 bg-gradient-to-br from-white to-gray-50"
                onClick={() => addWidget(widget.type)}
              >
                <CardHeader className="text-center pb-2">
                  <div className={`w-16 h-16 mx-auto mb-3 bg-gradient-to-r ${widget.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-lg">{widget.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-center text-sm">
                    {widget.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {availableWidgets.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">All available widgets are already added to your dashboard!</p>
          </div>
        )}

        <div className="flex justify-end mt-6 pt-4 border-t">
          <Button variant="outline" onClick={onClose} disabled={isAdding}>
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}