import { type FC, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Clock, ChefHat, Star, Bookmark, Shuffle } from "lucide-react";
import { useRecipes, useRandomMeal } from "../hooks/useRecipes";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import FilterBar from "../components/FilterBar";

const HomePage: FC = () => {
  const { recipes, loading, error, search } = useRecipes();
  const { fetchRandom } = useRandomMeal();
  const navigate = useNavigate();

  useEffect(() => {
    if (recipes.length === 0 && !loading && !error) {
      search("");
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSurpriseMe = () => {
    fetchRandom();
    navigate("/recipe/random");
  };

  return (
    <div className="mx-auto px-6 py-8 max-w-7xl">
      {/* ── Hero: Featured CTA ─────────────────────────── */}
      <section className="mt-2 mb-12">
        <div className="group relative shadow-black/20 shadow-2xl rounded-3xl w-full h-[400px] md:h-[500px] overflow-hidden">
          <img
            alt="Discover global cuisine"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            src="https://www.themealdb.com/images/media/meals/58oia61564916529.jpg"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-background/90 via-background/30 to-transparent p-8 md:p-12">
            <span className="text-tertiary-fixed mb-4 font-sans font-bold text-[10px] uppercase tracking-[0.2em]">
              Explore World Cuisines
            </span>
            <h2 className="drop-shadow-md mb-6 max-w-2xl font-serif text-white text-4xl md:text-6xl leading-tight">
              What Will You Cook Today?
            </h2>
            <div className="flex items-center gap-4">
              <button
                onClick={handleSurpriseMe}
                className="flex items-center gap-2 hover:opacity-90 px-8 py-3 rounded-full font-sans font-bold text-white text-sm tracking-wide transition-opacity gradient-bg"
              >
                <Shuffle size={16} />
                Surprise Me
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Filters ────────────────────────────────────── */}
      <section className="mb-12">
        <FilterBar />
      </section>

      {/* ── Recipes Feed ───────────────────────────────── */}
      <section className="mb-24">
        <div className="flex flex-col mb-8">
          <span className="font-sans font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">
            The Editorial Feed
          </span>
          <h3 className="mt-1 font-serif font-bold text-primary text-3xl">
            Latest Discoveries
          </h3>
        </div>

        {loading && <LoadingSpinner message="Curating your selection…" />}

        {!loading && error && (
          <ErrorState message={error} onRetry={() => search("")} />
        )}

        {!loading && !error && recipes.length === 0 && <EmptyState />}

        {!loading && !error && recipes.length > 0 && (
          <div className="space-y-6">
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                className="group flex md:flex-row flex-col gap-6 bg-surface-container-lowest hover:shadow-black/10 hover:shadow-xl p-4 rounded-3xl transition-shadow cursor-pointer"
              >
                <div className="rounded-2xl w-full md:w-48 h-48 overflow-hidden shrink-0">
                  <img
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={recipe.image}
                  />
                </div>
                <div className="flex flex-col justify-center py-2 grow">
                  <div className="flex justify-between items-start mb-2">
                    <Link to={`/recipe/${recipe.id}`} className="decoration-primary hover:underline">
                      <h4 className="font-serif font-bold text-primary text-2xl">
                        {recipe.name}
                      </h4>
                    </Link>
                    <button className="-m-2 p-2 text-secondary hover:text-secondary-container transition-colors">
                      <Bookmark size={20} />
                    </button>
                  </div>
                  <p className="mb-6 max-w-2xl font-sans text-on-surface-variant text-sm line-clamp-2 leading-relaxed">
                    {recipe.cuisine
                      ? `Discover this elegant ${recipe.cuisine.toLowerCase()} classic${recipe.ingredients.length > 0 ? `, made with ${recipe.ingredients.slice(0, 2).join(" and ")}` : ""}.`
                      : recipe.name}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 font-sans font-bold text-primary/60 text-xs">
                    {recipe.mealType.length > 0 && (
                      <span className="bg-surface-container-highest px-2.5 py-1 rounded-full text-[10px] text-primary uppercase tracking-widest">
                        {recipe.mealType[0]}
                      </span>
                    )}
                    {recipe.cuisine && (
                      <span className="bg-surface-container-highest px-2.5 py-1 rounded-full text-[10px] text-primary uppercase tracking-widest">
                        {recipe.cuisine}
                      </span>
                    )}
                    <div className="flex items-center gap-1.5 uppercase tracking-wide">
                      <Clock size={14} />
                      {recipe.prepTimeMinutes + recipe.cookTimeMinutes} MINS
                    </div>
                    <div className="flex items-center gap-1.5 uppercase tracking-wide">
                      <ChefHat size={14} />
                      {recipe.difficulty}
                    </div>
                    <div className="flex items-center gap-1.5 text-tertiary">
                      <Star size={14} className="fill-tertiary" />
                      {recipe.rating.toFixed(1)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
