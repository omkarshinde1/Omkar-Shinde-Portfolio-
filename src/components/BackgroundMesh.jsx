export default function BackgroundMesh() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-dennis-black">
      {/* Cyan Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent-cyan opacity-[0.08] blur-[120px] animate-pulse-slow"></div>
      
      {/* Purple Glow */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent-purple opacity-[0.08] blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      
      {/* Subtle Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] rounded-full bg-white opacity-[0.02] blur-[100px]"></div>
    </div>
  );
}