"use client";

import { useState } from "react";
import { useMealStore, MealType, MealItem } from "../lib/store";
import MealItemComponent from "../components/MealItem";
import MealEditor from "../components/MealEditor";

export default function Home() {
  const [activeTab, setActiveTab] = useState<MealType>("breakfast");
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingMeal, setEditingMeal] = useState<MealItem | null>(null);
  
  const { isLoaded, meals, syncStatus, getMealsByType, addMeal, updateMeal, deleteMeal, syncToCloud, syncFromCloud } = useMealStore();

  const handleAddClick = () => {
    setEditingMeal(null);
    setIsEditorOpen(true);
  };

  const handleEditClick = (meal: MealItem) => {
    setEditingMeal(meal);
    setIsEditorOpen(true);
  };

  const handleSave = (name: string, items: string[]) => {
    if (editingMeal) {
      updateMeal(editingMeal.id, { name, items });
    } else {
      addMeal(activeTab, name, items);
    }
    setIsEditorOpen(false);
  };

  const currentMeals = getMealsByType(activeTab);

  if (!isLoaded) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="animate-fade-in">
      <header className="header glass-panel">
        <h1>All Meals</h1>
        <p className="subtitle">Health First</p>
        
        <div className="sync-controls">
          <button 
            onClick={syncToCloud} 
            className={`btn-sync ${syncStatus === "syncing" ? "loading" : ""}`}
            disabled={syncStatus === "syncing"}
          >
            {syncStatus === "syncing" ? "☁️ Syncing..." : "☁️ Backup to Cloud"}
          </button>
          <button 
            onClick={syncFromCloud} 
            className="btn-sync-secondary"
            disabled={syncStatus === "syncing"}
          >
            📥 Restore
          </button>
        </div>
        {syncStatus === "success" && <p className="sync-msg success">Sync Successful!</p>}
        {syncStatus === "error" && <p className="sync-msg error">Sync Failed. Check Configuration.</p>}
      </header>

      <nav className="tabs-nav glass-panel">
        <button 
          className={`tab-item ${activeTab === "breakfast" ? "active" : ""}`}
          onClick={() => setActiveTab("breakfast")}
        >
          Breakfast
        </button>
        <button 
          className={`tab-item ${activeTab === "lunch" ? "active" : ""}`}
          onClick={() => setActiveTab("lunch")}
        >
          Lunch
        </button>
        <button 
          className={`tab-item ${activeTab === "dinner" ? "active" : ""}`}
          onClick={() => setActiveTab("dinner")}
        >
          Dinner
        </button>
      </nav>

      <div className="content-area">
        <div className="meal-section">
          <div className="section-header">
            <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Menu</h2>
            <button onClick={handleAddClick} className="btn-add-inline">+ Add</button>
          </div>
          
          {currentMeals.length > 0 ? (
            <div className="meal-list">
              {currentMeals.map((meal) => (
                <MealItemComponent 
                  key={meal.id} 
                  meal={meal} 
                  onEdit={handleEditClick}
                  onDelete={deleteMeal}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No items added yet.</p>
              <button onClick={handleAddClick} className="btn-primary">Add Menu Item</button>
            </div>
          )}
        </div>
      </div>

      {isEditorOpen && (
        <MealEditor 
          type={activeTab}
          editingMeal={editingMeal}
          onSave={handleSave}
          onCancel={() => setIsEditorOpen(false)}
        />
      )}

      <style jsx>{`
        .loading {
          display: flex;
          height: 100vh;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: var(--primary);
        }

        .header {
          padding: 2rem 1.5rem 1.5rem;
          text-align: center;
          margin-bottom: 2rem;
          border-radius: 0 0 24px 24px;
        }

        h1 {
          font-size: 2.5rem;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.25rem;
        }

        .subtitle {
          color: var(--text-muted);
          font-weight: 500;
          margin-bottom: 1.5rem;
        }

        .sync-controls {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .btn-sync {
          background: var(--primary);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          box-shadow: var(--shadow);
        }

        .btn-sync-secondary {
          background: var(--background);
          color: var(--primary);
          border: 1px solid var(--primary);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .sync-msg {
          font-size: 0.8rem;
          margin-top: 0.5rem;
          font-weight: 500;
        }

        .sync-msg.success { color: var(--success); }
        .sync-msg.error { color: var(--danger); }

        .tabs-nav {
          display: flex;
          justify-content: space-around;
          margin: 0 1rem 2rem;
          padding: 0.5rem;
          border-radius: 16px;
          gap: 0.5rem;
        }

        .tab-item {
          flex: 1;
          padding: 0.75rem;
          border-radius: 12px;
          font-weight: 600;
          color: var(--text-muted);
        }

        .tab-item.active {
          background: var(--primary);
          color: white;
          box-shadow: var(--shadow);
        }

        .content-area {
          padding: 0 1.5rem 4rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        h2 {
          font-size: 1.5rem;
          margin: 0;
        }

        .btn-add-inline {
          background: var(--primary);
          color: white;
          padding: 0.4rem 1rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .empty-state {
          text-align: center;
          padding: 3rem 1.5rem;
          background: var(--card-bg);
          border: 2px dashed var(--card-border);
          border-radius: var(--radius);
          color: var(--text-muted);
        }

        .btn-primary {
          margin-top: 1.5rem;
          background: var(--primary);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius);
          font-weight: 600;
          box-shadow: var(--shadow);
        }

        .btn-primary:hover {
          background: var(--primary-hover);
          transform: translateY(-2px);
        }

        .meal-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
      `}</style>
    </div>
  );
}
