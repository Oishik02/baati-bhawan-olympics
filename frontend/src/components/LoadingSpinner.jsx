export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-[rgba(255,107,0,0.15)]" />
        <div
          className="absolute inset-0 rounded-full border-2 border-t-[#FF6B00] border-r-transparent border-b-transparent border-l-transparent animate-spin"
        />
        <div className="absolute inset-3 rounded-full border-2 border-t-transparent border-r-[#FFB300] border-b-transparent border-l-transparent animate-spin"
          style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}
        />
      </div>
      <p className="text-slate-400 text-sm font-rajdhani tracking-wider">{text}</p>
    </div>
  )
}
