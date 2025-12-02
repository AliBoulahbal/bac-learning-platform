'use client';

import { DashboardLayout } from '@/components/DashboardLayout';
import { Search, Filter, BookOpen, Clock, CheckCircle, Award, Plus } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  branch: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  duration: number;
  lastAccessed: string;
  isCertificateAvailable: boolean;
  instructor: string;
  status: 'in-progress' | 'completed' | 'not-started';
}

export default function MyCoursesPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const courses: Course[] = [
    {
      id: '1',
      title: 'Mathématiques - Algèbre',
      description: 'Maîtrisez les concepts fondamentaux de l\'algèbre pour le BAC',
      category: 'Mathématiques',
      branch: 'Science',
      progress: 65,
      totalLessons: 15,
      completedLessons: 10,
      duration: 20,
      lastAccessed: 'Aujourd\'hui',
      isCertificateAvailable: false,
      instructor: 'Prof. Martin Dubois',
      status: 'in-progress',
    },
    {
      id: '2',
      title: 'Physique - Mécanique',
      description: 'Comprenez les lois de la mécanique classique',
      category: 'Physique',
      branch: 'Science',
      progress: 30,
      totalLessons: 12,
      completedLessons: 4,
      duration: 18,
      lastAccessed: 'Hier',
      isCertificateAvailable: false,
      instructor: 'Prof. Sophie Leroy',
      status: 'in-progress',
    },
    {
      id: '3',
      title: 'Histoire - Le 20ème siècle',
      description: 'Analyse des événements majeurs du siècle dernier',
      category: 'Histoire',
      branch: 'Littérature',
      progress: 100,
      totalLessons: 20,
      completedLessons: 20,
      duration: 25,
      lastAccessed: 'Il y a 3 jours',
      isCertificateAvailable: true,
      instructor: 'Prof. Jean Moreau',
      status: 'completed',
    },
    {
      id: '4',
      title: 'Philosophie - Logique',
      description: 'Introduction à la logique philosophique',
      category: 'Philosophie',
      branch: 'Littérature',
      progress: 0,
      totalLessons: 10,
      completedLessons: 0,
      duration: 15,
      lastAccessed: 'Jamais',
      isCertificateAvailable: false,
      instructor: 'Prof. Claire Petit',
      status: 'not-started',
    },
  ];

  const filteredCourses = courses.filter(course => {
    if (filter === 'all') return true;
    if (filter === 'in-progress') return course.status === 'in-progress';
    if (filter === 'completed') return course.status === 'completed';
    if (filter === 'not-started') return course.status === 'not-started';
    return true;
  }).filter(course => 
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.description.toLowerCase().includes(search.toLowerCase()) ||
    course.category.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: courses.length,
    inProgress: courses.filter(c => c.status === 'in-progress').length,
    completed: courses.filter(c => c.status === 'completed').length,
    totalTime: courses.reduce((sum, course) => sum + course.duration, 0),
    avgProgress: Math.round(courses.reduce((sum, course) => sum + course.progress, 0) / courses.length),
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'not-started': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'in-progress': return 'En cours';
      case 'completed': return 'Terminé';
      case 'not-started': return 'Non commencé';
      default: return 'Inconnu';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mes cours</h1>
            <p className="text-gray-600">Gérez et suivez votre progression dans tous vos cours</p>
          </div>
          <Link 
            href="/courses" 
            className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nouveau cours
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-blue-50 mr-3">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.total}</div>
                <div className="text-sm text-gray-600">Cours au total</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-green-50 mr-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.completed}</div>
                <div className="text-sm text-gray-600">Terminés</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-purple-50 mr-3">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.totalTime}h</div>
                <div className="text-sm text-gray-600">Heures de contenu</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-yellow-50 mr-3">
                <Award className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.avgProgress}%</div>
                <div className="text-sm text-gray-600">Progression moyenne</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un cours..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                Tous
              </button>
              <button
                onClick={() => setFilter('in-progress')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${filter === 'in-progress' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                En cours
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${filter === 'completed' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                Terminés
              </button>
            </div>

            {/* View Toggle */}
            <div className="flex border border-gray-300 rounded-lg">
              <button
                onClick={() => setView('grid')}
                className={`px-3 py-2 ${view === 'grid' ? 'bg-gray-100' : ''}`}
              >
                <div className="w-5 h-5 grid grid-cols-2 gap-0.5">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-gray-400 rounded-sm" />
                  ))}
                </div>
              </button>
              <button
                onClick={() => setView('list')}
                className={`px-3 py-2 ${view === 'list' ? 'bg-gray-100' : ''}`}
              >
                <div className="w-5 h-5 space-y-1">
                  <div className="bg-gray-400 h-1 rounded-full" />
                  <div className="bg-gray-400 h-1 rounded-full" />
                  <div className="bg-gray-400 h-1 rounded-full" />
                </div>
              </button>
            </div>
          </div>

          {/* Additional Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="">Toutes les catégories</option>
                <option value="math">Mathématiques</option>
                <option value="physics">Physique</option>
                <option value="history">Histoire</option>
                <option value="philosophy">Philosophie</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Branche
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="">Toutes les branches</option>
                <option value="science">Science</option>
                <option value="literature">Littérature</option>
                <option value="economics">Économie</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trier par
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="progress">Progression</option>
                <option value="recent">Récemment consultés</option>
                <option value="title">Titre</option>
                <option value="duration">Durée</option>
              </select>
            </div>
          </div>
        </div>

        {/* Courses List */}
        {view === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                {/* Course Header */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusColor(course.status)}`}>
                        {getStatusText(course.status)}
                      </span>
                    </div>
                    {course.isCertificateAvailable && (
                      <Award className="w-5 h-5 text-yellow-500" />
                    )}
                  </div>

                  <h3 className="font-bold text-lg text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>

                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <BookOpen className="w-4 h-4 mr-1" />
                    <span>{course.completedLessons}/{course.totalLessons} leçons</span>
                    <span className="mx-2">•</span>
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{course.duration}h</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Progression</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Course Info */}
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <div className="text-gray-900 font-medium">{course.instructor}</div>
                      <div className="text-gray-500">Dernier accès: {course.lastAccessed}</div>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                      {course.branch}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="border-t border-gray-200 p-4">
                  <div className="flex gap-2">
                    <Link
                      href={`/dashboard/courses/${course.id}`}
                      className="flex-1 py-2 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 text-sm font-medium"
                    >
                      {course.status === 'completed' ? 'Réviser' : 'Continuer'}
                    </Link>
                    <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                      <Filter className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cours
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Progression
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dernier accès
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCourses.map((course) => (
                  <tr key={course.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{course.title}</div>
                        <div className="text-sm text-gray-500">{course.category} • {course.branch}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-48">
                        <div className="flex justify-between text-sm mb-1">
                          <span>{course.progress}%</span>
                          <span>{course.completedLessons}/{course.totalLessons}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusColor(course.status)}`}>
                        {getStatusText(course.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {course.lastAccessed}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Link
                          href={`/dashboard/courses/${course.id}`}
                          className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                        >
                          Ouvrir
                        </Link>
                        <button className="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50">
                          Options
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* No Results */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="text-gray-400 text-6xl mb-4">📚</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Aucun cours trouvé
            </h3>
            <p className="text-gray-600 mb-6">
              {search ? 'Aucun cours ne correspond à votre recherche.' : 'Aucun cours dans cette catégorie.'}
            </p>
            <button
              onClick={() => { setSearch(''); setFilter('all'); }}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {/* Summary */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">Résumé de votre progression</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-gray-600 mb-2">Progression globale</div>
              <div className="text-3xl font-bold text-gray-900">{stats.avgProgress}%</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${stats.avgProgress}%` }}
                />
              </div>
            </div>
            
            <div>
              <div className="text-sm text-gray-600 mb-2">Taux de complétion</div>
              <div className="text-3xl font-bold text-gray-900">
                {Math.round((stats.completed / stats.total) * 100)}%
              </div>
              <div className="text-sm text-gray-600">
                {stats.completed} sur {stats.total} cours terminés
              </div>
            </div>
            
            <div>
              <div className="text-sm text-gray-600 mb-2">Temps d'étude total</div>
              <div className="text-3xl font-bold text-gray-900">{stats.totalTime}h</div>
              <div className="text-sm text-gray-600">
                Soit {Math.round(stats.totalTime / 24)} jours
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}