import React, { useState } from 'react';
import {
  FolderGit2,
  ExternalLink,
  Github,
  Search,
  PlusCircle,
  Eye,
  Tag,
  Code2,
  Check,
  X,
  Sparkles
} from 'lucide-react';
import { initialProjectsData } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [projectsList, setProjectsList] = useState<Project[]>(initialProjectsData);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  
  // State for quick project addition modal
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newProject, setNewProject] = useState<Partial<Project>>({
    name: '',
    description: '',
    fullDescription: '',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
    demoUrl: '#',
    githubUrl: 'https://github.com/jhonvitorcardoso',
    category: 'web'
  });
  const [techInput, setTechInput] = useState('React, Tailwind CSS, JavaScript');

  const categories = [
    { id: 'all', label: 'Todos os Projetos' },
    { id: 'landing-page', label: 'Landing Pages' },
    { id: 'web', label: 'Aplicações Web' },
    { id: 'ai', label: 'Inteligência Artificial' },
    { id: 'estudos', label: 'Estudos & Práticas' },
  ];

  const filteredProjects = projectsList.filter((proj) => {
    const matchesCategory = selectedCategory === 'all' || proj.category === selectedCategory;
    const matchesSearch =
      proj.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.name || !newProject.description) return;

    const formattedTechs = techInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const createdProject: Project = {
      id: `proj-${Date.now()}`,
      name: newProject.name,
      description: newProject.description,
      fullDescription: newProject.fullDescription || newProject.description,
      image: newProject.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      technologies: formattedTechs.length > 0 ? formattedTechs : ['HTML', 'CSS', 'JavaScript'],
      demoUrl: newProject.demoUrl || '#',
      githubUrl: newProject.githubUrl || 'https://github.com/jhonvitorcardoso',
      category: (newProject.category as any) || 'web',
      featured: true
    };

    setProjectsList([createdProject, ...projectsList]);
    setAddModalOpen(false);
    setNewProject({
      name: '',
      description: '',
      fullDescription: '',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      technologies: ['React', 'Tailwind CSS', 'JavaScript'],
      demoUrl: '#',
      githubUrl: 'https://github.com/jhonvitorcardoso',
      category: 'web'
    });
  };

  return (
    <section id="projetos" className="py-20 bg-[#090d16] relative border-t border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/50 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Portfólio de Trabalhos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Meus <span className="text-blue-500">Projetos</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Projetos reais, landing pages e experimentos práticos desenvolvidos com foco em design moderno e boa experiência.
          </p>
        </div>

        {/* Controls Bar (Filter + Search + Add Project Button) */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 bg-[#0f172a]/80 p-4 rounded-2xl border border-slate-800">
          
          {/* Filter Categories */}
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer whitespace-nowrap min-h-[38px] ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search & Add New Project CTA */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por nome ou tech..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[40px]"
              />
            </div>

            <button
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              title="Adicionar projeto facilmente"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Adicionar Projeto</span>
            </button>
          </div>

        </div>

        {/* Projects Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-[#0f172a]/50 rounded-2xl border border-slate-800">
            <FolderGit2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-300 font-semibold text-base">Nenhum projeto encontrado</p>
            <p className="text-slate-500 text-xs mt-1">Tente mudar o filtro de busca ou a categoria selecionada.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-[#0f172a]/90 border border-slate-800 hover:border-blue-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-blue-500/10 flex flex-col justify-between"
              >
                <div>
                  {/* Image Header with Hover Overlay */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-slate-950/20 to-transparent" />
                    
                    {/* Category pill */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase rounded-md bg-slate-950/80 text-blue-400 border border-slate-800 backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    {/* Quick View Button */}
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="absolute bottom-3 right-3 p-2 rounded-xl bg-slate-900/90 text-white hover:bg-blue-600 transition-colors border border-slate-800 shadow-md cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
                      title="Detalhes do projeto"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-2">
                      {project.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 line-clamp-3 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 text-[11px] font-medium bg-slate-900 text-slate-300 border border-slate-800/80 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-3 border-t border-slate-800/60 mt-auto pt-4">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-600/20 cursor-pointer min-h-[42px]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Ver Projeto</span>
                  </button>

                  <a
                    href={project.githubUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 rounded-xl text-xs font-semibold transition-colors cursor-pointer min-h-[42px]"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />

      {/* Add New Project Drawer/Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-[#0f172a] border border-slate-800 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-blue-400" />
                <span>Adicionar Novo Projeto</span>
              </h3>
              <button
                onClick={() => setAddModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProject} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Nome do Projeto *
                </label>
                <input
                  type="text"
                  required
                  value={newProject.name || ''}
                  onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                  placeholder="Ex: Landing Page para Academia"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Breve Descrição *
                </label>
                <textarea
                  required
                  rows={2}
                  value={newProject.description || ''}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  placeholder="Ex: Site moderno com catálogo de planos e integração com WhatsApp."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Tecnologias (separadas por vírgula)
                </label>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="React, Tailwind CSS, JavaScript"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Categoria
                </label>
                <select
                  value={newProject.category || 'web'}
                  onChange={(e) => setNewProject({ ...newProject, category: e.target.value as any })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
                >
                  <option value="landing-page">Landing Page</option>
                  <option value="web">Aplicação Web</option>
                  <option value="ai">Inteligência Artificial</option>
                  <option value="estudos">Estudos & Práticas</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  URL da Imagem de Capa
                </label>
                <input
                  type="url"
                  value={newProject.image || ''}
                  onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Link do GitHub
                </label>
                <input
                  type="url"
                  value={newProject.githubUrl || ''}
                  onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })}
                  placeholder="https://github.com/usuario/projeto"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="w-1/2 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-600/30"
                >
                  Adicionar Projeto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};
