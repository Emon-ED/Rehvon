export default function Loader({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative">
        <div className="w-12 h-12 border-2 border-luxury-light rounded-full" />
        <div className="absolute top-0 left-0 w-12 h-12 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  );
}
