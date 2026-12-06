import { RiDeleteBin6Line } from "react-icons/ri";
import minus from "../assets/heroicons-outline_minus-sm.png"
import plus from "../assets/heroicons-outline_plus-sm.png"

type CounterProps = {
      quantity: number;
      onChange: (quantity: number) => void;
      setProductToDelete: () => void;
};

const Counter = ({ quantity, onChange, setProductToDelete }: CounterProps) => {

      const handleSubtract = () => {
            // onChange(Math.max(1, quantity - 1));
            if (quantity > 1) {

                  onChange(quantity - 1);
            } else {
                  setProductToDelete()
            }
      };

      const handleAdd = () => {
            onChange(quantity + 1);
      };

      return (

            <div className="flex justify-center items-center gap-2 p-1">
                  <button
                        className="flex items-center w-4 h-4 cursor-pointer"
                        onClick={handleSubtract}
                  >
                        {quantity === 1
                              ? <RiDeleteBin6Line
                                    className="cursor-pointer w-5 h-5 text-red-500 hover:text-red-600 transition-colors"
                              />
                              : <img src={minus} alt="Minus" />
                        }
                  </button>
                  <span>
                        <p className='w-6 h-5 text-[#2a5b45] bg-[#2a5b451a] text-center rounded-full'>{quantity}</p>
                  </span>
                  <button
                        className="flex items-center w-4 h-4 cursor-pointer "
                        onClick={handleAdd}
                  >
                        <img src={plus} alt="Plus" />
                  </button>
            </div>
      )
}

export default Counter