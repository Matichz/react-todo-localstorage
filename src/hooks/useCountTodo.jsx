import { useState, useEffect } from "react";

export default function useCountTodo() {
  const [pendingTodo, setPendingTodo] = useState(() => {
    const saved = localStorage.getItem("pendingTodo");
    return saved ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem("pendingTodo", pendingTodo);
  }, [pendingTodo]);

  const countPendingTodo = (action) => {
    setPendingTodo((prev) => {
      if (action === "add") return prev + 1;
      if (action === "delete" || action === "completed") return prev - 1;
      return prev;
    });
  };

  return { pendingTodo, countPendingTodo };
}
