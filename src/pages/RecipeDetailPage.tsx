import { type FC, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ChefHat,
  Clock,
  Flame,
  Star,
  UtensilsCrossed,
  Users,
} from 'lucide-react';
import { useRecipeDetail } from '../hooks/useRecipes';
import LoadingSpinner from '../components/LoadingSpinner';

const RecipeDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const recipeId = Number(id ?? 0);
  const { recipe, loading, error, fetchById } = useRecipeDetail();

  useEffect(() => {
    if (recipeId > 0) {
      fetchById(recipeId);
    }
  }, [recipeId, fetchById]);

  if (loading) {
    return <LoadingSpinner message="Loading recipe..." />;
  }

  if (error || !recipe) {
    return (
      <div className="py-20 text-center">
        <p className="text-muted-teal text-lg">
          {error || 'Recipe not found. Please search for recipes first.'}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-1 mt-4 font-semibold text-cerulean hover:text-dark-teal transition"
        >
          <ArrowLeft size={16} />
          Back to search
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ── Back nav ──────────────────────────────────── */}
      <Link
        to="/"
        className="inline-flex items-center gap-1 mb-6 font-medium text-cerulean hover:text-dark-teal text-sm transition"
      >
        <ArrowLeft size={15} />
        Back to results
      </Link>

      {/* ── Hero Image ────────────────────────────────── */}
      <div className="relative mb-8 rounded-2xl overflow-hidden h-64 md:h-80">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-2 mb-2 text-celadon">
            <ChefHat size={20} />
            <span className="font-semibold text-xs uppercase tracking-wider">
              {recipe.cuisine} · {recipe.difficulty}
            </span>
          </div>
          <h1 className="font-extrabold text-white text-3xl md:text-4xl">
            {recipe.name}
          </h1>
        </div>
      </div>

      {/* ── Meta Stats ────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
        {[
          { icon: Clock, label: 'Prep', value: `${recipe.prepTimeMinutes} min` },
          { icon: Clock, label: 'Cook', value: `${recipe.cookTimeMinutes} min` },
          { icon: Users, label: 'Servings', value: String(recipe.servings) },
          { icon: Flame, label: 'Cal/Serving', value: String(recipe.caloriesPerServing) },
          { icon: Star, label: 'Rating', value: `${recipe.rating.toFixed(1)} (${recipe.reviewCount})` },
        ].map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1 bg-white shadow-sm p-4 border border-muted-teal/20 rounded-xl"
          >
            <Icon size={20} className="text-cerulean" />
            <span className="font-medium text-dark-teal text-sm">{value}</span>
            <span className="text-muted-teal text-xs">{label}</span>
          </div>
        ))}
      </div>

      {/* ── Tags ──────────────────────────────────────── */}
      <div className="flex flex-wrap gap-2 mb-8">
        {recipe.tags.map((tag) => (
          <span
            key={tag}
            className="bg-cerulean/10 px-3 py-1 rounded-full font-medium text-cerulean text-xs"
          >
            {tag}
          </span>
        ))}
        {recipe.mealType.map((meal) => (
          <span
            key={meal}
            className="bg-celadon/30 px-3 py-1 rounded-full font-medium text-dark-teal text-xs"
          >
            {meal}
          </span>
        ))}
      </div>

      <div className="gap-8 grid lg:grid-cols-3">
        {/* ── Left: Content ───────────────────────────── */}
        <div className="space-y-6 lg:col-span-2">
          {/* Ingredients */}
          <div className="bg-white shadow-sm p-6 border border-muted-teal/20 rounded-2xl">
            <h2 className="flex items-center gap-2 mb-4 font-bold text-dark-teal text-xl">
              <UtensilsCrossed size={20} className="text-cerulean" />
              Ingredients
            </h2>
            <ul className="space-y-2">
              {recipe.ingredients.map((ing, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-dark-teal/80"
                >
                  <span className="bg-celadon mt-1.5 rounded-full w-2 h-2 shrink-0" />
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="bg-white shadow-sm p-6 border border-muted-teal/20 rounded-2xl">
            <h2 className="mb-4 font-bold text-dark-teal text-xl">
              Instructions
            </h2>
            <ol className="space-y-4 list-none">
              {recipe.instructions.map((step, i) => (
                <li key={i} className="flex gap-3 text-dark-teal/80">
                  <span className="flex-shrink-0 flex items-center justify-center bg-cerulean rounded-full w-7 h-7 font-bold text-white text-sm">
                    {i + 1}
                  </span>
                  <p className="pt-0.5 leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ── Right: Quick Info ────────────────────────── */}
        <aside className="space-y-4">
          <div className="bg-white shadow-sm p-6 border border-muted-teal/20 rounded-2xl">
            <h3 className="mb-3 font-bold text-dark-teal text-lg">Quick Info</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-teal">Cuisine</dt>
                <dd className="font-medium text-dark-teal">{recipe.cuisine}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-teal">Difficulty</dt>
                <dd className="font-medium text-dark-teal">{recipe.difficulty}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-teal">Total Time</dt>
                <dd className="font-medium text-dark-teal">
                  {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-teal">Servings</dt>
                <dd className="font-medium text-dark-teal">{recipe.servings}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-teal">Calories</dt>
                <dd className="font-medium text-dark-teal">{recipe.caloriesPerServing}/serving</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-teal">Rating</dt>
                <dd className="flex items-center gap-1 font-medium text-dark-teal">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  {recipe.rating.toFixed(1)} ({recipe.reviewCount} reviews)
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </motion.div>
  );
};

export default RecipeDetailPage;
