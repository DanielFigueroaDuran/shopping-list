import { RiErrorWarningLine } from "react-icons/ri";

type ErrorMessageProps = {
      message?: string;
};

const ErrorMessage = ({ message }: ErrorMessageProps) => {
      if (!message) return null;

    return (
        <div className="h-5 mt-1 flex items-center overflow-hidden">
            {message && (
                <p className="flex items-center gap-1 text-xs
                    font-medium text-red-500 whitespace-nowrap">
                    <RiErrorWarningLine size={14} className="shrink-0" />
                    <span className="truncate">{message}</span>
                </p>
            )}
        </div>
    );
};

export default ErrorMessage;
