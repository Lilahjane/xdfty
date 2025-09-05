import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChefHat, Clock, Utensils, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Widget } from "@/entities/Widget";
import { MealPlan } from "@/entities/MealPlan";
import { format } from "date-fns";

export default function MealTodayWidget({ widget, onUpdate }) {
  const [todaysMeals, setTodaysMeals] = useState([]);

  useEffect(() => {
    loadTodaysMeals();
  }, []);

  const loadTodaysMeals = async () => {
    try {
      const today = format(new Date(), 'yyyy-MM-dd');
      const meals = await MealPlan.filter({ date: today });
      setTodaysMeals(meals);
    } catch (error) {
      console.error("Error loading meals:", error);
    }
  };

  const removeWidget = async () => {
    await Widget.update(widget.id, { is_active: false });
    onUpdate();
  };

  const mealIcons = {
    breakfast: Utensils,
    lunch: ChefHat,
    dinner: Utensils,
    snack: Clock
  };

  return (
    <Card className="bg-gradient-to-br from-orange-50 to-amber-100 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-amber-800 text-sm font-medium">Today's Meals</CardTitle>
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
          {todaysMeals.length > 0 ? (
            todaysMeals.map((meal, index) => {
              const MealIcon = mealIcons[meal.meal_type] || Utensils;
              return (
                <div key={index} className="flex items-center gap-2">
                  <MealIcon className="w-4 h-4 text-amber-600" />
                  <div className="flex-1">
                    <span className="text-xs text-amber-700 capitalize font-medium">
                      {meal.meal_type}
                    </span>
                    <p className="text-sm text-amber-900 truncate">
                      {meal.recipe_title || "Planned meal"}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-4">
              <ChefHat className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-sm text-amber-600">No meals planned for today</p>
              <p className="text-xs text-amber-500">Add some meals to your planner!</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}