import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  visible: boolean;
  onClick: () => void;
}

export function BackToTopButton({ visible, onClick }: BackToTopButtonProps) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back to top"
      className="fixed bottom-5 right-4 z-40 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#1B4332] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:bg-[#143326] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:right-6"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
      <span>Top</span>
    </button>
  );
}
