"use client";

import { useState, useEffect } from "react";
import { MealItem, MealType } from "../lib/store";

interface MealEditorProps {
  type: MealType;
  editingMeal: MealItem | null;
  onSave: (name: string, items: string[]) => void;
  onCancel: () => void;
}

export default function MealEditor({ type, editingMeal, onSave, onCancel }: MealEditorProps) {
  const [name, setName] = useState("");
  const [items, setItems] = useState<string[]>([""]);

  useEffect(() => {
    if (editingMeal) {
      setName(editingMeal.name);
      setItems(editingMeal.items);
    } else {
      setName("");
      setItems([""]);
    }
  }, [editingMeal]);

  const handleAddItem = () => {
    setItems([...items, ""]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    setItems(newItems);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && items.filter(i => i.trim()).length > 0) {
      onSave(name, items.filter(i => i.trim()));
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel animate-fade-in">
        <h2>{editingMeal ? "Edit" : "Add"} {type}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Menu Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="e.g. Healthy Start"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Items</label>
            {items.map((item, index) => (
              <div key={index} className="item-input">
                <input 
                  type="text" 
                  value={item} 
                  onChange={(e) => updateItem(index, e.target.value)}
                  placeholder={`Item ${index + 1}`}
                />
                <button type="button" onClick={() => removeItem(index)} className="btn-remove">×</button>
              </div>
            ))}
            <button type="button" onClick={handleAddItem} className="btn-secondary">
              + Add Another Item
            </button>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onCancel} className="btn-ghost">Cancel</button>
            <button type="submit" className="btn-primary">Save Changes</button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }

        .modal-content {
          width: 100%;
          max-width: 500px;
          padding: 2rem;
          border-radius: 20px;
          background: var(--card-bg);
          box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1);
        }

        h2 {
          margin-bottom: 1.5rem;
          color: var(--foreground);
          text-transform: capitalize;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        input {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid var(--card-border);
          border-radius: 10px;
          background: var(--background);
          color: var(--foreground);
        }

        .item-input {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .btn-remove {
          background: var(--danger);
          color: white;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 4px;
        }

        .btn-secondary {
          width: 100%;
          padding: 0.5rem;
          border: 1px dashed var(--primary);
          color: var(--primary);
          border-radius: 10px;
          font-weight: 600;
          margin-top: 0.5rem;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn-ghost {
          color: var(--text-muted);
          font-weight: 600;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          box-shadow: var(--shadow);
        }
      `}</style>
    </div>
  );
}
