"use client";
import { useState } from "react";

type Props = {
  productId: number;
};

const STORAGE_KEY = "favorites";

export default function ProductFavorite({ productId }: Props) {
  const [fav, setFav] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const arr: number[] = JSON.parse(raw);
      return arr.includes(productId);
    } catch (e) {
      console.error(e);
      return false;
    }
  });

  function toggle() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr: number[] = raw ? JSON.parse(raw) : [];
      if (arr.includes(productId)) {
        const next = arr.filter((id) => id !== productId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setFav(false);
      } else {
        arr.push(productId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
        setFav(true);
      }
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={toggle}
        className={`rounded px-3 py-2 text-sm ${
          fav ? "bg-red-600 text-white" : "bg-gray-200"
        }`}
      >
        {fav ? "Remove Favorite" : "Add to Favorite"}
      </button>
      {fav && <span className="text-sm text-red-600">♥</span>}
    </div>
  );
}
