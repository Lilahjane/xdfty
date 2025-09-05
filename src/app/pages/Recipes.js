import React, { useState, useEffect, useCallback } from "react";
import { Recipe } from "@/entities/Recipe";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Search, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import RecipeCard from "../components/recipes/RecipeCard";
import RecipeForm from "../components/recipes/RecipeForm";
import RecipeDetailModal from "../components/recipes/RecipeDetailModal";
import RecipeFilters from "../components/recipes/RecipeFilters";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: "all",
    difficulty: "all",
    maxTime: "all"
  });
  const [isLoading, setIsLoading] = useState(true);

  const filterRecipes = useCallback(() => {
    let filtered = [...recipes];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Category filter
    if (filters.category !== "all") {
      filtered = filtered.filter(recipe => recipe.category === filters.category);
    }

    // Difficulty filter
    if (filters.difficulty !== "all") {
      filtered = filtered.filter(recipe => recipe.difficulty === filters.difficulty);
    }

    // Time filter
    if (filters.maxTime !== "all") {
      const maxTime = parseInt(filters.maxTime);
      filtered = filtered.filter(recipe => 
        (recipe.prep_time || 0) + (recipe.cook_time || 0) <= maxTime
      );
    }

    setFilteredRecipes(filtered);
  }, [recipes, searchTerm, filters]);

  useEffect(() => {
    loadRecipes();
  }, []);

  useEffect(() => {
    filterRecipes();
  }, [filterRecipes]);

  const loadRecipes = async () => {
    setIsLoading(true);
    try {
      const data = await Recipe.list('-created_date');
      setRecipes(data);
    } catch (error) {
      console.error("Error loading recipes:", error);
    }
    setIsLoading(false);
  };

  const handleSaveRecipe = async (recipeData) => {
    try {
      if (editingRecipe) {
        await Recipe.update(editingRecipe.id, recipeData);
      } else {
        await Recipe.create(recipeData);
      }
      setShowForm(false);
      setEditingRecipe(null);
      loadRecipes();
    } catch (error) {
      console.error("Error saving recipe:", error);
    }
  };

  const handleEditRecipe = (recipe) => {
    setEditingRecipe(recipe);
    setShowForm(true);
  };

  const handleDeleteRecipe = async (recipeId) => {
    try {
      await Recipe.delete(recipeId);
      loadRecipes();
      setSelectedRecipe(null);
    } catch (error) {
      console.error("Error deleting recipe:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <Card key={i} className="animate-pulse">
                <div className="h-48 bg-gray-200 rounded-t-lg" />
                <CardContent className="p-4">
                  <div className="h-4 bg-gray-200 rounded mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Recipe Collection
            </h1>
            <p className="text-gray-600 mt-2">Organize and discover your favorite recipes</p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Recipe
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search recipes, ingredients, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/80 backdrop-blur-sm border-pink-200 focus:border-pink-400"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="border-pink-200 hover:bg-pink-50"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <RecipeFilters
            filters={filters}
            onFiltersChange={setFilters}
            onClose={() => setShowFilters(false)}
          />
        )}

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Showing {filteredRecipes.length} of {recipes.length} recipes
          </p>
          {searchTerm && (
            <Badge variant="secondary" className="bg-pink-100 text-pink-700">
              Searching: "{searchTerm}"
            </Badge>
          )}
        </div>

        {/* Recipes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onView={() => setSelectedRecipe(recipe)}
              onEdit={() => handleEditRecipe(recipe)}
              onDelete={() => handleDeleteRecipe(recipe.id)}
            />
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-pink-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {searchTerm || Object.values(filters).some(f => f !== "all") 
                ? "No recipes found" 
                : "No recipes yet"
              }
            </h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || Object.values(filters).some(f => f !== "all")
                ? "Try adjusting your search or filters"
                : "Start building your recipe collection"
              }
            </p>
            {!searchTerm && !Object.values(filters).some(f => f !== "all") && (
              <Button
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Recipe
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Modals */}
      <RecipeForm
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingRecipe(null);
        }}
        onSave={handleSaveRecipe}
        recipe={editingRecipe}
      />

      <RecipeDetailModal
        isOpen={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        recipe={selectedRecipe}
        onEdit={handleEditRecipe}
        onDelete={handleDeleteRecipe}
      />
    </div>
  );
}