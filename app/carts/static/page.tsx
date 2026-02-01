import CartListClient from "../components/CartListClient";
import { CartsResponse } from "../components/types";

export const revalidate = 60;

export default async function StaticPage() {
  const res = await fetch("https://dummyjson.com/carts", {
    next: { revalidate: 60 },
  });

  const data: CartsResponse = await res.json();

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">
        Static Rendering (ISR 60s)
      </h1>
      <CartListClient carts={data.carts} />
    </div>
  );
}
