interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 text-center">
      <p className="text-red-600 font-medium">{message}</p>
    </div>
  );
};
