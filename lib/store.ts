"use client";

import { useState, useEffect } from "react";

export type MealType = "breakfast" | "lunch" | "dinner";

export interface MealItem {
  id: string;
  name: string;
  type: MealType;
  items: string[];
  updatedAt: string;
}

const STORAGE_KEY = "meal_table_data";

export function useMealStore() {
  const [meals, setMeals] = useState<MealItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState<"idle" | "syncing" | "success" | "error">("idle");

  useEffect(() => {
    // Load from localStorage for immediate view
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setMeals(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse meals", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const saveMealsLocally = (newMeals: MealItem[]) => {
    setMeals(newMeals);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newMeals));
  };

  const syncToCloud = async () => {
    setSyncStatus("syncing");
    try {
      const response = await fetch("/api/meals", {
        method: "POST",
        body: JSON.stringify(meals),
      });
      if (response.ok) {
        setSyncStatus("success");
        setTimeout(() => setSyncStatus("idle"), 3000);
      } else {
        setSyncStatus("error");
      }
    } catch (e) {
      console.error("Failed to sync to cloud", e);
      setSyncStatus("error");
    }
  };

  const syncFromCloud = async () => {
    setSyncStatus("syncing");
    try {
      const response = await fetch("/api/meals");
      if (response.ok) {
        const cloudMeals = await response.json();
        if (cloudMeals && Array.isArray(cloudMeals)) {
          saveMealsLocally(cloudMeals);
          setSyncStatus("success");
          setTimeout(() => setSyncStatus("idle"), 3000);
        }
      } else {
        setSyncStatus("error");
      }
    } catch (e) {
      console.error("Failed to sync from cloud", e);
      setSyncStatus("error");
    }
  };

  const addMeal = (type: MealType, name: string, items: string[]) => {
    const newMeal: MealItem = {
      id: crypto.randomUUID(),
      name,
      type,
      items,
      updatedAt: new Date().toISOString(),
    };
    saveMealsLocally([...meals, newMeal]);
  };

  const updateMeal = (id: string, updates: Partial<MealItem>) => {
    const newMeals = meals.map((m) =>
      m.id === id ? { ...m, ...updates, updatedAt: new Date().toISOString() } : m
    );
    saveMealsLocally(newMeals);
  };

  const deleteMeal = (id: string) => {
    const newMeals = meals.filter((m) => m.id !== id);
    saveMealsLocally(newMeals);
  };

  return {
    meals,
    isLoaded,
    syncStatus,
    addMeal,
    updateMeal,
    deleteMeal,
    syncToCloud,
    syncFromCloud,
    getMealsByType: (type: MealType) => meals.filter((m) => m.type === type),
  };
}
