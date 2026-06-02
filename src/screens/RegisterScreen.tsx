// =============================================
// BLOCO 2: Tela de Cadastro
// Responsiva: text-xs sm:text-base, p-2 sm:p-6
// Integração Supabase: supabase.auth.signUp
// =============================================

import { useState } from 'react';
import { Eye, EyeOff, UserPlus, Mail, Lock, User as UserIcon } from 'lucide-react';
import Header from '../components/Header';
import { Screen, User } from '../types';
import supabase from '../lib/supabase';

interface RegisterScreenProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigate: (screen: Screen) => void;
  onSetUser: (user: User) => void;
}

export default function RegisterScreen({
  darkMode,
  onToggleTheme,
  onNavigate,
  onSetUser,
}: RegisterScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Preencha todos os campos.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: { data: { name: name.trim() } },
      });
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      if (data?.user) {
        const u = data.user;
        const profile: User = {
          id: u.id,
          name: name.trim(),
          email: u.email ?? '',
          bio: '',
        };

        // Tenta inserir na tabela profiles (se as policies permitirem)
        try {
          await supabase.from('profiles').insert({ id: u.id, name: name.trim(), bio: '' });
        } catch (e) {
          // ignore insertion errors (RLS, etc.)
          console.warn('[supabase] could not insert profile', e);
        }

        onSetUser(profile);
      }

      onNavigate('dashboard');
    } catch (err: any) {
      setError(err?.message ?? 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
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

          {/* Imagem de boas-vindas */}
          <div className="mb-4 sm:mb-6 rounded-xl overflow-hidden shadow-md">
            <img
              src="https://images.pexels.com/photos/7683847/pexels-photo-7683847.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="Estudantes colaborando com laptop e livros"
              className="w-full h-28 sm:h-44 lg:h-52 object-cover"
              loading="lazy"
            />
          </div>

          <div className="mb-4 sm:mb-6 text-center">
            <h1
              className="text-lg sm:text-2xl lg:text-3xl font-bold text-foreground"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Criar Conta
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Comece sua jornada de estudos hoje
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-lg">
            <form onSubmit={handleRegister} className="flex flex-col gap-3 sm:gap-4">

                {/* Campo Nome */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="name" className="text-xs sm:text-sm font-medium text-foreground">
                    Nome completo
                  </label>
                  <div className="relative">
                    <UserIcon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Seu nome"
                      autoComplete="name"
                      className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Campo E-mail */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="reg-email" className="text-xs sm:text-sm font-medium text-foreground">
                    E-mail
                  </label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      autoComplete="email"
                      className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Campo Senha */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="reg-password" className="text-xs sm:text-sm font-medium text-foreground">
                    Senha
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mín. 6 caracteres"
                      autoComplete="new-password"
                      className="w-full min-h-[44px] pl-9 pr-10 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {/* Campo Confirmar Senha */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="confirm-password" className="text-xs sm:text-sm font-medium text-foreground">
                    Confirmar senha
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    <input
                      id="confirm-password"
                      type={showConfirm ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repita a senha"
                      autoComplete="new-password"
                      className="w-full min-h-[44px] pl-9 pr-10 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      aria-label={showConfirm ? 'Ocultar confirmação' : 'Mostrar confirmação'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="bg-destructive/10 border border-destructive/30 rounded-lg px-3 py-2 text-xs sm:text-sm text-destructive text-center">
                    {error}
                  </div>
                )}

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
                      <UserPlus size={16} />
                      Cadastrar
                    </>
                  )}
                </button>

                <p className="text-center text-xs sm:text-sm text-muted-foreground">
                  Já tem conta?{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="text-primary font-semibold hover:underline focus:outline-none"
                  >
                    Faça Login
                  </button>
                </p>
              </form>
          </div>
        </div>
      </main>
    </div>
  );
}
