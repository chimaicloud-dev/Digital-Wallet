export function Spinner({ color = "primary", size = "md", className = "" }: { color?: "primary" | "blue" | "white", size?: "sm" | "md" | "lg", className?: string }) {
  const colorClass = 
    color === "primary" ? "border-primary border-t-transparent" : 
    color === "white" ? "border-white border-t-transparent/30" :
    "border-blue-500 border-t-transparent";
  
  const sizeClass = 
    size === "sm" ? "w-4 h-4 border-2" : 
    size === "md" ? "w-8 h-8 border-[3px]" : 
    "w-12 h-12 border-4";
    
  return (
    <div className={`rounded-full animate-spin ${colorClass} ${sizeClass} ${className}`} />
  );
}
