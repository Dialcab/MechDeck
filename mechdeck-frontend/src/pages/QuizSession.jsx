import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import QuizNavBar from "@/components/QuizNavBar"

const items = [
  {
    name: "torque-unit",
    required: true,
    prompt: "What is the SI unit of torque?",
    description: "Choose the correct unit or enter another answer.",
    choices: [
      { value: "newton-meters", label: "Newton-meter (N·m)" },
      { value: "pascals", label: "Pascal (Pa)" },
      { value: "watts", label: "Watt (W)" },
      { value: "joules", label: "Joule (J)" },
    ],
  },
  {
    name: "material-property",
    required: false,
    prompt: "Which property describes a material's resistance to plastic deformation?",
    description: "Choose the best answer or skip this question.",
    choices: [
      { value: "hardness", label: "Hardness" },
      { value: "ductility", label: "Ductility" },
      { value: "toughness", label: "Toughness" },
      { value: "elasticity", label: "Elasticity" },
    ],
  },
];

function QuizSession() {
  return (
    <div className="flex min-h-screen flex-col">
      <QuizNavBar />
      <main className="flex flex-1 items-center justify-center p-4">
        <Questionnaire className="w-full max-w-md">
          <QuestionnaireProgress className="mb-4" />
          {items.map((item) => (
            <QuestionnaireItem
              key={item.name}
              name={item.name}
              required={item.required}
              value={item.name}
            >
              <QuestionnaireTitle>{item.prompt}</QuestionnaireTitle>
              <QuestionnaireDescription>
                {item.description}
              </QuestionnaireDescription>
              <QuestionnaireChoices>
                {item.choices.map((choice) => (
                  <QuestionnaireChoice
                    key={choice.value}
                    value={choice.value}
                  >
                    {choice.label}
                  </QuestionnaireChoice>
                ))}
              </QuestionnaireChoices>
              <QuestionnaireError>Please select an answer.</QuestionnaireError>
              <QuestionnaireActions>
                <QuestionnairePrevious>Previous</QuestionnairePrevious>
                <QuestionnaireNext>Next</QuestionnaireNext>
                <QuestionnaireSkip>Skip</QuestionnaireSkip>
                <QuestionnaireSubmit>Submit</QuestionnaireSubmit>
              </QuestionnaireActions>
            </QuestionnaireItem>
          ))}
        </Questionnaire>
      </main>
    </div>
  );
}

export default QuizSession;