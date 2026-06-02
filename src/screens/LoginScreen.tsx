// =============================================
// BLOCO 1: Tela de Login — Porta de Entrada
// Responsiva: smartwatch (320px) → desktop
// Integração Supabase: supabase.auth.signInWithPassword
// =============================================

import { useState } from 'react';
import { Eye, EyeOff, LogIn, Mail, Lock } from 'lucide-react';
import Header from '../components/Header';
import { Screen, User } from '../types';
import supabase from '../lib/supabase';

interface LoginScreenProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigate: (screen: Screen) => void;
  onSetUser: (user: User) => void;
}

export default function LoginScreen({
  darkMode,
  onToggleTheme,
  onNavigate,
  onSetUser,
}: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Preencha e-mail e senha para continuar.');
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) {
        setError(error.message);
      } else if (data?.user) {
        const u = data.user;
        // tenta buscar profile na tabela profiles
        let profile: User = {
          id: u.id,
          name: (u.user_metadata as any)?.name ?? (u.email ?? '').split('@')[0],
          email: u.email ?? '',
          bio: '',
        };

        try {
          const { data: pData, error: pError } = await supabase.from('profiles').select('name,bio').eq('id', u.id).single();
          if (!pError && pData) {
            profile = { ...profile, name: pData.name ?? profile.name, bio: pData.bio ?? '' };
          }
        } catch (e) {
          console.warn('[supabase] could not fetch profile', e);
        }

        onSetUser(profile);
        onNavigate('dashboard');
      } else {
        setError('Falha ao autenticar.');
      }
    } catch (err: any) {
      setError(err?.message ?? 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header darkMode={darkMode} onToggleTheme={onToggleTheme} />

      {/* Container principal com padding adaptado para smartwatch */}
      <main className="flex-1 flex flex-col items-center justify-center p-3 sm:p-6 lg:p-10">
        <div className="w-full max-w-xs sm:max-w-sm lg:max-w-md">

          {/* Imagem de destaque — responsiva: menor em smartwatch */}
          <div className="mb-4 sm:mb-6 rounded-xl overflow-hidden shadow-md">
            <img
              src="https://images.pexels.com/photos/8199667/pexels-photo-8199667.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="Estudantes estudando juntos em biblioteca"
              className="w-full h-28 sm:h-44 lg:h-52 object-cover"
              loading="eager"
            />
          </div>

          {/* Título e subtítulo */}
          <div className="mb-4 sm:mb-6 text-center">
            <h1
              className="text-lg sm:text-2xl lg:text-3xl font-bold text-foreground"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Bem-vindo de volta!
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Faça login para continuar seus estudos
            </p>
          </div>

          {/* Card do formulário */}
          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-lg">
            <form onSubmit={handleLogin} className="flex flex-col gap-3 sm:gap-4">

              {/* Campo E-mail */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="email"
                  className="text-xs sm:text-sm font-medium text-foreground"
                >
                  E-mail ou usuário
                </label>
                <div className="relative">
                  <Mail
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                  />
                  {/* min-h-[44px] garante área de toque mínima para smartwatch */}
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    autoComplete="email"
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {/* Campo Senha com toggle show/hide */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="password"
                  className="text-xs sm:text-sm font-medium text-foreground"
                >
                  Senha
                </label>
                <div className="relative">
                  <Lock
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                  />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full min-h-[44px] pl-9 pr-10 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors min-h-[44px] min-w-[24px] flex items-center"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Link: Esqueceu a senha */}
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => onNavigate('forgot-password')}
                  className="text-xs sm:text-sm text-primary hover:underline focus:outline-none focus:underline"
                >
                  Esqueceu sua senha?
                </button>
              </div>

              {/* Mensagem de erro */}
              {error && (
                <div className="bg-destructive/10 border border-destructive/30 rounded-lg px-3 py-2 text-xs sm:text-sm text-destructive text-center">
                  {error}
                </div>
              )}

              {/* Botão Entrar */}
              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-primary text-primary-foreground text-xs sm:text-sm font-semibold rounded-lg px-4 py-2.5 hover:opacity-90 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
                style={{ boxShadow: 'var(--shadow-md)' }}
              >
                {loading ? (
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent" />
                ) : (
                  <>
                    <LogIn size={16} />
                    Entrar
                  </>
                )}
              </button>

              {/* Divisor */}
              <div className="flex items-center gap-2 my-1">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted-foreground">ou</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Link: Cadastro */}
              <p className="text-center text-xs sm:text-sm text-muted-foreground">
                Não tem conta?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('register')}
                  className="text-primary font-semibold hover:underline focus:outline-none focus:underline"
                >
                  Cadastre-se
                </button>
              </p>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
