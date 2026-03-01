interface AdSlotProps {
  size?: "leaderboard" | "rectangle" | "banner" | "native";
  className?: string;
}

const adSizes = {
  leaderboard: { label: "728×90", className: "w-full max-w-[728px] h-[90px]" },
  rectangle: { label: "300×250", className: "w-[300px] h-[250px]" },
  banner: { label: "728×90", className: "w-full max-w-[728px] h-[90px]" },
  native: { label: "Native Ad", className: "w-full h-[100px]" },
};

export default function AdSlot({ size = "rectangle", className = "" }: AdSlotProps) {
  const { label, className: sizeClass } = adSizes[size];

  return (
    <div
      className={`flex items-center justify-center border border-dashed border-gray-300 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-800/50 ${sizeClass} ${className}`}
      aria-label="Advertisement"
    >
      <div className="text-center">
        <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Advertisement</p>
        <p className="text-xs text-gray-300 dark:text-slate-600">{label}</p>
      </div>
    </div>
  );
}
