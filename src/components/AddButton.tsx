import { RiAddFill } from "react-icons/ri"
import { GrUpdate } from "react-icons/gr";

type AddButtonProps = {
      isValid: boolean,
      currencyIsInvalid?: boolean,
      isSubmitting: boolean,
      submitted: boolean,
      text: "Agregar" | "Actualizar";
};

const AddButton = ({ isValid, currencyIsInvalid, isSubmitting, submitted, text }: AddButtonProps) => {

      return (
            <button
                  type="submit"
                  disabled={!isValid || isSubmitting || submitted || currencyIsInvalid}
                  className={`flex h-fit items-center gap-2 py-2 px-4 rounded-lg transition-colors
                                     ${isValid && !isSubmitting && !submitted && !currencyIsInvalid
                              ? "cursor-pointer text-white bg-green-500 hover:bg-green-700"
                              : "bg-green-200 text-slate-400 cursor-not-allowed opacity-40"}
                                      `}
            >
                  {text === "Agregar"
                        ? <RiAddFill size={16} />
                        : <GrUpdate size={16} />
                  }
                  {text}
            </button>
      )
}

export default AddButton