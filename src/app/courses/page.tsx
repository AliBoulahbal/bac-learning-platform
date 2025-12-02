'use client';

import { useState } from 'react';
import { CourseCard } from '@/components/CourseCard';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function CoursesPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const courses = [
    {
      id: '1',
      title: 'Mathématiques - Algèbre',
      description: 'Maîtrisez les concepts fondamentaux de l\'algèbre pour le BAC',
      category: 'Mathématiques',
      branch: 'Science',
      duration: 15,
      totalStudents: 1250,
      chapters: 8,
      isFree: true,
    },
    {
      id: '2',
      title: 'Physique - Mécanique',
      description: 'Comprenez les lois de la mécanique classique',
      category: 'Physique',
      branch: 'Science',
      duration: 12,
      totalStudents: 890,
      chapters: 6,
      isFree: false,
    },
    {
      id: '3',
      title: 'Histoire - Le 20ème siècle',
      description: 'Analyse des événements majeurs du siècle dernier',
      category: 'Histoire',
      branch: 'Literature',
      duration: 18,
      totalStudents: 640,
      chapters: 10,
      isFree: true,
    },
    {
      id: '4',
      title: 'Chimie Organique',
      description: 'Introduction à la chimie organique',
      category: 'Chimie',
      branch: 'Science',
      duration: 20,
      totalStudents: 450,
      chapters: 12,
      isFree: false,
    },
  ];

  const categories = ['Tous', 'Mathématiques', 'Physique', 'Histoire', 'Chimie'];
  const branches = ['Toutes', 'Science', 'Literature', 'Economics', 'Technology'];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Catalogue de cours</h1>
          <p className="text-gray-600 mt-2">
            Découvrez tous nos cours organisés par matière et niveau
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Rechercher un cours..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat.toLowerCase()}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Branch Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Branche
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {branches.map((branch) => (
                  <option key={branch} value={branch.toLowerCase()}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
            <div className="text-sm text-gray-600">
              {courses.length} cours disponibles
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Plus de filtres
              </Button>
              <Button size="sm">
                Appliquer les filtres
              </Button>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>

        {/* No Results */}
        {courses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Aucun cours trouvé
            </h3>
            <p className="text-gray-600">
              Essayez de modifier vos critères de recherche
            </p>
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-center mt-12">
          <nav className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Précédent
            </Button>
            <Button variant="outline" size="sm" className="bg-blue-50 text-blue-600">
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              3
            </Button>
            <Button variant="outline" size="sm">
              Suivant
            </Button>
          </nav>
        </div>
      </div>
    </div>
  );
}