// =============================================
// BLOCO 4: Tela Dashboard (Pós-Login)
// CRUD completo de matérias e tópicos
// Responsiva: smartwatch → desktop
// =============================================

import { useState, useRef, useEffect } from 'react';
import {
  Plus, X, ChevronDown, BookOpen, Pencil, Trash2,
  CheckSquare, Square, ArrowUpAZ, ArrowDownAZ,
  Clock, SortAsc, User, LogOut, LayoutDashboard, MessageSquare
} from 'lucide-react';
import Header from '../components/Header';
import { Subject, Topic, SortOption, Screen, User as UserType } from '../types';

interface DashboardScreenProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
  user: UserType;
}

// Dados mockados iniciais
const INITIAL_SUBJECTS: Subject[] = [
  {
    id: '1',
    name: 'Matemática',
    difficulty: 'hard',
    description: 'Cálculo, álgebra e geometria.',
    topics: [
      { id: 't1', title: 'Derivadas', done: true, createdAt: new Date('2024-01-10') },
      { id: 't2', title: 'Integrais', done: false, createdAt: new Date('2024-01-15') },
    ],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Programação Web',
    difficulty: 'medium',
    description: 'HTML, CSS, JavaScript e React.',
    topics: [
      { id: 't3', title: 'React Hooks', done: true, createdAt: new Date('2024-02-01') },
      { id: 't4', title: 'TypeScript', done: false, createdAt: new Date('2024-02-10') },
      { id: 't5', title: 'Tailwind CSS', done: false, createdAt: new Date('2024-02-15') },
    ],
    createdAt: new Date('2024-02-01'),
  },
  {
    id: '3',
    name: 'Banco de Dados',
    difficulty: 'easy',
    description: 'SQL, NoSQL e modelagem de dados.',
    topics: [],
    createdAt: new Date('2024-03-01'),
  },
];

const difficultyConfig = {
  easy: { label: 'Fácil', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  medium: { label: 'Médio', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  hard: { label: 'Difícil', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
};

export default function DashboardScreen({
  darkMode,
  onToggleTheme,
  onNavigate,
  onLogout,
  user,
}: DashboardScreenProps) {
  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  // Modal: Nova matéria
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectDiff, setNewSubjectDiff] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [newSubjectDesc, setNewSubjectDesc] = useState('');

  // Modal: Tópicos (CRUD)
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [editingTopicId, setEditingTopicId] = useState<string | null>(null);
  const [editingTopicTitle, setEditingTopicTitle] = useState('');

  const sortMenuRef = useRef<HTMLDivElement>(null);

  // Fechar menus ao clicar fora
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(e.target as Node)) {
        setShowSortMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Ordenação das matérias
  const sortedSubjects = [...subjects].sort((a, b) => {
    if (sortBy === 'az') return a.name.localeCompare(b.name);
    if (sortBy === 'za') return b.name.localeCompare(a.name);
    if (sortBy === 'oldest') return a.createdAt.getTime() - b.createdAt.getTime();
    return b.createdAt.getTime() - a.createdAt.getTime(); // newest
  });

  // Criar nova matéria
  const handleAddSubject = () => {
    if (!newSubjectName.trim()) return;
    const newSubject: Subject = {
      id: Date.now().toString(),
      name: newSubjectName.trim(),
      difficulty: newSubjectDiff,
      description: newSubjectDesc.trim(),
      topics: [],
      createdAt: new Date(),
    };
    // Integração Supabase: await supabase.from('subjects').insert(newSubject)
    setSubjects((prev) => [newSubject, ...prev]);
    setNewSubjectName('');
    setNewSubjectDiff('medium');
    setNewSubjectDesc('');
    setShowSubjectModal(false);
  };

  // Excluir matéria
  const handleDeleteSubject = (id: string) => {
    // Integração Supabase: await supabase.from('subjects').delete().eq('id', id)
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };

  // Adicionar tópico
  const handleAddTopic = () => {
    if (!newTopicTitle.trim() || !selectedSubject) return;
    const newTopic: Topic = {
      id: Date.now().toString(),
      title: newTopicTitle.trim(),
      done: false,
      createdAt: new Date(),
    };
    // Integração Supabase: await supabase.from('topics').insert({ ...newTopic, subject_id: selectedSubject.id })
    const updated = subjects.map((s) =>
      s.id === selectedSubject.id ? { ...s, topics: [...s.topics, newTopic] } : s
    );
    setSubjects(updated);
    setSelectedSubject((prev) => prev ? { ...prev, topics: [...prev.topics, newTopic] } : prev);
    setNewTopicTitle('');
  };

  // Toggle tópico concluído
  const handleToggleTopic = (topicId: string) => {
    if (!selectedSubject) return;
    const updated = subjects.map((s) =>
      s.id === selectedSubject.id
        ? { ...s, topics: s.topics.map((t) => t.id === topicId ? { ...t, done: !t.done } : t) }
        : s
    );
    setSubjects(updated);
    const updatedSubject = updated.find((s) => s.id === selectedSubject.id)!;
    setSelectedSubject(updatedSubject);
  };

  // Salvar edição de tópico
  const handleSaveTopic = (topicId: string) => {
    if (!editingTopicTitle.trim() || !selectedSubject) return;
    const updated = subjects.map((s) =>
      s.id === selectedSubject.id
        ? { ...s, topics: s.topics.map((t) => t.id === topicId ? { ...t, title: editingTopicTitle.trim() } : t) }
        : s
    );
    setSubjects(updated);
    const updatedSubject = updated.find((s) => s.id === selectedSubject.id)!;
    setSelectedSubject(updatedSubject);
    setEditingTopicId(null);
    setEditingTopicTitle('');
  };

  // Excluir tópico
  const handleDeleteTopic = (topicId: string) => {
    if (!selectedSubject) return;
    const updated = subjects.map((s) =>
      s.id === selectedSubject.id
        ? { ...s, topics: s.topics.filter((t) => t.id !== topicId) }
        : s
    );
    setSubjects(updated);
    const updatedSubject = updated.find((s) => s.id === selectedSubject.id)!;
    setSelectedSubject(updatedSubject);
  };

  const sortLabels: Record<SortOption, { label: string; icon: React.ReactNode }> = {
    az: { label: 'A → Z', icon: <ArrowUpAZ size={14} /> },
    za: { label: 'Z → A', icon: <ArrowDownAZ size={14} /> },
    newest: { label: 'Mais recentes', icon: <Clock size={14} /> },
    oldest: { label: 'Mais antigos', icon: <SortAsc size={14} /> },
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header
        darkMode={darkMode}
        onToggleTheme={onToggleTheme}
        showMenu
        onMenuClick={() => setShowSidebar(true)}
      />

      {/* Sidebar / Drawer — overlay responsivo */}
      {showSidebar && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowSidebar(false)}
          />
          {/* Drawer */}
          <aside className="relative z-10 w-64 sm:w-72 bg-card border-r border-border shadow-xl flex flex-col h-full">
            <div className="flex items-center justify-between px-4 py-4 border-b border-border">
              <span className="font-bold text-sm sm:text-base text-foreground" style={{ fontFamily: 'var(--font-serif)' }}>
                Menu
              </span>
              <button
                onClick={() => setShowSidebar(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Avatar do usuário */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              </div>
            </div>

            {/* Navegação do menu */}
            <nav className="flex-1 p-3 flex flex-col gap-1">
              <button
                onClick={() => setShowSidebar(false)}
                className="flex items-center gap-3 min-h-[44px] px-3 rounded-lg text-xs sm:text-sm font-medium text-foreground bg-secondary border border-border transition-colors"
              >
                <LayoutDashboard size={16} className="text-primary flex-shrink-0" />
                Dashboard
              </button>
              <button
                onClick={() => { setShowSidebar(false); onNavigate('profile'); }}
                className="flex items-center gap-3 min-h-[44px] px-3 rounded-lg text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <User size={16} className="flex-shrink-0" />
                Meu Perfil
              </button>
              <button
                onClick={() => { setShowSidebar(false); onNavigate('support'); }}
                className="flex items-center gap-3 min-h-[44px] px-3 rounded-lg text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <MessageSquare size={16} className="flex-shrink-0" />
                Suporte e Feedback
              </button>
            </nav>

            {/* Logout */}
            <div className="p-3 border-t border-border">
              <button
                onClick={onLogout}
                className="flex items-center gap-3 min-h-[44px] w-full px-3 rounded-lg text-xs sm:text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
              >
                <LogOut size={16} className="flex-shrink-0" />
                Sair
              </button>
            </div>
          </aside>
        </div>
      )}

      <main className="flex-1 flex flex-col p-3 sm:p-6 lg:p-8 max-w-5xl mx-auto w-full">

        {/* Imagem + Boas-vindas */}
        <div className="mb-4 sm:mb-6 rounded-xl overflow-hidden relative shadow-md">
          <img
            src="https://images.pexels.com/photos/16420473/pexels-photo-16420473.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
            alt="Estudantes em biblioteca com laptops"
            className="w-full h-24 sm:h-40 lg:h-48 object-cover"
            loading="lazy"
          />
          {/* Overlay com saudação */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-transparent flex items-center px-4 sm:px-6">
            <div>
              <p className="text-white text-xs sm:text-sm font-medium opacity-90">Bem-vindo de volta,</p>
              <h2 className="text-white text-base sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-serif)' }}>
                {user.name} 👋
              </h2>
            </div>
          </div>
        </div>

        {/* Barra de ações: Ordenação + Botão Nova Matéria */}
        <div className="flex items-center justify-between mb-4 sm:mb-5 gap-2">
          <h3 className="text-sm sm:text-lg font-bold text-foreground">
            Minhas Matérias
            <span className="ml-2 text-xs sm:text-sm font-normal text-muted-foreground">
              ({subjects.length})
            </span>
          </h3>

          <div className="flex items-center gap-2">
            {/* Dropdown de ordenação */}
            <div className="relative" ref={sortMenuRef}>
              <button
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="flex items-center gap-1 min-h-[36px] sm:min-h-[40px] px-2 sm:px-3 text-xs sm:text-sm border border-border rounded-lg bg-card text-foreground hover:bg-secondary transition-colors"
              >
                {sortLabels[sortBy].icon}
                <span className="hidden sm:inline">{sortLabels[sortBy].label}</span>
                <ChevronDown size={13} />
              </button>
              {showSortMenu && (
                <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-lg z-20 min-w-[140px] overflow-hidden">
                  {(Object.keys(sortLabels) as SortOption[]).map((key) => (
                    <button
                      key={key}
                      onClick={() => { setSortBy(key); setShowSortMenu(false); }}
                      className={`flex items-center gap-2 w-full px-3 py-2 text-xs sm:text-sm text-left transition-colors ${
                        sortBy === key
                          ? 'bg-primary/10 text-primary font-semibold'
                          : 'text-foreground hover:bg-secondary'
                      }`}
                    >
                      {sortLabels[key].icon}
                      {sortLabels[key].label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Botão Nova Matéria (FAB em mobile) */}
            <button
              onClick={() => setShowSubjectModal(true)}
              className="flex items-center gap-1 min-h-[36px] sm:min-h-[40px] px-2 sm:px-4 text-xs sm:text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:opacity-90 active:scale-95 transition-all shadow-md"
              style={{ boxShadow: 'var(--shadow-md)' }}
            >
              <Plus size={16} />
              <span className="hidden sm:inline">Nova Matéria</span>
            </button>
          </div>
        </div>

        {/* Lista de Matérias (Cards) */}
        {sortedSubjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
            <BookOpen size={40} className="text-muted-foreground opacity-50" />
            <p className="text-sm text-muted-foreground">Nenhuma matéria cadastrada ainda.</p>
            <button
              onClick={() => setShowSubjectModal(true)}
              className="text-xs sm:text-sm text-primary font-semibold hover:underline"
            >
              + Criar primeira matéria
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {sortedSubjects.map((subject) => {
              const done = subject.topics.filter((t) => t.done).length;
              const total = subject.topics.length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              const diff = difficultyConfig[subject.difficulty];

              return (
                <div
                  key={subject.id}
                  onClick={() => setSelectedSubject(subject)}
                  className="bg-card border border-border rounded-xl p-3 sm:p-4 shadow-sm hover:shadow-md hover:border-primary/50 cursor-pointer transition-all group"
                >
                  {/* Cabeçalho do card */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <BookOpen size={14} className="text-primary" />
                      </div>
                      <h4 className="text-xs sm:text-sm font-semibold text-foreground truncate">
                        {subject.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDeleteSubject(subject.id); }}
                        className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors opacity-0 group-hover:opacity-100"
                        aria-label="Excluir matéria"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Badge dificuldade */}
                  <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-2 ${diff.color}`}>
                    {diff.label}
                  </span>

                  {/* Descrição */}
                  {subject.description && (
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                      {subject.description}
                    </p>
                  )}

                  {/* Progresso */}
                  <div className="mt-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">{done}/{total} tópicos</span>
                      <span className="text-xs font-semibold text-primary">{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* FAB flutuante em mobile */}
      <button
        onClick={() => setShowSubjectModal(true)}
        className="sm:hidden fixed bottom-5 right-5 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:opacity-90 active:scale-95 transition-all z-20"
        aria-label="Nova matéria"
        style={{ boxShadow: 'var(--shadow-lg)' }}
      >
        <Plus size={22} />
      </button>

      {/* Modal: Nova Matéria */}
      {showSubjectModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowSubjectModal(false)} />
          <div className="relative z-10 bg-card border border-border rounded-xl p-4 sm:p-6 w-full max-w-xs sm:max-w-md shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm sm:text-base font-bold text-foreground">Nova Matéria</h3>
              <button
                onClick={() => setShowSubjectModal(false)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs sm:text-sm font-medium text-foreground">Nome da matéria *</label>
                <input
                  type="text"
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  placeholder="Ex: Matemática"
                  className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
                  autoFocus
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs sm:text-sm font-medium text-foreground">Nível de dificuldade</label>
                <select
                  value={newSubjectDiff}
                  onChange={(e) => setNewSubjectDiff(e.target.value as 'easy' | 'medium' | 'hard')}
                  className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
                >
                  <option value="easy">Fácil</option>
                  <option value="medium">Médio</option>
                  <option value="hard">Difícil</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs sm:text-sm font-medium text-foreground">Descrição</label>
                <textarea
                  value={newSubjectDesc}
                  onChange={(e) => setNewSubjectDesc(e.target.value)}
                  placeholder="Descreva brevemente esta matéria..."
                  rows={3}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors resize-none"
                />
              </div>

              <div className="flex gap-2 mt-1">
                <button
                  onClick={() => setShowSubjectModal(false)}
                  className="flex-1 min-h-[44px] text-xs sm:text-sm font-medium border border-border rounded-lg text-foreground hover:bg-secondary transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAddSubject}
                  disabled={!newSubjectName.trim()}
                  className="flex-1 min-h-[44px] text-xs sm:text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Salvar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Tópicos (CRUD) */}
      {selectedSubject && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedSubject(null)} />
          <div className="relative z-10 bg-card border border-border rounded-xl w-full max-w-xs sm:max-w-lg shadow-xl max-h-[85vh] sm:max-h-[80vh] flex flex-col">

            {/* Cabeçalho do modal */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-border flex-shrink-0">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-foreground">{selectedSubject.name}</h3>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${difficultyConfig[selectedSubject.difficulty].color}`}>
                  {difficultyConfig[selectedSubject.difficulty].label}
                </span>
              </div>
              <button
                onClick={() => setSelectedSubject(null)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Lista de tópicos — scroll interno */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              {selectedSubject.topics.length === 0 ? (
                <p className="text-center text-xs sm:text-sm text-muted-foreground py-6">
                  Nenhum tópico ainda. Adicione o primeiro!
                </p>
              ) : (
                <ul className="flex flex-col gap-2">
                  {selectedSubject.topics.map((topic) => (
                    <li
                      key={topic.id}
                      className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2 group"
                    >
                      {/* Toggle concluído */}
                      <button
                        onClick={() => handleToggleTopic(topic.id)}
                        className="flex-shrink-0 text-muted-foreground hover:text-primary transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                        aria-label={topic.done ? 'Marcar como pendente' : 'Marcar como concluído'}
                      >
                        {topic.done ? (
                          <CheckSquare size={16} className="text-primary" />
                        ) : (
                          <Square size={16} />
                        )}
                      </button>

                      {/* Título editável */}
                      {editingTopicId === topic.id ? (
                        <input
                          type="text"
                          value={editingTopicTitle}
                          onChange={(e) => setEditingTopicTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveTopic(topic.id);
                            if (e.key === 'Escape') { setEditingTopicId(null); setEditingTopicTitle(''); }
                          }}
                          autoFocus
                          className="flex-1 min-h-[32px] px-2 py-1 text-xs sm:text-sm bg-input border border-primary rounded text-foreground focus:outline-none"
                        />
                      ) : (
                        <span className={`flex-1 text-xs sm:text-sm ${topic.done ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                          {topic.title}
                        </span>
                      )}

                      {/* Ações */}
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {editingTopicId === topic.id ? (
                          <button
                            onClick={() => handleSaveTopic(topic.id)}
                            className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded text-primary hover:bg-primary/10 transition-colors text-xs font-semibold px-2"
                          >
                            OK
                          </button>
                        ) : (
                          <button
                            onClick={() => { setEditingTopicId(topic.id); setEditingTopicTitle(topic.title); }}
                            className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                            aria-label="Editar tópico"
                          >
                            <Pencil size={13} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteTopic(topic.id)}
                          className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                          aria-label="Excluir tópico"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Campo para adicionar tópico */}
            <div className="p-4 sm:p-5 border-t border-border flex-shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTopicTitle}
                  onChange={(e) => setNewTopicTitle(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddTopic()}
                  placeholder="Novo tópico..."
                  className="flex-1 min-h-[44px] px-3 py-2 text-xs sm:text-sm bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
                />
                <button
                  onClick={handleAddTopic}
                  disabled={!newTopicTitle.trim()}
                  className="min-h-[44px] px-3 sm:px-4 bg-primary text-primary-foreground rounded-lg hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 text-xs sm:text-sm font-semibold"
                >
                  <Plus size={15} />
                  <span className="hidden sm:inline">Adicionar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
