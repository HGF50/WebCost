"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { categories, projects, type CategoryId } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";

export function ProjectGallery() {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const reduced = useReducedMotion();

  const visible = useMemo(
    () => (active === "all" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <div>
      <div
        role="toolbar"
        aria-label="Filtrer les projets par catégorie"
        className="flex flex-wrap gap-x-2 gap-y-3 border-y border-line py-5"
      >
        {categories.map((category) => {
          const isActive = active === category.id;
          const count =
            category.id === "all"
              ? projects.length
              : projects.filter((p) => p.category === category.id).length;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActive(category.id)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-[12px] font-medium tracking-[0.01em] transition-all duration-300 ${
                isActive
                  ? "bg-ink text-paper"
                  : "border border-line text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {category.label}
              <span className={isActive ? "text-white/55" : "text-muted/70"}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {visible.length} projet{visible.length > 1 ? "s" : ""} affiché
        {visible.length > 1 ? "s" : ""}.
      </p>

      <motion.div
        layout={!reduced}
        className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <motion.div
              key={project.slug}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p className="mt-12 text-muted">
          Aucun projet dans cette catégorie pour le moment.
        </p>
      )}
    </div>
  );
}
