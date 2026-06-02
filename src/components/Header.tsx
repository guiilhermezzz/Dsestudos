// =============================================
// Componente Header reutilizável
// Responsivo: ajustado com text-xs sm:text-base para smartwatches
// =============================================

import { BookOpen, Sun, Moon, ArrowLeft, Menu } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  showBack?: boolean;
  onBack?: () => void;
  showMenu?: boolean;
  onMenuClick?: () => void;
}

export default function Header({
  darkMode,
  onToggleTheme,
  showBack = false,
  onBack,
  showMenu = false,
  onMenuClick,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-3 sm:px-6 py-2 sm:py-4 border-b border-border bg-card shadow-sm sticky top-0 z-30">
      {/* Lado esquerdo: botão voltar ou menu hambúrguer */}
      <div className="flex items-center gap-2 sm:gap-3">
        {showBack && (
          <button
            onClick={onBack}
            aria-label="Voltar"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
        )}
        {showMenu && (
          <button
            onClick={onMenuClick}
            aria-label="Abrir menu"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
          >
            <Menu size={18} />
          </button>
        )}
        {/* Logo: ícone + nome da aplicação */}
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="bg-primary rounded-lg p-1 sm:p-1.5 flex items-center justify-center shadow-sm">
            <BookOpen size={16} className="text-primary-foreground" />
          </div>
          <span
            className="font-bold text-sm sm:text-xl text-foreground tracking-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            DSestudos
          </span>
        </div>
      </div>

      {/* Lado direito: toggle de tema Sol/Lua */}
      <button
        onClick={onToggleTheme}
        aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-border bg-secondary hover:bg-accent hover:border-primary transition-colors"
      >
        {/* Ajustado para smartwatch com ícone pequeno */}
        {darkMode ? (
          <Sun size={16} className="text-muted-foreground" />
        ) : (
          <Moon size={16} className="text-muted-foreground" />
        )}
      </button>
    </header>
  );
}
