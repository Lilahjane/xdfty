import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, Target, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Widget } from "@/entities/Widget";
import { FinanceGoal } from "@/entities/FinanceGoal";

export default function FinanceWidget({ widget, onUpdate }) {
  const [financeData, setFinanceData] = useState({
    totalSavings: 0,
    monthlyGoal: 0,
    goalsCount: 0
  });

  useEffect(() => {
    loadFinanceData();
  }, []);

  const loadFinanceData = async () => {
    try {
      const goals = await FinanceGoal.list();
      const totalSavings = goals.reduce((sum, goal) => sum + (goal.current_amount || 0), 0);
      const activeGoals = goals.filter(g => !g.is_completed);
      
      setFinanceData({
        totalSavings,
        monthlyGoal: 2500, // This could be user-configurable
        goalsCount: activeGoals.length
      });
    } catch (error) {
      console.error("Error loading finance data:", error);
    }
  };

  const removeWidget = async () => {
    await Widget.update(widget.id, { is_active: false });
    onUpdate();
  };

  return (
    <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-emerald-800 text-sm font-medium">Finance Overview</CardTitle>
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
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <span className="text-sm text-emerald-700">Total Savings</span>
            </div>
            <span className="font-bold text-emerald-900">${financeData.totalSavings.toFixed(2)}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-600" />
              <span className="text-sm text-emerald-700">Active Goals</span>
            </div>
            <span className="font-bold text-emerald-900">{financeData.goalsCount}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <span className="text-sm text-emerald-700">Monthly Target</span>
            </div>
            <span className="font-bold text-emerald-900">${financeData.monthlyGoal}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}