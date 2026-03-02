"use client";

import { MealItem, MealType } from "../lib/store";

interface MealItemProps {
  meal: MealItem;
  onEdit: (meal: MealItem) => void;
  onDelete: (id: string) => void;
}

export default function MealItemComponent({ meal, onEdit, onDelete }: MealItemProps) {
  return (
    <div className="meal-card glass-panel animate-fade-in">
      <div className="card-header">
        <h3>{meal.name}</h3>
        <div className="actions">
          <button onClick={() => onEdit(meal)} className="btn-icon">✏️</button>
          <button onClick={() => onDelete(meal.id)} className="btn-icon">🗑️</button>
        </div>
      </div>
      <ul className="item-list">
        {meal.items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
      <style jsx>{`
        .meal-card {
          padding: 1.5rem;
          margin-bottom: 1rem;
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          background: var(--card-bg);
          border: 1px solid var(--card-border);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        h3 {
          margin: 0;
          font-size: 1.25rem;
          color: var(--primary);
        }

        .btn-icon {
          font-size: 1.2rem;
          margin-left: 0.5rem;
          padding: 4px;
          border-radius: 8px;
        }

        .btn-icon:hover {
          background: var(--background);
        }

        .item-list {
          list-style: none;
          padding: 0;
        }

        .item-list li {
          padding: 0.5rem 0;
          border-bottom: 1px solid var(--card-border);
          color: var(--foreground);
        }

        .item-list li:last-child {
          border-bottom: none;
        }
      `}</style>
    </div>
  );
}
