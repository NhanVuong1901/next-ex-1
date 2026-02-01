"use client";

import { useMemo, useState } from "react";
import { sort } from "fast-sort";
import { Cart } from "./types";
import { Card, Button, Input } from "./ui";

const PAGE_SIZE = 5;

// Currency formatter
const formatUSD = (value: number) => `$${value.toLocaleString()}`;

export default function CartListClient({ carts }: { carts: Cart[] }) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<
    "total" | "discountedTotal" | "totalProducts"
  >("total");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [showRaw, setShowRaw] = useState<number | null>(null);

  // FILTER
  const filteredCarts = useMemo(() => {
    const q = query.toLowerCase();
    return carts.filter(
      (c) =>
        c.id.toString().includes(q) ||
        c.products.some((p) => p.title.toLowerCase().includes(q))
    );
  }, [carts, query]);

  // SORT
  const sortedCarts = useMemo(() => {
    const s = sort(filteredCarts);
    return sortDir === "asc"
      ? s.asc((c) => c[sortKey])
      : s.desc((c) => c[sortKey]);
  }, [filteredCarts, sortKey, sortDir]);

  // PAGINATION
  const totalPages = Math.max(1, Math.ceil(sortedCarts.length / PAGE_SIZE));

  const pagedCarts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return sortedCarts.slice(start, start + PAGE_SIZE);
  }, [sortedCarts, page]);

  if (!sortedCarts.length) {
    return <div className="alert alert-info">No carts found</div>;
  }

  return (
    <div className="space-y-4">
      {/* CONTROLS */}
      <div className="flex flex-wrap gap-2 items-center">
        <Input
          placeholder="Search cart.id or product.title"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
        />

        <select
          className="select select-bordered select-sm"
          value={sortKey}
          onChange={(e) => {
            setSortKey(e.target.value as any);
            setPage(1);
          }}>
          <option value="total">total</option>
          <option value="discountedTotal">discountedTotal</option>
          <option value="totalProducts">totalProducts</option>
        </select>

        <Button
          onClick={() => {
            setSortDir((d) => (d === "asc" ? "desc" : "asc"));
            setPage(1);
          }}>
          {sortDir}
        </Button>
      </div>

      {/* CART LIST */}
      {pagedCarts.map((cart) => {
        const diff = cart.total - cart.discountedTotal;
        const diffPct = ((diff / cart.total) * 100).toFixed(1);

        return (
          <Card key={cart.id}>
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold">Cart #{cart.id}</h2>
              <Button
                onClick={() =>
                  setShowRaw(showRaw === cart.id ? null : cart.id)
                }>
                Raw JSON
              </Button>
            </div>

            <p>
              Total: <b>{formatUSD(cart.total)}</b> | Discounted:{" "}
              <b>{formatUSD(cart.discountedTotal)}</b>
            </p>

            <p className="text-sm opacity-70">
              Products: {cart.totalProducts} | Quantity: {cart.totalQuantity}
            </p>

            <p className="text-sm">
              Discount: {formatUSD(diff)} ({diffPct}%)
            </p>

            {/* PRODUCTS */}
            <div className="overflow-x-auto mt-2">
              <table className="table table-zebra table-sm">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Discount%</th>
                    <th>Total</th>
                    <th>DiscountedTotal</th>
                    <th>Img</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.products.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td className="max-w-[220px] truncate">{p.title}</td>
                      <td>{formatUSD(p.price)}</td>
                      <td>{p.quantity}</td>
                      <td>{p.discountPercentage}</td>
                      <td>{formatUSD(p.total)}</td>
                      <td>{formatUSD(p.discountedTotal)}</td>
                      <td>
                        <img
                          src={p.thumbnail}
                          className="w-12 h-12 object-cover rounded"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {showRaw === cart.id && (
              <pre className="mt-2 text-xs bg-base-200 p-2 overflow-x-auto">
                {JSON.stringify(cart, null, 2)}
              </pre>
            )}
          </Card>
        );
      })}

      {/* PAGINATION */}
      <div className="flex gap-2 items-center">
        <Button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </Button>
        <span>
          {page} / {totalPages}
        </span>
        <Button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}>
          Next
        </Button>
      </div>
    </div>
  );
}
