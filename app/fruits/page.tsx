"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

interface Fruit {
  id: number;
  name: string;
}

export default function FruitsPage() {
  const [fruits, setFruits] = useState<Fruit[]>([]);
  const [loading, setLoading] = useState(true);
  const [newFruit, setNewFruit] = useState("");

  // Fetch all fruits
  const fetchFruits = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("fruits").select("*");
    if (error) {
      console.error("Supabase error:", error.message, error.details);
      setFruits([]);
    } else if (Array.isArray(data)) {
      setFruits(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchFruits();
  }, []);

  // Add fruit
  const addFruit = async () => {
    if (!newFruit.trim()) return;
    const { data, error } = await supabase.from("fruits").insert({ name: newFruit }).select();
    if (error) console.error(error);
    else setFruits([...fruits, ...data]);
    setNewFruit("");
  };

  // Delete fruit
  const deleteFruit = async (id: number) => {
    const { error } = await supabase.from("fruits").delete().eq("id", id);
    if (error) console.error(error);
    else setFruits(fruits.filter((f) => f.id !== id));
  };

  // Update fruit
  const updateFruit = async (id: number) => {
    const newName = prompt("Enter new name:");
    if (!newName) return;
    const { data, error } = await supabase.from("fruits").update({ name: newName }).eq("id", id).select();
    if (error) console.error(error);
    else setFruits(fruits.map((f) => (f.id === id ? data[0] : f)));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🍓 Fruits CRUD</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          value={newFruit}
          onChange={(e) => setNewFruit(e.target.value)}
          placeholder="New fruit name"
        />
        <button onClick={addFruit}>Add Fruit</button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : fruits.length === 0 ? (
        <p>No fruits available.</p>
      ) : (
        <ul>
          {fruits.map((fruit) => (
            <li key={fruit.id} style={{ marginBottom: 8 }}>
              {fruit.name}{" "}
              <button onClick={() => updateFruit(fruit.id)}>Edit</button>{" "}
              <button onClick={() => deleteFruit(fruit.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}