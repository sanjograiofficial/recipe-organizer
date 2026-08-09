interface Step {
  order: number;
  content: string;
}

interface RecipeInstructionsProps {
  steps: Step[];
  setSteps: React.Dispatch<React.SetStateAction<Step[]>>;
}

const RecipeInstructions = ({ steps, setSteps }: RecipeInstructionsProps) => {
  const updateStep = (index: number, content: string) => {
    setSteps((current) =>
      current.map((step, i) =>
        i === index
          ? {
              ...step,
              content,
            }
          : step,
      ),
    );
  };

  const addStep = () => {
    setSteps((current) => [
      ...current,
      {
        order: current.length + 1,
        content: "",
      },
    ]);
  };

  const removeStep = (index: number) => {
    setSteps((current) =>
      current
        .filter((_, i) => i !== index)
        .map((step, i) => ({
          ...step,
          order: i + 1,
        })),
    );
  };

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Instructions</h2>

        <button
          type="button"
          onClick={addStep}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
        >
          + Add Step
        </button>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
              {step.order}
            </div>

            <textarea
              value={step.content}
              onChange={(e) => updateStep(index, e.target.value)}
              placeholder={`Describe step ${step.order}...`}
              rows={3}
              required
              className="flex-1 resize-none rounded-lg border px-4 py-3"
            />

            <button
              type="button"
              onClick={() => removeStep(index)}
              disabled={steps.length === 1}
              className="h-10 rounded-lg border border-red-200 px-3 text-red-500 disabled:opacity-40"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecipeInstructions;
