import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Widget } from "@/entities/Widget";

const wellnessQuotes = [
  "Every small step counts on your wellness journey.",
  "Take time to nurture your mind, body, and soul.",
  "You are stronger than you think.",
  "Progress, not perfection.",
  "Self-care isn't selfish—it's essential.",
  "Today is a fresh start.",
  "Breathe deeply and trust the process.",
  "Your mental health matters.",
  "Celebrate every victory, no matter how small.",
  "You deserve love, especially from yourself."
];

export default function WellnessWidget({ widget, onUpdate }) {
  const [currentQuote, setCurrentQuote] = useState("");

  useEffect(() => {
    const randomQuote = wellnessQuotes[Math.floor(Math.random() * wellnessQuotes.length)];
    setCurrentQuote(randomQuote);
  }, []);

  const removeWidget = async () => {
    await Widget.update(widget.id, { is_active: false });
    onUpdate();
  };

  return (
    <Card className="bg-gradient-to-br from-purple-50 to-pink-100 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-purple-800 text-sm font-medium flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Wellness Moment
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
        <div className="text-center">
          <Heart className="w-8 h-8 text-pink-500 mx-auto mb-3" />
          <p className="text-sm text-purple-800 italic leading-relaxed">
            "{currentQuote}"
          </p>
        </div>
      </CardContent>
    </Card>
  );
}