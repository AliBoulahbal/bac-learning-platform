import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/CourseCard';
import { BookOpen, Users, Award, Clock } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const featuredCourses = [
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
  ];

  const stats = [
    { icon: Users, value: '10,000+', label: 'Étudiants actifs' },
    { icon: BookOpen, value: '500+', label: 'Cours disponibles' },
    { icon: Award, value: '95%', label: 'Taux de réussite' },
    { icon: Clock, value: '50,000+', label: 'Heures de contenu' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Réussissez votre <span className="text-yellow-300">BAC</span> avec excellence
            </h1>
            <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto">
              La plateforme éducative complète qui combine cours interactifs, 
              suivi personnalisé et communauté d'entraide pour maximiser vos chances de succès.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register">
                <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100">
                  Commencer gratuitement
                </Button>
              </Link>
              <Link href="/courses">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Explorer les cours
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-4">
                  <stat.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Cours populaires</h2>
            <p className="mt-4 text-lg text-gray-600">
              Découvrez nos cours les plus appréciés par les étudiants
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/courses">
              <Button variant="outline" size="lg">
                Voir tous les cours
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">
            Prêt à transformer votre préparation ?
          </h2>
          <p className="mt-4 text-xl text-blue-100">
            Rejoignez des milliers d'étudiants qui ont réussi leur BAC avec notre plateforme
          </p>
          <div className="mt-8">
            <Link href="/auth/register">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100">
                Créer un compte gratuit
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}