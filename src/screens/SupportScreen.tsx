// =============================================
// BLOCO 6: Tela de Suporte e Feedback
// Avaliação por estrelas interativa (1-5)
// Responsiva: min-h-[44px], text-xs sm:text-sm
// SEGURANÇA: e-mail de destino NÃO aparece no front-end
// A requisição é enviada ao backend (Node.js/Vercel API Route)
// =============================================

import { useState } from 'react';
import { Star, Send, CheckCircle, MessageSquare } from 'lucide-react';
import Header from '../components/Header';
import { Screen } from '../types';

// REGRA DE SEGURANÇA: O e-mail de destino NUNCA aparece no JSX do front-end.
// A variável de ambiente aponta para a API Route do backend que encaminha o e-mail.
// Em produção, defina VITE_SUPPORT_API no painel do seu host (Vercel, Netlify, etc.)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const API_ENDPOINT: string = (import.meta as any).env?.VITE_SUPPORT_API ?? '/api/support'; // Envia para e-mail oculto no backend

interface SupportScreenProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigate: (screen: Screen) => void;
  userEmail: string;
}

export default function SupportScreen({
  darkMode,
  onToggleTheme,
  onNavigate,
  userEmail,
}: SupportScreenProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const ratingLabels: Record<number, string> = {
    1: 'Muito ruim 😞',
    2: 'Ruim 😕',
    3: 'Regular 😐',
    4: 'Bom 😊',
    5: 'Excelente! 🤩',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (rating === 0) {
      setError('Selecione uma avaliação de 1 a 5 estrelas.');
      return;
    }

    setLoading(true);

    try {
      // Requisição simulada para a API Node.js/Vercel
      // O backend (API_ENDPOINT) é responsável por enviar o e-mail para o endereço configurado
      // sem expor o destinatário no código front-end.
      //
      // Exemplo de implementação real (Node.js/Vercel API Route em /api/support.js):
      // const nodemailer = require('nodemailer');
      // transporter.sendMail({ to: process.env.SUPPORT_EMAIL, subject: 'Feedback', ... });
      //
      const payload = {
        rating,
        comment,
        userEmail,
        timestamp: new Date().toISOString(),
      };

      console.log('[DSestudos] Enviando feedback para:', API_ENDPOINT, payload);

      // Simulação de fetch real:
      // const response = await fetch(API_ENDPOINT, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payload),
      // });
      // if (!response.ok) throw new Error('Erro no servidor');

      await new Promise((r) => setTimeout(r, 1000));
      setSent(true);
    } catch {
      setError('Ocorreu um erro. Tente novamente em instantes.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setRating(0);
    setHoveredRating(0);
    setComment('');
    setSent(false);
    setError('');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header
        darkMode={darkMode}
        onToggleTheme={onToggleTheme}
        showBack
        onBack={() => onNavigate('profile')}
      />

      <main className="flex-1 flex flex-col items-center p-3 sm:p-6 lg:p-10">
        <div className="w-full max-w-xs sm:max-w-sm lg:max-w-lg">

          {/* Imagem ilustrativa de suporte */}
          <div className="mb-4 sm:mb-6 rounded-xl overflow-hidden shadow-md">
            <img
              src="https://images.pexels.com/photos/7709297/pexels-photo-7709297.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="Equipe de suporte ao cliente trabalhando"
              className="w-full h-28 sm:h-44 lg:h-52 object-cover"
              loading="lazy"
            />
          </div>

          <div className="mb-4 sm:mb-5 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
              <MessageSquare size={22} className="text-primary" />
            </div>
            <h1
              className="text-lg sm:text-2xl font-bold text-foreground"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Suporte & Feedback
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Sua opinião nos ajuda a melhorar a plataforma
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-lg">
            {sent ? (
              /* Confirmação de envio */
              <div className="flex flex-col items-center gap-4 py-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle size={32} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-semibold text-foreground">
                    Feedback enviado! 🎉
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Obrigado pela sua avaliação. Analisaremos sua mensagem em breve.
                  </p>
                </div>
                {/* Exibe a avaliação enviada */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={22}
                      className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-border'}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Sua avaliação: <strong className="text-primary">{ratingLabels[rating]}</strong>
                </p>
                <div className="flex flex-col sm:flex-row gap-2 w-full">
                  <button
                    onClick={handleReset}
                    className="flex-1 min-h-[44px] border border-border text-xs sm:text-sm font-medium rounded-lg text-foreground hover:bg-secondary transition-colors"
                  >
                    Enviar outro feedback
                  </button>
                  <button
                    onClick={() => onNavigate('dashboard')}
                    className="flex-1 min-h-[44px] bg-primary text-primary-foreground text-xs sm:text-sm font-semibold rounded-lg hover:opacity-90 active:scale-95 transition-all"
                  >
                    Ir ao Dashboard
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">

                {/* Componente de estrelas interativo */}
                <div className="flex flex-col gap-2 items-center">
                  <label className="text-xs sm:text-sm font-medium text-foreground self-start">
                    Como você avalia o DSestudos?
                  </label>

                  {/* Estrelas — min-h-[44px] para área de toque adequada */}
                  <div
                    className="flex items-center gap-1 sm:gap-2 py-2"
                    role="group"
                    aria-label="Avaliação de 1 a 5 estrelas"
                  >
                    {Array.from({ length: 5 }).map((_, i) => {
                      const starValue = i + 1;
                      const isActive = starValue <= (hoveredRating || rating);
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setRating(starValue)}
                          onMouseEnter={() => setHoveredRating(starValue)}
                          onMouseLeave={() => setHoveredRating(0)}
                          aria-label={`${starValue} estrela${starValue > 1 ? 's' : ''}`}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
                        >
                          <Star
                            size={28}
                            className={`transition-colors duration-150 ${
                              isActive
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-border hover:text-yellow-300'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Label da avaliação */}
                  <div className="h-5">
                    {(hoveredRating || rating) > 0 && (
                      <p className="text-xs sm:text-sm font-medium text-primary animate-pulse">
                        {ratingLabels[hoveredRating || rating]}
                      </p>
                    )}
                  </div>
                </div>

                {/* Campo de comentário */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="feedback-comment" className="text-xs sm:text-sm font-medium text-foreground">
                    Comentário ou Feedback
                  </label>
                  <textarea
                    id="feedback-comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Descreva sua experiência, sugestões ou problemas encontrados..."
                    rows={4}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors resize-none"
                  />
                  <p className="text-xs text-muted-foreground text-right">
                    {comment.length}/500
                  </p>
                </div>

                {/* Informação de segurança */}
                <div className="bg-accent/40 border border-accent rounded-lg px-3 py-2 flex items-start gap-2">
                  <span className="text-accent-foreground text-base leading-none mt-0.5">🔒</span>
                  <p className="text-xs text-accent-foreground">
                    Seus dados são enviados de forma segura. O e-mail de destino é gerenciado exclusivamente pelo backend.
                  </p>
                </div>

                {/* Erro */}
                {error && (
                  <div className="bg-destructive/10 border border-destructive/30 rounded-lg px-3 py-2 text-xs sm:text-sm text-destructive text-center">
                    {error}
                  </div>
                )}

                {/* Botão Enviar */}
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
                      <Send size={15} />
                      Enviar Feedback
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
