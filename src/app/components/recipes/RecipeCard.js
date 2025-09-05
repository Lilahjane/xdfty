import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Edit, Trash2, Eye } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";

const categoryColors = {
  breakfast: "bg-yellow-100 text-yellow-800",
  lunch: "bg-green-100 text-green-800",
  dinner: "bg-blue-100 text-blue-800",
  snack: "bg-orange-100 text-orange-800",
  dessert: "bg-pink-100 text-pink-800",
  appetizer: "bg-purple-100 text-purple-800"
};

const difficultyColors = {
  easy: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  hard: "bg-red-100 text-red-800"
};

export default function RecipeCard({ recipe, onView, onEdit, onDelete }) {
  const totalTime = (recipe.prep_time || 0) + (recipe.cook_time || 0);

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm border-pink-100 hover:border-pink-200 cursor-pointer">
      <CardHeader className="p-0">
        <div className="relative">
          <div 
            className="h-48 bg-gradient-to-br from-pink-200 to-purple-200 rounded-t-lg flex items-center justify-center"
            onClick={onView}
          >
            {recipe.image_url ? (
              <img 
                src={recipe.image_url} 
                alt={recipe.title}
                className="w-full h-full object-cover rounded-t-lg"
              />
            ) : (
              <div className="text-pink-400 text-6xl font-bold">
                {recipe.title.charAt(0)}
              </div>
            )}
          </div>
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="bg-white/90 backdrop-blur-sm hover:bg-white">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={onView}>
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onEdit}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Recipe
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onDelete} className="text-red-600">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4" onClick={onView}>
        <div className="space-y-3">
          <div>
            <h3 className="font-bold text-lg text-gray-900 line-clamp-2 group-hover:text-pink-700 transition-colors">
              {recipe.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2 mt-1">
              {recipe.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge className={categoryColors[recipe.category] || categoryColors.dinner}>
              {recipe.category}
            </Badge>
            <Badge className={difficultyColors[recipe.difficulty] || difficultyColors.medium}>
              {recipe.difficulty}
            </Badge>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-4">
              {totalTime > 0 && (
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{totalTime} min</span>
                </div>
              )}
              {recipe.servings && (
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{recipe.servings} servings</span>
                </div>
              )}
            </div>
          </div>

          {recipe.tags && recipe.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {recipe.tags.slice(0, 3).map((tag, index) => (
                <span 
                  key={index}
                  className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
              {recipe.tags.length > 3 && (
                <span className="text-xs text-gray-400">
                  +{recipe.tags.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}