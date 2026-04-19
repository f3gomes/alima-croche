type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
};

export default function Button({
  children,
  onClick,
  className = "",
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`bg-pink-500 text-white px-6 py-3 rounded-2xl hover:bg-pink-600 transition ${className}`}
    >
      {children}
    </button>
  );
}
