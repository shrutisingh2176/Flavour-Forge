interface ShinyButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const ShinyButton = ({
  children,
  className = "",
  onClick,
  disabled = false,
}: ShinyButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative
        overflow-hidden
        px-8
        py-4
        rounded-xl
        font-semibold
        text-white
        bg-linear-to-r
        from-green-700
        via-emerald-500
        to-lime-400
        shadow-lg
        hover:scale-105
        transition-all
        duration-300
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${className}
      `}
    >
      <span className="relative z-10">{children}</span>

      <span className="absolute inset-0 shine"></span>
    </button>
  );
};

export default ShinyButton;