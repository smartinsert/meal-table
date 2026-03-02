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

  useEffect(() => {
    const initStore = async () => {
      // 1. Load from localStorage for immediate view
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setMeals(JSON.parse(saved));
      }

      // 2. Fetch from Vercel KV
      try {
        const response = await fetch("/api/meals");
        if (response.ok) {
          const cloudMeals = await response.json();
          if (cloudMeals && Array.isArray(cloudMeals)) {
            setMeals(cloudMeals);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudMeals));
          }
        }
      } catch (e) {
        console.error("Failed to sync with cloud", e);
      }
      setIsLoaded(true);
    };

    initStore();
  }, []);

  const saveMeals = async (newMeals: MealItem[]) => {
    // Optimistic UI update
    setMeals(newMeals);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newMeals));

    // Sync to KV
    try {
      await fetch("/api/meals", {
        method: "POST",
        body: JSON.stringify(newMeals),
      });
    } catch (e) {
      console.error("Failed to sync with KV", e);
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
    saveMeals([...meals, newMeal]);
  };

  const updateMeal = (id: string, updates: Partial<MealItem>) => {
    const newMeals = meals.map((m) =>
      m.id === id ? { ...m, ...updates, updatedAt: new Date().toISOString() } : m
    );
    saveMeals(newMeals);
  };

  const deleteMeal = (id: string) => {
    const newMeals = meals.filter((m) => m.id !== id);
    saveMeals(newMeals);
  };

  return {
    meals,
    isLoaded,
    addMeal,
    updateMeal,
    deleteMeal,
    getMealsByType: (type: MealType) => meals.filter((m) => m.type === type),
  };
}
