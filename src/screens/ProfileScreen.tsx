// =============================================
// BLOCO 5: Tela de Perfil do Usuário
// Responsiva: p-2 sm:p-6, text-xs sm:text-sm
// Integração Supabase: supabase.from('profiles').update(...)
// =============================================

import { useState } from 'react';
import { Eye, EyeOff, Save, Mail, User, Lock, FileText, MessageSquare, Camera } from 'lucide-react';
import Header from '../components/Header';
import { Screen, User as UserType } from '../types';

interface ProfileScreenProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigate: (screen: Screen) => void;
  user: UserType;
  onUpdateUser: (user: UserType) => void;
}

export default function ProfileScreen({
  darkMode,
  onToggleTheme,
  onNavigate,
  user,
  onUpdateUser,
}: ProfileScreenProps) {
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    // Integração Supabase:
    // await supabase.from('profiles').update({ name, bio }).eq('id', user.id);
    // if (password) await supabase.auth.updateUser({ password });

    await new Promise((r) => setTimeout(r, 900));
    onUpdateUser({ ...user, name: name.trim(), bio: bio.trim() });
    setSuccess(true);
    setPassword('');
    setLoading(false);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header
        darkMode={darkMode}
        onToggleTheme={onToggleTheme}
        showBack
        onBack={() => onNavigate('dashboard')}
      />

      <main className="flex-1 flex flex-col items-center p-3 sm:p-6 lg:p-10">
        <div className="w-full max-w-xs sm:max-w-sm lg:max-w-lg">

          {/* Imagem de capa / Avatar */}
          <div className="relative mb-6">
            {/* Capa */}
            <div className="rounded-xl overflow-hidden shadow-md h-28 sm:h-40">
              <img
                src="https://images.pexels.com/photos/9158776/pexels-photo-9158776.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="Imagem de capa do perfil"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/40 rounded-xl" />
            </div>

            {/* Avatar flutuante */}
            <div className="absolute -bottom-6 left-4 sm:left-6">
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary border-4 border-card flex items-center justify-center shadow-lg">
                  <span className="text-primary-foreground text-2xl sm:text-3xl font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                {/* Botão de câmera */}
                <button
                  className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-card border border-border flex items-center justify-center shadow hover:bg-secondary transition-colors"
                  aria-label="Alterar foto de perfil"
                  onClick={() => alert('Funcionalidade de upload de foto em desenvolvimento.')}
                >
                  <Camera size={13} className="text-primary" />
                </button>
              </div>
            </div>
          </div>

          {/* Título */}
          <div className="mt-8 mb-4 sm:mb-5">
            <h1
              className="text-lg sm:text-2xl font-bold text-foreground"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Meu Perfil
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Gerencie suas informações pessoais
            </p>
          </div>

          {/* Card do formulário */}
          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-lg">
            <form onSubmit={handleSave} className="flex flex-col gap-3 sm:gap-4">

              {/* Campo Nome */}
              <div className="flex flex-col gap-1">
                <label htmlFor="profile-name" className="text-xs sm:text-sm font-medium text-foreground">
                  Nome
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <input
                    id="profile-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
                  />
                </div>
              </div>

              {/* Campo E-mail (read-only) */}
              <div className="flex flex-col gap-1">
                <label htmlFor="profile-email" className="text-xs sm:text-sm font-medium text-foreground flex items-center gap-2">
                  E-mail
                  <span className="text-xs text-muted-foreground font-normal bg-muted px-2 py-0.5 rounded-full">
                    Válido até o momento
                  </span>
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <input
                    id="profile-email"
                    type="email"
                    value={user.email}
                    readOnly
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs sm:text-sm bg-muted border border-border rounded-lg text-muted-foreground cursor-not-allowed"
                  />
                </div>
                <p className="text-xs text-muted-foreground pl-1">
                  Para alterar o e-mail, entre em contato com o suporte.
                </p>
              </div>

              {/* Campo Senha (para modificar) */}
              <div className="flex flex-col gap-1">
                <label htmlFor="profile-password" className="text-xs sm:text-sm font-medium text-foreground">
                  Nova Senha <span className="text-muted-foreground font-normal">(opcional)</span>
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <input
                    id="profile-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Deixe em branco para não alterar"
                    autoComplete="new-password"
                    className="w-full min-h-[44px] pl-9 pr-10 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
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

              {/* Campo Bio */}
              <div className="flex flex-col gap-1">
                <label htmlFor="profile-bio" className="text-xs sm:text-sm font-medium text-foreground">
                  Bio
                </label>
                <div className="relative">
                  <FileText size={15} className="absolute left-3 top-3 text-muted-foreground pointer-events-none" />
                  {/* textarea ajustado para smartwatch: pl-9 text-xs */}
                  <textarea
                    id="profile-bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Conte um pouco sobre você..."
                    rows={3}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Feedback de sucesso */}
              {success && (
                <div className="bg-green-100 dark:bg-green-900/20 border border-green-300 dark:border-green-700 rounded-lg px-3 py-2 text-xs sm:text-sm text-green-700 dark:text-green-400 text-center">
                  ✅ Alterações salvas com sucesso!
                </div>
              )}

              {/* Botão Salvar */}
              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-primary text-primary-foreground text-xs sm:text-sm font-semibold rounded-lg px-4 py-2.5 hover:opacity-90 active:scale-95 transition-all disabled:opacity-60 shadow-md"
                style={{ boxShadow: 'var(--shadow-md)' }}
              >
                {loading ? (
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent" />
                ) : (
                  <>
                    <Save size={15} />
                    Salvar Alterações
                  </>
                )}
              </button>

              {/* Botão Suporte e Feedback */}
              <button
                type="button"
                onClick={() => onNavigate('support')}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 border border-border text-xs sm:text-sm font-medium text-foreground rounded-lg px-4 py-2.5 hover:bg-secondary transition-colors"
              >
                <MessageSquare size={15} className="text-primary" />
                Suporte e Feedback
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
