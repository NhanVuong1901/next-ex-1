import CartListClient from "../components/CartListClient";
import { CartsResponse } from "../components/types";

export const dynamic = "force-dynamic";

export default async function DynamicPage() {
  const res = await fetch("https://dummyjson.com/carts", {
    cache: "no-store",
  });

  const data: CartsResponse = await res.json();

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">
        Dynamic Rendering (no-store)
      </h1>
      <CartListClient carts={data.carts} />
    </div>
  );
}
