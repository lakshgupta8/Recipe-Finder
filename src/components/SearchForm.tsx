import type { FC } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Search, X } from "lucide-react";

interface SearchFormProps {
  onSearch: (query: string) => void;
  onClear?: () => void;
  initialQuery?: string;
  loading?: boolean;
}

const validationSchema = Yup.object({
  query: Yup.string()
    .trim()
    .min(2, "Enter at least 2 characters")
    .required("Please enter a recipe name"),
});

const SearchForm: FC<SearchFormProps> = ({
  onSearch,
  onClear,
  initialQuery = "",
  loading = false,
}) => {
  const formik = useFormik({
    initialValues: { query: initialQuery },
    validationSchema,
    onSubmit: (values) => onSearch(values.query.trim()),
    enableReinitialize: true,
  });

  return (
    <form onSubmit={formik.handleSubmit} className="w-full" noValidate>
      <div className="relative flex flex-col sm:flex-row items-center gap-4">
        {/* Input */}
        <div className="relative flex-1 w-full">
          <Search
            size={20}
            className="top-1/2 left-4 pl-1 absolute text-outline -translate-y-1/2"
          />
          <input
            id="search-input"
            type="text"
            placeholder='Search delicate flavors, e.g. "truffle pasta"...'
            autoComplete="off"
            {...formik.getFieldProps("query")}
            className={`w-full rounded-sm border bg-surface-container-lowest py-4 pr-10 pl-14 text-on-surface outline-none transition-all placeholder:text-outline-variant focus:shadow-[0_0_15px_rgba(233,193,118,0.15)] ${
              formik.touched.query && formik.errors.query
                ? "border-error focus:border-error"
                : "border-outline-variant/30 focus:border-primary/50"
            }`}
          />
          {formik.values.query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                formik.setFieldValue("query", "");
                onClear?.();
              }}
              className="top-1/2 right-4 absolute text-outline hover:text-primary transition -translate-y-1/2"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Submit */}
        <button
          id="search-button"
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 gradient-bg hover:opacity-90 disabled:opacity-50 px-8 py-4 rounded-sm font-sans font-semibold text-on-primary uppercase tracking-wider text-sm w-full sm:w-auto transition-opacity"
        >
          {loading ? (
            <span className="inline-block border-2 border-on-primary/30 border-t-on-primary rounded-full w-5 h-5 animate-spin" />
          ) : (
            <Search size={18} />
          )}
          Find Recipe
        </button>
      </div>

      {/* Validation error */}
      {formik.touched.query && formik.errors.query && (
        <p className="mt-3 text-error text-sm text-left font-sans">
          {formik.errors.query}
        </p>
      )}
    </form>
  );
};

export default SearchForm;
