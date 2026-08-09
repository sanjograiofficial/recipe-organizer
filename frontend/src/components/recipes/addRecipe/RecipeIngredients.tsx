interface Ingredient {
  name: string;
  quantity: string;
}

interface RecipeIngredientsProps {
  ingredients: Ingredient[];
  setIngredients: React.Dispatch<React.SetStateAction<Ingredient[]>>;
}

const RecipeIngredients = ({
  ingredients,
  setIngredients,
}: RecipeIngredientsProps) => {
  const updateIngredient = (
    index: number,
    field: keyof Ingredient,
    value: string,
  ) => {
    setIngredients((current) =>
      current.map((ingredient, i) =>
        i === index
          ? {
              ...ingredient,
              [field]: value,
            }
          : ingredient,
      ),
    );
  };

  const addIngredient = () => {
    setIngredients((current) => [
      ...current,
      {
        name: "",
        quantity: "",
      },
    ]);
  };

  const removeIngredient = (index: number) => {
    setIngredients((current) => current.filter((_, i) => i !== index));
  };

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Ingredients</h2>

        <button
          type="button"
          onClick={addIngredient}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
        >
          + Add Ingredient
        </button>
      </div>

      <div className="space-y-3">
        {ingredients.map((ingredient, index) => (
          <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-3">
            <input
              type="text"
              value={ingredient.name}
              onChange={(e) => updateIngredient(index, "name", e.target.value)}
              placeholder="Ingredient"
              required
              className="rounded-lg border px-4 py-3"
            />

            <input
              type="text"
              value={ingredient.quantity}
              onChange={(e) =>
                updateIngredient(index, "quantity", e.target.value)
              }
              placeholder="Quantity e.g. 2 cups"
              required
              className="rounded-lg border px-4 py-3"
            />

            <button
              type="button"
              onClick={() => removeIngredient(index)}
              disabled={ingredients.length === 1}
              className="rounded-lg border border-red-200 px-4 text-red-500 disabled:opacity-40"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecipeIngredients;
