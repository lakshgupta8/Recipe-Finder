import type { FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, UtensilsCrossed, ChevronRight, Star, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Recipe } from '../types';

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
    className="group flex flex-col bg-white shadow-sm hover:shadow-lg border border-muted-teal/20 rounded-2xl overflow-hidden transition-shadow"
  >
    {/* ── Recipe Image ────────────────────────────────── */}
    <div className="relative h-48 overflow-hidden">
      <img
        src={recipe.image}
        alt={recipe.name}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />

      {/* Rating badge */}
      <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-dark-teal">
        <Star size={12} className="fill-yellow-400 text-yellow-400" />
        {recipe.rating.toFixed(1)}
      </div>

      {/* Cuisine badge */}
      <div className="absolute bottom-3 left-3 bg-cerulean/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-white">
        {recipe.cuisine}
      </div>
    </div>

    <div className="flex flex-col flex-1 p-5">
      {/* Title */}
      <h3 className="mb-3 font-bold text-dark-teal text-lg line-clamp-2">
        {recipe.name}
      </h3>

      {/* Meta badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="inline-flex items-center gap-1 bg-celadon/30 px-3 py-1 rounded-full font-medium text-dark-teal text-xs">
          <Clock size={13} />
          {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
        </span>
        <span className="inline-flex items-center gap-1 bg-cerulean/10 px-3 py-1 rounded-full font-medium text-cerulean text-xs">
          <UtensilsCrossed size={13} />
          {recipe.ingredients.length} ingredients
        </span>
        <span className="inline-flex items-center gap-1 bg-desert-sand/50 px-3 py-1 rounded-full font-medium text-dark-teal text-xs">
          <Flame size={13} />
          {recipe.caloriesPerServing} cal
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {recipe.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="bg-muted-teal/10 px-2 py-0.5 rounded text-muted-teal text-xs">
            {tag}
          </span>
        ))}
      </div>

      {/* CTA */}
      <Link
        to={`/recipe/${recipe.id}`}
        className="inline-flex items-center self-start gap-1 mt-auto font-semibold text-cerulean hover:text-dark-teal transition"
      >
        View Recipe
        <ChevronRight
          size={16}
          className="transition-transform group-hover:translate-x-1"
        />
      </Link>
    </div>
  </motion.article>
);

export default RecipeCard;
