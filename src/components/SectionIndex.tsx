export function SectionIndex({
  active = 1,
  className = "",
}: {
  active?: number;
  className?: string;
}) {
  const indices = [
    { num: "01", label: "Ecosystem" },
    { num: "02", label: "Curriculum" },
    { num: "03", label: "Domains" },
    { num: "04", label: "Partnership" },
  ];

  return (
    <div className={`hidden xl:flex items-center gap-6 font-mono text-[0.72rem] text-[#6A625C] ${className}`}>
      {indices.map((item, idx) => {
        const isActive = idx + 1 === active;
        return (
          <div key={item.num} className="flex items-center gap-2">
            <span
              className={`transition-colors font-semibold ${
                isActive ? "text-[#F45A0A]" : "text-[#6A625C]"
              }`}
            >
              {item.num}
            </span>
            <span className={isActive ? "text-[#2B1810]" : "text-[#6A625C]"}>
              {item.label}
            </span>
            {idx < indices.length - 1 && (
              <span className="text-[#2B1810/20] ml-3">/</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
