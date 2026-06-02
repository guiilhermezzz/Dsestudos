// =============================================
// BLOCO 3: Tela de Esqueceu a Senha
// Responsiva: min-h-[44px] para área de toque, text-xs sm:text-sm
// Integração Supabase: supabase.auth.resetPasswordForEmail
// =============================================

import { useState } from 'react';
import { Mail, Send, ShieldCheck } from 'lucide-react';
import Header from '../components/Header';
import { Screen } from '../types';

interface ForgotPasswordScreenProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigate: (screen: Screen) => void;
}

export default function ForgotPasswordScreen({
  darkMode,
  onToggleTheme,
  onNavigate,
}: ForgotPasswordScreenProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Integração Supabase:
    // await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });

    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header
        darkMode={darkMode}
        onToggleTheme={onToggleTheme}
        showBack
        onBack={() => onNavigate('login')}
      />

      <main className="flex-1 flex flex-col items-center justify-center p-3 sm:p-6 lg:p-10">
        <div className="w-full max-w-xs sm:max-w-sm lg:max-w-md">

          {/* Imagem ilustrativa de recuperação de acesso */}
          <div className="mb-4 sm:mb-6 rounded-xl overflow-hidden shadow-md">
            <img
              src="https://images.pexels.com/photos/1990764/pexels-photo-1990764.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="Recuperação de acesso e segurança"
              className="w-full h-28 sm:h-44 lg:h-52 object-cover"
              loading="lazy"
            />
          </div>

          <div className="mb-4 sm:mb-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 mb-3">
              <ShieldCheck size={24} className="text-primary" />
            </div>
            <h1
              className="text-lg sm:text-2xl font-bold text-foreground"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Recuperar Acesso
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Enviaremos um link de redefinição para o seu e-mail
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-lg">
            {sent ? (
              /* Feedback simulado após envio */
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail size={28} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-semibold text-foreground">
                    Verificação enviada!
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Se o e-mail existir em nossa base, enviamos um link de recuperação. Verifique sua caixa de entrada e spam.
                  </p>
                </div>
                <div className="w-full bg-accent/50 border border-accent rounded-lg px-3 py-2">
                  <p className="text-xs text-accent-foreground font-medium">
                    💡 O link expira em 24 horas.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('login')}
                  className="w-full min-h-[44px] bg-primary text-primary-foreground text-xs sm:text-sm font-semibold rounded-lg px-4 py-2.5 hover:opacity-90 active:scale-95 transition-all shadow-md"
                >
                  Voltar para o Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="forgot-email" className="text-xs sm:text-sm font-medium text-foreground">
                    E-mail cadastrado
                  </label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    {/* Ajustado para smartwatch com min-h-[44px] */}
                    <input
                      id="forgot-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      autoComplete="email"
                      required
                      className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || !email}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-primary text-primary-foreground text-xs sm:text-sm font-semibold rounded-lg px-4 py-2.5 hover:opacity-90 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
                  style={{ boxShadow: 'var(--shadow-md)' }}
                >
                  {loading ? (
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent" />
                  ) : (
                    <>
                      <Send size={15} />
                      Enviar verificação por e-mail
                    </>
                  )}
                </button>

                <p className="text-center text-xs sm:text-sm text-muted-foreground">
                  Lembrou a senha?{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="text-primary font-semibold hover:underline"
                  >
                    Voltar ao login
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
