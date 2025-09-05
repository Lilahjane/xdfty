import React, { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { Widget } from "@/entities/Widget";
import { Plus, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

import WeatherWidget from "../components/dashboard/WeatherWidget";
import FinanceWidget from "../components/dashboard/FinanceWidget";
import MealTodayWidget from "../components/dashboard/MealTodayWidget";
import RemindersWidget from "../components/dashboard/RemindersWidget";
import PhotosWidget from "../components/dashboard/PhotosWidget";
import WellnessWidget from "../components/dashboard/WellnessWidget";
import CrochetProgressWidget from "../components/dashboard/CrochetProgressWidget";
import AddWidgetModal from "../components/dashboard/AddWidgetModal";

const DEFAULT_WIDGETS = [
  { type: "weather", position: 0, is_active: true },
  { type: "finance_summary", position: 1, is_active: true },
  { type: "meal_today", position: 2, is_active: true },
  { type: "wellness_quote", position: 3, is_active: true },
];

const widgetComponents = {
  weather: WeatherWidget,
  finance_summary: FinanceWidget,
  meal_today: MealTodayWidget,
  reminders: RemindersWidget,
  photos: PhotosWidget,
  wellness_quote: WellnessWidget,
  crochet_progress: CrochetProgressWidget,
};

export default function Dashboard() {
  const [widgets, setWidgets] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadWidgets();
  }, []);

  const loadWidgets = async () => {
    setIsLoading(true);
    try {
      const userWidgets = await Widget.list('position');
      if (userWidgets.length === 0) {
        for (const defaultWidget of DEFAULT_WIDGETS) {
          await Widget.create(defaultWidget);
        }
        const newWidgets = await Widget.list('position');
        setWidgets(newWidgets);
      } else {
        setWidgets(userWidgets.filter(w => w.is_active));
      }
    } catch (error) {
      console.error("Error loading widgets:", error);
    }
    setIsLoading(false);
  };

  const handleDragEnd = async (result) => {
    if (!result.destination) return;

    const items = Array.from(widgets);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const updatedItems = items.map((item, index) => ({
      ...item,
      position: index
    }));

    setWidgets(updatedItems);

    for (const item of updatedItems) {
      await Widget.update(item.id, { position: item.position });
    }
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <Card key={i} className="animate-pulse">
                <CardHeader className="h-16 bg-gray-200 rounded-t-lg" />
                <CardContent className="h-32 bg-gray-100" />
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
              Welcome Home
            </h1>
            <p className="text-gray-600 mt-2">Your personal dashboard - drag and drop to customize</p>
          </div>
          <Button
            onClick={() => setShowAddModal(true)}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Widget
          </Button>
        </div>

        {/* Widgets Grid */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="dashboard">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {widgets.map((widget, index) => {
                  const WidgetComponent = widgetComponents[widget.type];
                  // This check is crucial. Do not render a Draggable if the component doesn't exist.
                  if (!WidgetComponent) {
                    return null;
                  }
                  return (
                    <Draggable key={widget.id} draggableId={String(widget.id)} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`transform transition-all duration-300 ${
                            snapshot.isDragging 
                              ? 'rotate-3 scale-105 shadow-2xl z-50' 
                              : 'hover:scale-105 hover:shadow-lg'
                          }`}
                          style={{
                            ...provided.draggableProps.style,
                          }}
                        >
                          <WidgetComponent widget={widget} onUpdate={loadWidgets} />
                        </div>
                      )}
                    </Draggable>
                  );
                })}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        {widgets.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Settings className="w-12 h-12 text-pink-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No widgets yet</h3>
            <p className="text-gray-500 mb-6">Add your first widget to get started</p>
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Widget
            </Button>
          </div>
        )}
      </div>

      <AddWidgetModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onWidgetAdded={loadWidgets}
        existingWidgets={widgets}
      />
    </div>
  );
}