"use client"

export function BaiSpinner() {
  return (
    <div className="relative w-8 h-8 flex items-center justify-center mr-8">
      {/* Bolinha grande (primeira) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#0033A0] rounded-full animate-bai-spin" />
      
      {/* Bolinhas menores */}
      <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#0033A0] rounded-full animate-bai-spin" style={{ animationDelay: '-0.5s' }} />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 bg-[#0033A0] rounded-full animate-bai-spin" style={{ animationDelay: '-1s' }} />
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-[#0033A0] rounded-full animate-bai-spin" style={{ animationDelay: '-1.5s' }} />

      <style jsx>{`
        @keyframes bai-spin {
          0% {
            transform: rotate(0deg) translateX(12px) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(12px) rotate(-360deg);
          }
        }
        
        .animate-bai-spin {
          animation: bai-spin 2s linear infinite;
        }
      `}</style>
    </div>
  )
}