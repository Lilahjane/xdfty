import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Widget } from "@/entities/Widget";

export default function PhotosWidget({ widget, onUpdate }) {
  const removeWidget = async () => {
    await Widget.update(widget.id, { is_active: false });
    onUpdate();
  };

  return (
    <Card className="bg-gradient-to-br from-cyan-50 to-blue-100 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-cyan-800 text-sm font-medium flex items-center gap-2">
          <Camera className="w-4 h-4" />
          Memory Photos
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
        <div className="grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="aspect-square bg-gradient-to-br from-cyan-100 to-blue-200 rounded-lg flex items-center justify-center"
            >
              <Camera className="w-6 h-6 text-cyan-400" />
            </div>
          ))}
        </div>
        <p className="text-xs text-cyan-600 text-center mt-3">Add your favorite memories</p>
      </CardContent>
    </Card>
  );
}