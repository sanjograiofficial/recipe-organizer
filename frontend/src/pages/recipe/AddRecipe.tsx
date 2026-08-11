import { useState } from "react";

import RecipeBasicInfo from "../../components/recipes/addRecipe/RecipeBasicInfo";
import RecipeIngredients from "../../components/recipes/addRecipe/RecipeIngredients";
import RecipeInstructions from "../../components/recipes/addRecipe/RecipeInstructions";
import { api } from "../../components/api/client";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface Ingredient {
  name: string;
  quantity: string;
}

interface Step {
  order: number;
  content: string;
}

interface RecipeForm {
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: string;
  category: string;
}

const AddRecipe = () => {
  const [formData, setFormData] = useState<RecipeForm>({
    title: "",
    description: "",
    prepTime: "",
    cookTime: "",
    servings: "",
    difficulty: "",
    category: "",
  });

  const [ingredients, setIngredients] = useState<Ingredient[]>([
    {
      name: "",
      quantity: "",
    },
  ]);

  const [steps, setSteps] = useState<Step[]>([
    {
      order: 1,
      content: "",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    try {
      const recipeData = {
        title: formData.title,
        description: formData.description,
        prepTime: formData.prepTime ? Number(formData.prepTime) : null,
        cookTime: formData.cookTime ? Number(formData.cookTime) : null,
        servings: formData.servings ? Number(formData.servings) : null,
        difficulty: formData.difficulty || null,
        category: formData.category || null,
        ingredients,
        steps,
      };

      console.log(recipeData);

      await api("/recipes", {
        method: "POST",
        headers: {},
        body: JSON.stringify(recipeData),
      });
    } catch (error) {
      console.error("Failed to create recipe:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <Link
        to="/"
        className="sticky top-5 left-5 bg-white px-4 py-2 rounded-lg flex gap-2 w-25"
      >
        <ArrowLeft size={18} />
        Back
      </Link>
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Add New Recipe</h1>

          <p className="mt-2 text-gray-500">
            Share your recipe with the community.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-2xl bg-white p-6 shadow-sm md:p-8"
        >
          <RecipeBasicInfo formData={formData} onChange={handleChange} />

          <div className="border-t" />

          <RecipeIngredients
            ingredients={ingredients}
            setIngredients={setIngredients}
          />

          <div className="border-t" />

          <RecipeInstructions steps={steps} setSteps={setSteps} />

          <div className="flex justify-end gap-3 border-t pt-6">
            <Link
              to={"/"}
              className="rounded-lg border px-6 py-3 font-medium hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700 disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Creating..." : "Create Recipe"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default AddRecipe;
