import { useEffect, useMemo, useRef, useState } from "react";
import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  if (!tasks?.length) 
    return <div className="empty card">No tasks yet</div>;

  const taskCount = tasks.length;
  const containerRef = useRef(null);

  // how many items to show side-by-side (1..3)
  const [itemsPerView, setItemsPerView] = useState(3);

  // update itemsPerView based on container width
  useEffect(() => {
    function updateItems() {
      if (!containerRef.current) return;
      const width = containerRef.current.offsetWidth;
      const count = Math.max(1, Math.min(3, Math.round(width / 300))); // ~300px each
      setItemsPerView(count);
    }
    updateItems();
    const ro = new ResizeObserver(updateItems);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  // repeat tasks array 3x for smooth infinite loop
  const loopedTasks = useMemo(() => {
    if (taskCount < 3) return tasks;
    return [...tasks, ...tasks, ...tasks];
  }, [tasks, taskCount]);

  // current position (start in middle block)
  const [currentIndex, setCurrentIndex] = useState(taskCount < 3 ? 0 : taskCount);
  const trackRef = useRef(null);

  // keep index always inside the middle block
  useEffect(() => {
    if (taskCount < 3) return;
    if (currentIndex < taskCount) setCurrentIndex((i) => i + taskCount);
    else if (currentIndex >= taskCount * 2) setCurrentIndex((i) => i - taskCount);
  }, [currentIndex, taskCount]);

  // keyboard navigation
  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowRight") setCurrentIndex((i) => i + 1);
      if (e.key === "ArrowLeft") setCurrentIndex((i) => i - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // select visible window of tasks
  const visibleTasks = useMemo(() => {
    if (!loopedTasks.length) return [];
    const arr = [];
    for (let i = 0; i < Math.min(itemsPerView, loopedTasks.length); i++) {
      arr.push(loopedTasks[(currentIndex + i) % loopedTasks.length]);
    }
    return arr;
  }, [loopedTasks, currentIndex, itemsPerView]);

  return (
    <div ref={containerRef}>
      <div className="carousel card" role="region" aria-label="Tasks carousel">
        <div
          className="carousel-track"
          ref={trackRef}
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "center",
          }}
        >
          {visibleTasks.map((t, i) => (
            <div
              className="carousel-item"
              key={`${t.id}-${i}`}
              style={{
                flex: `1 0 ${100 / itemsPerView}%`,
                maxWidth: `${100 / itemsPerView}%`,
                padding: "0 0.5rem",
                boxSizing: "border-box",
              }}
            >
              <TaskItem
                task={t}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggle={onToggle}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-controls">
        <button className="button" onClick={() => setCurrentIndex((i) => i - 1)}>
          ◀ Prev
        </button>
        <button className="button" onClick={() => setCurrentIndex((i) => i + 1)}>
          Next ▶
        </button>
      </div>
    </div>
  );
}
