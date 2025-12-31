import React, { useState, useEffect } from 'react';
import { Star, Trash2 } from 'lucide-react';
import { getProjects, deleteProject, toggleFeatured, Project } from '../../services/projectsService';

export function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'featured'>('all');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await getProjects();
      setProjects(data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project? This cannot be undone.')) return;
    try {
      await deleteProject(id);
      fetchProjects();
    } catch (error) {
      console.error('Failed to delete project:', error);
    }
  };

  const handleToggleFeatured = async (id: string, currentFeatured: boolean) => {
    try {
      await toggleFeatured(id, !currentFeatured);
      fetchProjects();
    } catch (error) {
      console.error('Failed to toggle featured:', error);
    }
  };

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.featured);

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-300 rounded w-1/3"></div>
          <div className="h-32 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div className="lg:col-span-8">
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Projects Management</h1>

          <div className="flex gap-2 mb-6">
            {(['all', 'featured'] as const).map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                  filter === status
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                    : 'bg-white/60 text-gray-700 hover:bg-white/80'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredProjects.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No {filter !== 'all' && filter} projects found.
              </div>
            ) : (
              filteredProjects.map(project => (
                <div key={project.id} className={`bg-white/60 backdrop-blur-md border rounded-xl p-4 ${project.featured ? 'ring-2 ring-yellow-400' : 'border-white/60'}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg text-gray-900">{project.title}</h3>
                        {project.featured && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                      </div>
                      <p className="text-sm text-gray-600">{project.teamName} • {project.members.length} members</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleToggleFeatured(project.id, !!project.featured)}
                        className="p-2 hover:bg-white/60 rounded-lg transition-all"
                        title={project.featured ? 'Unfeature' : 'Feature'}
                      >
                        <Star className={`w-4 h-4 ${project.featured ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'}`} />
                      </button>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-2 hover:bg-white/60 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 mb-2">{project.summary}</p>

                  <div className="flex gap-2 mb-2 flex-wrap">
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>❤️ {project.likes} likes</span>
                    <span>💬 {project.comments.length} comments</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Statistics</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-gray-50/80 to-blue-50/80 rounded-xl">
              <span className="text-sm text-gray-700">Total Projects</span>
              <span className="text-lg font-semibold">{projects.length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-yellow-50/80 to-amber-50/80 rounded-xl">
              <span className="text-sm text-yellow-700">Featured</span>
              <span className="text-lg font-semibold text-yellow-600">{projects.filter(p => p.featured).length}</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-gradient-to-r from-red-50/80 to-pink-50/80 rounded-xl">
              <span className="text-sm text-red-700">Total Likes</span>
              <span className="text-lg font-semibold text-red-600">{projects.reduce((sum, p) => sum + p.likes, 0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
