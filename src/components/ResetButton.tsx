import { useProducts } from "@/hooks/useProducts"

type ResetButtonProps = {
      setShowResetModal: React.Dispatch<React.SetStateAction<boolean>>;
};

const ResetButton = ({ setShowResetModal }: ResetButtonProps) => {
      const { state } = useProducts();
      return (
            <button
                  type='button'
                  disabled={state.products.length === 0}
                  className={`px-4 py-2 rounded-lg
                        ${(state.products.length > 0)
                              ? "cursor-pointer text-white bg-red-500 hover:bg-red-700"
                              : "bg-red-200 text-slate-400 cursor-not-allowed opacity-40"
                        }
                                                            `}
                  onClick={() => setShowResetModal(true)}
            >
                  Limpiar Lista
            </button>
      )
}

export default ResetButton