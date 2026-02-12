"use client";

import { useTransition } from "react";
import { deleteFootprint } from "../../app/profile/actions";

export default function DeleteButton({ id }: { id: number }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this record?")) {
      startTransition(async () => {
        await deleteFootprint(id);
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className={`text-xl text-red-600 hover:text-red-900 cursor-pointer font-medium ${isPending ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {isPending ? "Deleteing..." : "delete"}
    </button>
  );
}