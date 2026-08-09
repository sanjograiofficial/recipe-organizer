interface RecipeBasicInfoProps {
  formData: {
    title: string;
    description: string;
    prepTime: string;
    cookTime: string;
    servings: string;
    difficulty: string;
    category: string;
  };

  onChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => void;
}

const RecipeBasicInfo = ({ formData, onChange }: RecipeBasicInfoProps) => {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">Basic Information</h2>

      <div>
        <label className="mb-2 block text-sm font-medium">Recipe Title</label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={onChange}
          placeholder="e.g. Chicken Curry"
          required
          className="w-full rounded-lg border px-4 py-3 outline-none focus:border-green-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Description</label>

        <textarea
          name="description"
          value={formData.description}
          onChange={onChange}
          placeholder="Describe your recipe..."
          rows={4}
          className="w-full resize-none rounded-lg border px-4 py-3 outline-none focus:border-green-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Category</label>

        <select
          name="category"
          value={formData.category}
          onChange={onChange}
          required
          className="w-full rounded-lg border px-4 py-3"
        >
          <option value="">Select category</option>
          <option value="BREAKFAST">Breakfast</option>
          <option value="LUNCH">Lunch</option>
          <option value="DINNER">Dinner</option>
          <option value="DESSERT">Dessert</option>
          <option value="SNACKS">Snacks</option>
          <option value="DRINKS">Drinks</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Prep Time (minutes)
          </label>

          <input
            type="text"
            name="prepTime"
            value={formData.prepTime}
            onChange={onChange}
            placeholder="15"
            className="w-full rounded-lg border px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Cook Time (minutes)
          </label>

          <input
            type="text"
            name="cookTime"
            value={formData.cookTime}
            onChange={onChange}
            placeholder="30"
            className="w-full rounded-lg border px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Servings</label>

          <input
            type="text"
            name="servings"
            value={formData.servings}
            onChange={onChange}
            placeholder="4"
            className="w-full rounded-lg border px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Difficulty</label>

          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={onChange}
            className="w-full rounded-lg border px-4 py-3"
          >
            <option value="">Select difficulty</option>
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>
        </div>
      </div>
    </section>
  );
};

export default RecipeBasicInfo;
