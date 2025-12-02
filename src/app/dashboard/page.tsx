'use client';

import { DashboardLayout } from '@/components/DashboardLayout';
import { BookOpen, Clock, TrendingUp, Award, Calendar, Target, Users, BarChart } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface ProgressItem {
  id: string;
  title: string;
  category: string;
  progress: number;
  lastAccessed: string;
}

interface Announcement {
  id: string;
  title: string;
  message: string;
  date: string;
  type: 'info' | 'warning' | 'success';
}

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalCourses: 0,
    studyTime: 0,
    progress: 0,
    certificates: 0,
    streak: 0,
    upcomingExams: 0,
    classRank: 0,
    avgScore: 0,
  });

  const [progressItems, setProgressItems] = useState<ProgressItem[]>([
    {
      id: '1',
      title: 'Mathématiques - Algèbre',
      category: 'Science',
      progress: 65,
      lastAccessed: 'Il y a 2 heures',
    },
    {
      id: '2',
      title: 'Physique - Électricité',
      category: 'Science',
      progress: 30,
      lastAccessed: 'Il y a 1 jour',
    },
    {
      id: '3',
      title: 'Histoire - 20ème Siècle',
      category: 'Littérature',
      progress: 80,
      lastAccessed: 'Aujourd\'hui',
    },
  ]);

  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: '1',
      title: 'Examen de Mathématiques',
      message: 'L\'examen de mathématiques est prévu pour le 15 décembre',
      date: '2024-01-10',
      type: 'warning',
    },
    {
      id: '2',
      title: 'Nouveau Contenu',
      message: 'De nouvelles leçons de physique ont été ajoutées',
      date: '2024-01-09',
      type: 'info',
    },
    {
      id: '3',
      title: 'Certificat Disponible',
      message: 'Votre certificat d\'algèbre est prêt à être téléchargé',
      date: '2024-01-08',
      type: 'success',
    },
  ]);

  const [weeklyProgress, setWeeklyProgress] = useState([
    { day: 'Lun', hours: 2 },
    { day: 'Mar', hours: 3 },
    { day: 'Mer', hours: 1.5 },
    { day: 'Jeu', hours: 4 },
    { day: 'Ven', hours: 2.5 },
    { day: 'Sam', hours: 5 },
    { day: 'Dim', hours: 1 },
  ]);

  useEffect(() => {
    // Simuler le chargement des données
    setTimeout(() => {
      setStats({
        totalCourses: 8,
        studyTime: 42,
        progress: 68,
        certificates: 3,
        streak: 14,
        upcomingExams: 2,
        classRank: 5,
        avgScore: 85,
      });
    }, 500);
  }, []);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'success': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Bon retour, Étudiant !</h1>
              <p className="text-blue-100 mt-2">
                Continuez votre préparation pour le BAC. Vous êtes sur la bonne voie !
              </p>
              <div className="flex items-center mt-4">
                <div className="flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  <span className="text-sm">Objectif quotidien : 2h</span>
                </div>
                <div className="ml-6 flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="text-sm">Jours avant le BAC : 180</span>
                </div>
              </div>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{stats.streak} jours</div>
                  <div className="text-sm text-blue-100">Série actuelle</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Cours suivis</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stats.totalCourses}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <Link href="/dashboard/courses" className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-4 inline-block">
              Voir mes cours →
            </Link>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Temps d'étude</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stats.studyTime}h</p>
              </div>
              <div className="p-3 rounded-lg bg-green-50">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-sm text-green-600 mt-2">+5h cette semaine</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Progression</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stats.progress}%</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-purple-600 h-2 rounded-full"
                style={{ width: `${stats.progress}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Certificats</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stats.certificates}</p>
              </div>
              <div className="p-3 rounded-lg bg-yellow-50">
                <Award className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <Link href="/dashboard/courses" className="text-yellow-600 hover:text-yellow-800 text-sm font-medium mt-4 inline-block">
              Voir certificats →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Continue Learning */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Continuer l'apprentissage</h2>
              <Link href="/dashboard/courses" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Voir tout
              </Link>
            </div>

            <div className="space-y-4">
              {progressItems.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <div className="flex items-center mt-1">
                        <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded mr-2">
                          {item.category}
                        </span>
                        <span className="text-xs text-gray-500">{item.lastAccessed}</span>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-blue-600">
                      {item.progress}%
                    </span>
                  </div>
                  
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Progression</span>
                      <span>{item.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4">
                    <Link 
                      href={`/dashboard/courses/${item.id}`}
                      className="flex-1 py-2 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 text-sm font-medium"
                    >
                      Continuer
                    </Link>
                    <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                      Révision
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Announcements */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Dernières annonces</h2>
              <Link href="/dashboard/announcements" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Voir tout
              </Link>
            </div>
            
            <div className="space-y-4">
              {announcements.map((announcement) => (
                <div 
                  key={announcement.id} 
                  className={`border-l-4 pl-4 py-3 border ${getTypeColor(announcement.type)}`}
                >
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold">{announcement.title}</h3>
                    <span className="text-xs text-gray-500">
                      {new Date(announcement.date).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <p className="text-sm mt-1">{announcement.message}</p>
                  <button className="text-sm text-blue-600 hover:text-blue-800 mt-2">
                    En savoir plus →
                  </button>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">Vos statistiques</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <Users className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">{stats.classRank}ème</div>
                  <div className="text-xs text-gray-600">Classement</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <BarChart className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                  <div className="text-lg font-bold">{stats.avgScore}%</div>
                  <div className="text-xs text-gray-600">Moyenne</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Study Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Activité d'étude hebdomadaire</h2>
          
          <div className="flex items-end h-40 gap-2">
            {weeklyProgress.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-lg transition-all hover:from-blue-600 hover:to-blue-400"
                  style={{ height: `${day.hours * 20}px` }}
                  title={`${day.hours}h`}
                />
                <div className="text-xs text-gray-600 mt-2">{day.day}</div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
            <div>
              <p className="text-sm text-gray-600">Temps total cette semaine</p>
              <p className="text-lg font-bold">{weeklyProgress.reduce((sum, day) => sum + day.hours, 0)} heures</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
              Télécharger le rapport
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Actions rapides</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/courses" className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 text-center transition-colors">
              <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-medium text-gray-900">Nouveau cours</div>
              <div className="text-sm text-gray-600">Explorer</div>
            </Link>
            
            <Link href="/dashboard/courses" className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 text-center transition-colors">
              <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="font-medium text-gray-900">Mes certificats</div>
              <div className="text-sm text-gray-600">Consulter</div>
            </Link>
            
            <Link href="/dashboard/announcements" className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 text-center transition-colors">
              <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="font-medium text-gray-900">Calendrier</div>
              <div className="text-sm text-gray-600">Planifier</div>
            </Link>
            
            <Link href="/dashboard/settings" className="p-4 border border-gray-200 rounded-lg hover:border-yellow-300 hover:bg-yellow-50 text-center transition-colors">
              <Target className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <div className="font-medium text-gray-900">Objectifs</div>
              <div className="text-sm text-gray-600">Définir</div>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}