import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Sun, CloudRain, Snowflake, Wind, Thermometer, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Widget } from "@/entities/Widget";

const weatherIcons = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  snowy: Snowflake,
  windy: Wind
};

export default function WeatherWidget({ widget, onUpdate }) {
  const [weather, setWeather] = useState({
    temperature: 72,
    condition: "sunny",
    location: "Your City",
    humidity: 65,
    windSpeed: 8
  });

  const WeatherIcon = weatherIcons[weather.condition] || Sun;

  const removeWidget = async () => {
    await Widget.update(widget.id, { is_active: false });
    onUpdate();
  };

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-indigo-800 text-sm font-medium">Weather</CardTitle>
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
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <WeatherIcon className="w-8 h-8 text-indigo-600" />
              <div>
                <p className="text-2xl font-bold text-indigo-900">{weather.temperature}°</p>
                <p className="text-sm text-indigo-700 capitalize">{weather.condition}</p>
              </div>
            </div>
            <p className="text-xs text-indigo-600 mt-2">{weather.location}</p>
          </div>
          <div className="text-right text-xs text-indigo-600 space-y-1">
            <div className="flex items-center gap-1">
              <Thermometer className="w-3 h-3" />
              <span>{weather.humidity}% humidity</span>
            </div>
            <div className="flex items-center gap-1">
              <Wind className="w-3 h-3" />
              <span>{weather.windSpeed} mph</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}