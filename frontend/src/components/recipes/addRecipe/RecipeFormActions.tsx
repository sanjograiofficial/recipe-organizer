interface RecipeFormActionsProps {
  loading: boolean;
}

const RecipeFormActions = ({ loading }: RecipeFormActionsProps) => {
  return (
    <div className="flex justify-end gap-3 border-t border-gray-200 pt-6">
      <button
        type="button"
        className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-50"
      >
        Cancel
      </button>

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Creating..." : "Create Recipe"}
      </button>
    </div>
  );
};

export default RecipeFormActions;
