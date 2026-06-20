import { Menu } from 'lucide-react';
import { Child } from '../services/api';

interface HeaderProps {
  onStartClick?: () => void;
  activeChild?: Child | null;
  onGoToDashboard?: () => void;
  currentView?: string;
  onGoToLanding?: () => void;
}

export function Header({ onStartClick, activeChild, onGoToDashboard, currentView, onGoToLanding }: HeaderProps) {
  return (
    <nav className="bg-surface-warm/90 backdrop-blur-md sticky top-0 shadow-sm z-50 w-full">
      <div className="flex justify-between items-center px-4 md:px-10 py-4 max-w-[1200px] mx-auto w-full">
        <div 
          className="font-display text-2xl font-bold text-primary cursor-pointer select-none" 
          onClick={onGoToLanding}
        >
          TumbuhKata
        </div>
        <div className="hidden md:flex space-x-8 items-center">
          {currentView === 'landing' ? (
            <>
              <a className="text-on-surface-variant hover:text-primary transition-colors font-medium text-sm" href="#features">Features</a>
              <a className="text-on-surface-variant hover:text-primary transition-colors font-medium text-sm" href="#pricing">Pricing</a>
              <a className="text-on-surface-variant hover:text-primary transition-colors font-medium text-sm" href="#how-it-works">How it Works</a>
              <a className="text-on-surface-variant hover:text-primary transition-colors font-medium text-sm" href="#faq">FAQ</a>
            </>
          ) : (
            <button 
              onClick={onGoToLanding} 
              className="text-on-surface-variant hover:text-primary transition-colors font-medium text-sm cursor-pointer"
            >
              Beranda Landing Page
            </button>
          )}

          {activeChild && currentView === 'landing' ? (
            <button 
              onClick={onGoToDashboard}
              className="bg-primary text-on-primary px-6 py-3 rounded-full font-bold hover:scale-95 transition-transform text-sm cursor-pointer"
            >
              Ke Dashboard ({activeChild.name})
            </button>
          ) : (
            currentView === 'landing' && (
              <button 
                onClick={onStartClick}
                className="bg-primary text-on-primary px-6 py-3 rounded-full font-bold hover:scale-95 transition-transform text-sm cursor-pointer"
              >
                Start Free Trial
              </button>
            )
          )}
        </div>
        <div className="md:hidden">
          <Menu className="text-primary w-8 h-8 cursor-pointer" />
        </div>
      </div>
    </nav>
  );
}

