import { RiAddFill } from "react-icons/ri"

type AddButtonProps = {
      isValidProduct: boolean,

};

const AddButton = ({ isValidProduct }: AddButtonProps) => {
      return (
            <button
                  type="submit"
                  disabled={isValidProduct}
                  className={`flex  h-fit  items-center gap-2 px-5 py-2 rounded-lg
                                     ${isValidProduct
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