import type { FC } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Search, X } from 'lucide-react';

interface SearchFormProps {
  onSearch: (query: string) => void;
  onClear?: () => void;
  initialQuery?: string;
  loading?: boolean;
}

const validationSchema = Yup.object({
  query: Yup.string()
    .trim()
    .min(2, 'Enter at least 2 characters')
    .required('Please enter a recipe name'),
});

const SearchForm: FC<SearchFormProps> = ({
  onSearch,
  onClear,
  initialQuery = '',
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
      <div className="relative flex items-center gap-2">
        {/* Input */}
        <div className="relative flex-1">
          <Search
            size={20}
            className="top-1/2 left-4 absolute text-muted-teal -translate-y-1/2"
          />
          <input
            id="search-input"
            type="text"
            placeholder='Search recipes — e.g. "pasta", "chicken curry"...'
            autoComplete="off"
            {...formik.getFieldProps('query')}
            className={`w-full rounded-xl border-2 bg-white/90 py-3 pr-10 pl-11 text-dark-teal shadow-sm outline-none transition placeholder:text-muted-teal/60 focus:bg-white focus:shadow-md ${formik.touched.query && formik.errors.query
                ? 'border-red-400 focus:border-red-500'
                : 'border-muted-teal/40 focus:border-cerulean'
              }`}
          />
          {formik.values.query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                formik.setFieldValue('query', '');
                onClear?.();
              }}
              className="top-1/2 right-3 absolute text-muted-teal hover:text-dark-teal transition -translate-y-1/2"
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
          className="flex items-center gap-2 bg-cerulean hover:bg-dark-teal disabled:opacity-50 shadow px-6 py-3 rounded-xl font-semibold text-white transition"
        >
          {loading ? (
            <span className="inline-block border-2 border-white/30 border-t-white rounded-full w-5 h-5 animate-spin" />
          ) : (
            <Search size={18} />
          )}
          Search
        </button>
      </div>

      {/* Validation error */}
      {formik.touched.query && formik.errors.query && (
        <p className="mt-2 pl-2 text-red-500 text-sm">{formik.errors.query}</p>
      )}
    </form>
  );
};

export default SearchForm;
