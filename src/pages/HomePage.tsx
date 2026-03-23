import type { FC } from 'react';
import { AnimatePresence } from 'framer-motion';
import SearchForm from '../components/SearchForm';
import RecipeCard from '../components/RecipeCard';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import LoadingSpinner from '../components/LoadingSpinner';
import { useRecipes } from '../hooks/useRecipes';

const HomePage: FC = () => {
  const { recipes, loading, error, search, clear } = useRecipes();

  return (
    <div className="space-y-8">
      {/* ── Hero / Search ──────────────────────────────── */}
      <section className="text-center">
        <h1 className="mb-2 font-extrabold text-dark-teal text-4xl tracking-tight">
          Discover Delicious Recipes
        </h1>
        <p className="mb-6 text-muted-teal">
          Type a dish name and find step-by-step recipes with nutritional info.
        </p>
        <div className="mx-auto max-w-2xl">
          <SearchForm
            onSearch={search}
            onClear={clear}
            loading={loading}
          />
        </div>
      </section>

      {/* ── States ─────────────────────────────────────── */}
      {loading && <LoadingSpinner message="Searching recipes…" />}

      {!loading && error && (
        <ErrorState
          message={error}
          onRetry={() => search('')}
        />
      )}

      {!loading && !error && recipes.length === 0 && (
        <EmptyState />
      )}

      {!loading && !error && recipes.length > 0 && (
        <AnimatePresence mode="popLayout">
          <div className="gap-6 grid sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe, idx) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={idx} />
            ))}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default HomePage;
