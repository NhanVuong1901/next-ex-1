import React from "react";

export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="card bg-base-100 border shadow-sm">
      <div className="card-body p-4 space-y-2">{children}</div>
    </div>
  );
}

export function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className = "", ...rest } = props;

  return <button {...rest} className={`btn btn-sm btn-outline ${className}`} />;
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className = "", ...rest } = props;

  return (
    <input
      {...rest}
      className={`input input-sm input-bordered w-64 ${className}`}
    />
  );
}
