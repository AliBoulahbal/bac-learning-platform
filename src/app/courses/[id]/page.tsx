'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Clock, BookOpen, Users, Play, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LessonPlayer } from '@/components/LessonPlayer';

interface Chapter {
  id: string;
  title: string;
  description: string;
  duration: number;
  isFree: boolean;
  isCompleted: boolean;
}

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;
  
  const [course, setCourse] = useState({
    id: courseId,
    title: 'Mathématiques - Algèbre',
    description: 'Maîtrisez les concepts fondamentaux de l\'algèbre pour le BAC avec ce cours complet couvrant tous les concepts essentiels.',
    category: 'Mathématiques',
    branch: 'Science',
    duration: 15,
    totalStudents: 1250,
    chapters: 8,
    instructor: 'Prof. Martin Dubois',
    rating: 4.8,
    isEnrolled: true,
    progress: 65,
  });

  const [chapters, setChapters] = useState<Chapter[]>([
    { id: '1', title: 'Introduction aux Variables', description: 'Les bases des variables en algèbre', duration: 45, isFree: true, isCompleted: true },
    { id: '2', title: 'Expressions Algébriques', description: 'Manipulation des expressions', duration: 60, isFree: true, isCompleted: true },
    { id: '3', title: 'Équations du Premier Degré', description: 'Résolution d\'équations simples', duration: 75, isFree: true, isCompleted: false },
    { id: '4', title: 'Systèmes d\'Équations', description: 'Méthodes de résolution', duration: 90, isFree: false, isCompleted: false },
    { id: '5', title: 'Polynômes', description: 'Opérations sur les polynômes', duration: 80, isFree: false, isCompleted: false },
  ]);

  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(chapters[0]);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Course Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-4 py-1 text-sm mb-4">
                {course.category}
              </div>
              <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
              <p className="text-blue-100 mb-6">{course.description}</p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  <span>{formatDuration(course.duration)}</span>
                </div>
                <div className="flex items-center">
                  <BookOpen className="w-5 h-5 mr-2" />
                  <span>{course.chapters} chapitres</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  <span>{course.totalStudents} étudiants</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 lg:mt-0">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold">{course.progress}%</div>
                  <div className="text-sm text-blue-100">Progression</div>
                </div>
                
                <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                  <div 
                    className="bg-white h-2 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                  {course.isEnrolled ? 'Continuer le cours' : 'S\'inscrire au cours'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Content */}
          <div className="lg:col-span-2">
            {/* Course Content */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Contenu du cours</h2>
              
              <div className="space-y-3">
                {chapters.map((chapter) => (
                  <div
                    key={chapter.id}
                    className={`p-4 rounded-lg border ${selectedChapter?.id === chapter.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                    onClick={() => setSelectedChapter(chapter)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${chapter.isCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                          {chapter.isCompleted ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{chapter.title}</h3>
                          <p className="text-sm text-gray-600">{chapter.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-500">
                          {formatDuration(chapter.duration)}
                        </span>
                        {!chapter.isFree && (
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                            Premium
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Votre instructeur</h2>
              
              <div className="flex items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold mr-4">
                  MD
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{course.instructor}</h3>
                  <p className="text-gray-600 mb-2">Professeur de Mathématiques avec 15 ans d'expérience</p>
                  <div className="flex items-center">
                    <div className="flex text-yellow-400">
                      {'★'.repeat(Math.floor(course.rating))}
                    </div>
                    <span className="ml-2 text-gray-600">{course.rating}/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Player */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {selectedChapter?.title || 'Sélectionnez un chapitre'}
              </h2>
              
              {selectedChapter ? (
                <>
                  <div className="aspect-video bg-gray-900 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <Play className="w-12 h-12 text-white mx-auto mb-2" />
                      <span className="text-white">Lecture vidéo</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Durée</span>
                      <span>{formatDuration(selectedChapter.duration)}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Accès</span>
                      <span className={selectedChapter.isFree ? 'text-green-600' : 'text-yellow-600'}>
                        {selectedChapter.isFree ? 'Gratuit' : 'Premium'}
                      </span>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <Button className="w-full">
                        <Play className="w-4 h-4 mr-2" />
                        {selectedChapter.isCompleted ? 'Revisionner' : 'Commencer'}
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Sélectionnez un chapitre pour commencer l'apprentissage</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Clock, BookOpen, Users, Play, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LessonPlayer } from '@/components/LessonPlayer';

interface Chapter {
  id: string;
  title: string;
  description: string;
  duration: number;
  isFree: boolean;
  isCompleted: boolean;
}

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;
  
  const [course, setCourse] = useState({
    id: courseId,
    title: 'Mathématiques - Algèbre',
    description: 'Maîtrisez les concepts fondamentaux de l\'algèbre pour le BAC avec ce cours complet couvrant tous les concepts essentiels.',
    category: 'Mathématiques',
    branch: 'Science',
    duration: 15,
    totalStudents: 1250,
    chapters: 8,
    instructor: 'Prof. Martin Dubois',
    rating: 4.8,
    isEnrolled: true,
    progress: 65,
  });

  const [chapters, setChapters] = useState<Chapter[]>([
    { id: '1', title: 'Introduction aux Variables', description: 'Les bases des variables en algèbre', duration: 45, isFree: true, isCompleted: true },
    { id: '2', title: 'Expressions Algébriques', description: 'Manipulation des expressions', duration: 60, isFree: true, isCompleted: true },
    { id: '3', title: 'Équations du Premier Degré', description: 'Résolution d\'équations simples', duration: 75, isFree: true, isCompleted: false },
    { id: '4', title: 'Systèmes d\'Équations', description: 'Méthodes de résolution', duration: 90, isFree: false, isCompleted: false },
    { id: '5', title: 'Polynômes', description: 'Opérations sur les polynômes', duration: 80, isFree: false, isCompleted: false },
  ]);

  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(chapters[0]);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Course Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-4 py-1 text-sm mb-4">
                {course.category}
              </div>
              <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
              <p className="text-blue-100 mb-6">{course.description}</p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  <span>{formatDuration(course.duration)}</span>
                </div>
                <div className="flex items-center">
                  <BookOpen className="w-5 h-5 mr-2" />
                  <span>{course.chapters} chapitres</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  <span>{course.totalStudents} étudiants</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 lg:mt-0">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold">{course.progress}%</div>
                  <div className="text-sm text-blue-100">Progression</div>
                </div>
                
                <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                  <div 
                    className="bg-white h-2 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                  {course.isEnrolled ? 'Continuer le cours' : 'S\'inscrire au cours'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Content */}
          <div className="lg:col-span-2">
            {/* Course Content */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Contenu du cours</h2>
              
              <div className="space-y-3">
                {chapters.map((chapter) => (
                  <div
                    key={chapter.id}
                    className={`p-4 rounded-lg border ${selectedChapter?.id === chapter.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                    onClick={() => setSelectedChapter(chapter)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${chapter.isCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                          {chapter.isCompleted ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{chapter.title}</h3>
                          <p className="text-sm text-gray-600">{chapter.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-500">
                          {formatDuration(chapter.duration)}
                        </span>
                        {!chapter.isFree && (
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                            Premium
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Votre instructeur</h2>
              
              <div className="flex items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold mr-4">
                  MD
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{course.instructor}</h3>
                  <p className="text-gray-600 mb-2">Professeur de Mathématiques avec 15 ans d'expérience</p>
                  <div className="flex items-center">
                    <div className="flex text-yellow-400">
                      {'★'.repeat(Math.floor(course.rating))}
                    </div>
                    <span className="ml-2 text-gray-600">{course.rating}/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Player */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {selectedChapter?.title || 'Sélectionnez un chapitre'}
              </h2>
              
              {selectedChapter ? (
                <>
                  <div className="aspect-video bg-gray-900 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <Play className="w-12 h-12 text-white mx-auto mb-2" />
                      <span className="text-white">Lecture vidéo</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Durée</span>
                      <span>{formatDuration(selectedChapter.duration)}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Accès</span>
                      <span className={selectedChapter.isFree ? 'text-green-600' : 'text-yellow-600'}>
                        {selectedChapter.isFree ? 'Gratuit' : 'Premium'}
                      </span>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <Button className="w-full">
                        <Play className="w-4 h-4 mr-2" />
                        {selectedChapter.isCompleted ? 'Revisionner' : 'Commencer'}
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Sélectionnez un chapitre pour commencer l'apprentissage</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}