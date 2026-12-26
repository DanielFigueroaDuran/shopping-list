import { useProducts } from "@/hooks/useProducts"
import { RiDeleteBin6Line } from "react-icons/ri";

type ResetButtonProps = {
      setShowResetModal: React.Dispatch<React.SetStateAction<boolean>>;
};

const ResetButton = ({ setShowResetModal }: ResetButtonProps) => {
      const { state } = useProducts();
      return (
            <button
                  type='button'
                  disabled={state.products.length === 0}
                  className={`flex h-fit items-center gap-2 py-2 px-4 rounded-lg transition-colors
                        ${(state.products.length > 0)
                              ? "cursor-pointer text-white bg-red-500 hover:bg-red-700"
                              : "bg-red-200 text-slate-400 cursor-not-allowed opacity-40"
                        }
                                                            `}
                  onClick={() => setShowResetModal(true)}
            >
                  <RiDeleteBin6Line
                        className="w-5 h-5 text-white"
                  />
                  Eliminar
            </button>
      )
}

export default ResetButton