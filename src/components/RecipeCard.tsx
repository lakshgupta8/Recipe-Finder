import type { FC } from "react";
import { motion } from "framer-motion";
import { Clock, UtensilsCrossed, ChevronRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Recipe } from "../types";

interface RecipeCardProps {
  recipe: Recipe;
  index: number;
}

const RecipeCard: FC<RecipeCardProps> = ({ recipe, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.35, delay: index * 0.06 }}
    className="group flex flex-col bg-surface-container-low rounded-md overflow-hidden transition-all hover:bg-surface-container hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-transparent hover:border-surface-container-high"
  >
    {/* ── Recipe Image ────────────────────────────────── */}
    <div className="relative h-64 overflow-hidden rounded-t-md">
      <img
        src={recipe.image}
        alt={recipe.name}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100 mix-blend-luminosity hover:mix-blend-normal saturate-50 hover:saturate-100"
      />
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />

      {/* Cuisine badge */}
      <div className="absolute top-4 left-4 bg-surface/80 backdrop-blur-md px-3 py-1 rounded-sm text-[0.65rem] uppercase tracking-[0.2em] font-sans font-semibold text-primary border border-outline-variant/30">
        {recipe.cuisine}
      </div>
    </div>

    <div className="flex flex-col flex-1 p-6 relative z-10 -mt-6">
      {/* Title */}
      <h3 className="mb-2 font-serif font-medium text-on-surface text-2xl leading-tight line-clamp-2">
        {recipe.name}
      </h3>

      {/* Rating Text */}
      <div className="flex items-center gap-1 mb-4 text-xs font-sans text-primary">
        <Star size={12} className="fill-primary" />
        <span className="tracking-widest">
          {recipe.rating.toFixed(1)} / 5.0
        </span>
        <span className="text-on-surface-variant ml-1 opacity-50 tracking-widest">
          ({recipe.reviewCount} REVIEWS)
        </span>
      </div>

      {/* Meta details */}
      <div className="grid grid-cols-2 gap-y-4 gap-x-2 my-4 pt-4 border-t border-surface-container-highest">
        <div className="flex flex-col">
          <span className="text-[0.6rem] uppercase tracking-[0.15em] text-on-surface-variant/70 mb-1 flex items-center gap-1">
            <Clock size={10} /> TIME
          </span>
          <span className="font-serif text-on-surface text-sm">
            {recipe.prepTimeMinutes + recipe.cookTimeMinutes} Mins
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[0.6rem] uppercase tracking-[0.15em] text-on-surface-variant/70 mb-1 flex items-center gap-1">
            <UtensilsCrossed size={10} /> DIFFICULTY
          </span>
          <span className="font-serif text-on-surface text-sm">
            {recipe.difficulty}
          </span>
        </div>
      </div>

      {/* CTA */}
      <Link
        to={`/recipe/${recipe.id}`}
        className="inline-flex items-center self-start gap-2 mt-auto pt-4 font-sans font-semibold text-primary text-xs tracking-widest uppercase hover:text-primary-container transition group/link"
      >
        View Recipe
        <ChevronRight
          size={14}
          className="transition-transform group-hover/link:translate-x-1"
        />
      </Link>
    </div>
  </motion.article>
);

export default RecipeCard;
