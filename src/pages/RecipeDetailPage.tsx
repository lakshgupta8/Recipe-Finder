import { type FC, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Star, Users, ChefHat, Check, ExternalLink, Play } from "lucide-react";
import { useRecipeDetail, useRandomMeal } from "../hooks/useRecipes";
import LoadingSpinner from "../components/LoadingSpinner";

const RecipeDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const isRandom = id === "random";
  const recipeId = isRandom ? 0 : Number(id ?? 0);

  const detail = useRecipeDetail();
  const random = useRandomMeal();

  const recipe = isRandom ? random.recipe : detail.recipe;
  const loading = isRandom ? random.loading : detail.loading;
  const error = detail.error;

  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [lastRecipeName, setLastRecipeName] = useState<string | null>(null);

  // Reset checked ingredients when the recipe changes
  if (recipe && recipe.name !== lastRecipeName) {
    setCheckedIngredients({});
    setLastRecipeName(recipe.name);
  }

  const toggleIngredient = (index: number) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  useEffect(() => {
    if (!isRandom && recipeId > 0) {
      detail.fetchById(recipeId);
    }
  }, [recipeId, isRandom]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) {
    return <LoadingSpinner message="Curating your view..." />;
  }

  if (error || !recipe) {
    return (
      <div className="py-20 text-center">
        <p className="font-sans text-on-surface-variant text-lg">
          {error || "Recipe not found. Please search for recipes first."}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 hover:opacity-80 mt-4 font-sans font-bold text-primary decoration-primary/30 underline transition"
        >
          <ArrowLeft size={16} />
          Return to Selection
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
      {/* ── Hero Image ────────────────────────────────── */}
      <section className="relative w-full h-[530px] md:h-[663px] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent"></div>
        <Link
          to="/"
          className="inline-flex top-6 left-6 absolute items-center gap-2 hover:opacity-80 drop-shadow-md font-sans font-bold text-white transition"
        >
          <ArrowLeft size={20} />
          Back to Selection
        </Link>
      </section>

      {/* ── Content Canvas ────────────────────────────── */}
      <article className="z-10 relative mx-auto -mt-32 mb-20 px-6 max-w-4xl">

        {/* Header Card */}
        <div className="bg-surface-container-lowest shadow-black/20 shadow-xl p-8 md:p-12 rounded-3xl">
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="bg-surface-container-highest px-3 py-1 rounded-full font-bold text-[10px] text-primary uppercase tracking-widest">{recipe.cuisine}</span>
            <span className="bg-surface-container-highest px-3 py-1 rounded-full font-bold text-[10px] text-primary uppercase tracking-widest">{recipe.mealType.join(', ')}</span>
            {recipe.tags.map((tag) => (
              <span key={tag} className="bg-surface-container-highest px-3 py-1 rounded-full font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">{tag}</span>
            ))}
          </div>
          <h2 className="mb-4 font-serif font-bold text-primary text-4xl md:text-6xl leading-tight">{recipe.name}</h2>
          <div className="flex items-center gap-4 mb-8">
            <div className="flex text-primary">
              <Star size={18} className="fill-primary" />
            </div>
            <span className="drop-shadow-sm font-medium text-on-surface-variant text-sm">
              {recipe.rating.toFixed(1)} ({recipe.reviewCount} Reviews)
            </span>
          </div>

          {/* External Links */}
          <div className="flex flex-wrap gap-3 mb-8">
            {recipe.youtubeUrl && (
              <a href={recipe.youtubeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-red-600/10 hover:bg-red-600/20 px-4 py-2 rounded-full font-bold text-red-600 text-xs transition-colors">
                <Play size={14} /> Watch Tutorial
              </a>
            )}
            {recipe.sourceUrl && (
              <a href={recipe.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary/10 hover:bg-primary/20 px-4 py-2 rounded-full font-bold text-primary text-xs transition-colors">
                <ExternalLink size={14} /> Original Source
              </a>
            )}
          </div>

          {/* Metadata Row */}
          <div className="gap-6 grid grid-cols-2 md:grid-cols-4 py-8 border-y border-outline-variant/10">
            <div className="flex flex-col gap-1">
              <span className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">Prep Time</span>
              <div className="flex items-center gap-2 text-primary">
                <Clock size={20} />
                <span className="font-bold text-lg">{recipe.prepTimeMinutes} min</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">Cook Time</span>
              <div className="flex items-center gap-2 text-primary">
                <ChefHat size={20} />
                <span className="font-bold text-lg">{recipe.cookTimeMinutes} min</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">Servings</span>
              <div className="flex items-center gap-2 text-primary">
                <Users size={20} />
                <span className="font-bold text-lg">{recipe.servings} pp</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">Calories</span>
              <div className="flex items-center gap-2 text-primary">
                <span className="font-bold text-lg">{recipe.caloriesPerServing}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Grid Content */}
        <div className="gap-12 grid grid-cols-1 lg:grid-cols-12 mt-16">

          {/* Ingredients: Left Column */}
          <section className="lg:col-span-5">
            <h3 className="flex items-center gap-3 mb-8 font-serif font-bold text-primary text-2xl">
              Ingredients
              <span className="bg-outline-variant/20 h-px grow"></span>
            </h3>
            <ul className="space-y-4">
              {recipe.ingredientNames.map((name, i) => (
                <li
                  key={i}
                  onClick={() => toggleIngredient(i)}
                  className={`group flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer border ${
                    checkedIngredients[i] 
                      ? "bg-surface-container-highest border-primary/20 opacity-60" 
                      : "bg-surface-container-low border-transparent hover:bg-surface-container-highest"
                  }`}
                >
                  <img
                    src={`https://www.themealdb.com/images/ingredients/${name}-Small.png`}
                    alt={name}
                    className={`bg-white rounded-full w-10 h-10 object-contain transition-transform ${checkedIngredients[i] ? "grayscale opacity-50" : ""}`}
                  />
                  <div className="flex flex-col grow">
                    <span className={`font-bold text-on-surface text-sm transition-all ${checkedIngredients[i] ? "line-through text-on-surface-variant" : ""}`}>
                      {name}
                    </span>
                    {recipe.ingredientMeasures[i] && (
                      <span className="text-on-surface-variant text-xs">{recipe.ingredientMeasures[i]}</span>
                    )}
                  </div>
                  <div className={`flex justify-center items-center rounded-md w-6 h-6 border-2 transition-all ${
                    checkedIngredients[i] 
                      ? "bg-primary border-primary" 
                      : "bg-surface-container-lowest border-primary/20 group-active:scale-95"
                  }`}>
                    <Check 
                      className={`text-white transition-all transform ${checkedIngredients[i] ? "scale-100" : "scale-0"}`} 
                      size={14} 
                      strokeWidth={3} 
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Instructions: Right Column */}
          <section className="lg:col-span-7">
            <h3 className="flex items-center gap-3 mb-8 font-serif font-bold text-primary text-2xl">
              Instructions
              <span className="bg-outline-variant/20 h-px grow"></span>
            </h3>
            <div className="space-y-12">
              {recipe.instructions.map((step, i) => (
                <div key={i} className="flex gap-6">
                  <span className="font-serif font-black text-surface-container-highest text-4xl italic shrink-0">
                    {(i + 1).toString().padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="mb-2 font-bold text-primary text-lg">Step {i + 1}</h4>
                    <p className="text-on-surface-variant leading-relaxed">
                      {step}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </article>
    </motion.div>
  );
};

export default RecipeDetailPage;
