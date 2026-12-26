import { RiAddFill } from "react-icons/ri"

type AddButtonProps = {
      isValid: boolean,
      isSubmitting: boolean,
      submitted: boolean

};

const AddButton = ({ isValid, isSubmitting, submitted }: AddButtonProps) => {
      return (
            <button
                  type="submit"
                  disabled={!isValid || isSubmitting || submitted}
                  className={`flex h-fit items-center gap-2 py-2 px-4 rounded-lg transition-colors
                                     ${isValid && !isSubmitting && !submitted
                              ? "cursor-pointer text-white bg-green-500 hover:bg-green-700"
                              : "bg-green-200 text-slate-400 cursor-not-allowed opacity-40"}
                                      `}
            >
                  <RiAddFill size={16} />
                  Agregar
            </button>
      )
}

export default AddButton