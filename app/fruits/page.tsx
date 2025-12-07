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
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");

  const fetchFruits = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("fruits").select("*");
    if (error) console.error("Supabase error:", error.message);
    else if (Array.isArray(data)) setFruits(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchFruits();
  }, []);

  const addFruit = async () => {
    if (!newFruit.trim()) return;
    const { data, error } = await supabase.from("fruits").insert({ name: newFruit }).select();
    if (error) console.error(error);
    else setFruits([...fruits, ...data]);
    setNewFruit("");
  };

  const deleteFruit = async (id: number) => {
    const { error } = await supabase.from("fruits").delete().eq("id", id);
    if (error) console.error(error);
    else setFruits(fruits.filter((f) => f.id !== id));
  };

  const startEdit = (fruit: Fruit) => {
    setEditingId(fruit.id);
    setEditingName(fruit.name);
  };

  const saveEdit = async (id: number) => {
    const { data, error } = await supabase.from("fruits").update({ name: editingName }).eq("id", id).select();
    if (error) console.error(error);
    else setFruits(fruits.map((f) => (f.id === id ? data[0] : f)));
    setEditingId(null);
    setEditingName("");
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">🍓 Fruits CRUD</h1>

      {/* Add new fruit */}
      <div className="flex mb-6 gap-2">
        <input
          className="border rounded px-3 py-2 flex-1"
          type="text"
          placeholder="New fruit name"
          value={newFruit}
          onChange={(e) => setNewFruit(e.target.value)}
        />
        <button
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          onClick={addFruit}
        >
          Add
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : fruits.length === 0 ? (
        <p>No fruits available.</p>
      ) : (
        <ul className="space-y-2">
          {fruits.map((fruit) => (
            <li key={fruit.id} className="flex items-center gap-2">
              {editingId === fruit.id ? (
                <>
                  <input
                    className="border rounded px-2 py-1 flex-1"
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                  />
                  <button
                    className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                    onClick={() => saveEdit(fruit.id)}
                  >
                    Save
                  </button>
                  <button
                    className="bg-gray-300 px-2 py-1 rounded hover:bg-gray-400"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1">{fruit.name}</span>
                  <button
                    className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                    onClick={() => startEdit(fruit)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    onClick={() => deleteFruit(fruit.id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}