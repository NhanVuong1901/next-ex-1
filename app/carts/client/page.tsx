"use client";

import { useEffect, useState } from "react";
import CartListClient from "../components/CartListClient";
import { Cart } from "../components/types";

export default function ClientPage() {
  const [carts, setCarts] = useState<Cart[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://dummyjson.com/carts")
      .then(r => r.json())
      .then(d => setCarts(d.carts))
      .catch(() => setError("Failed to fetch carts"));
  }, []);

  if (error) return <p className="p-4 text-error">{error}</p>;
  if (!carts) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">
        Client-side Rendering (useEffect)
      </h1>
      <CartListClient carts={carts} />
    </div>
  );
}
