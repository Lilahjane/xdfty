import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, Clock, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Widget } from "@/entities/Widget";

export default function RemindersWidget({ widget, onUpdate }) {
  const [reminders] = useState([
    { id: 1, text: "Doctor appointment tomorrow", time: "2:00 PM" },
    { id: 2, text: "Call mom", time: "Evening" },
    { id: 3, text: "Grocery shopping", time: "This weekend" }
  ]);

  const removeWidget = async () => {
    await Widget.update(widget.id, { is_active: false });
    onUpdate();
  };

  return (
    <Card className="bg-gradient-to-br from-yellow-50 to-amber-100 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-amber-800 text-sm font-medium flex items-center gap-2">
          <Bell className="w-4 h-4" />
          Reminders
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
        <div className="space-y-2">
          {reminders.map((reminder) => (
            <div key={reminder.id} className="flex items-start gap-2">
              <Clock className="w-3 h-3 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-amber-900 truncate">{reminder.text}</p>
                <p className="text-xs text-amber-600">{reminder.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}