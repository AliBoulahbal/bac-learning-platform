'use client';

import { DashboardLayout } from '@/components/DashboardLayout';
import { User, Mail, Phone, Calendar, MapPin, Award, BookOpen, Clock, Edit } from 'lucide-react';
import { useState } from 'react';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@student.com',
    phone: '+33 6 12 34 56 78',
    birthDate: '2005-05-15',
    address: '123 Rue de Paris, 75001 Paris',
    branch: 'Science',
    grade: 'Terminale',
    school: 'Lycée Louis-le-Grand',
    bio: 'Étudiant passionné par les sciences et la technologie. Préparation intensive pour le BAC.',
    avatar: null,
  });

  const [stats, setStats] = useState({
    totalCourses: 8,
    completedCourses: 3,
    studyHours: 42,
    streakDays: 14,
    avgScore: 85,
    rank: 5,
    certificates: 2,
  });

  const achievements = [
    { id: 1, name: 'Premier Cours', description: 'A complété son premier cours', date: '2023-09-15', icon: '🎯' },
    { id: 2, name: 'Expert en Maths', description: 'Score de 95% en mathématiques', date: '2023-10-20', icon: '🧮' },
    { id: 3, name: 'Série de 7 jours', description: '7 jours consécutifs d\'étude', date: '2023-11-05', icon: '🔥' },
    { id: 4, name: 'Contributeur', description: 'A aidé 5 camarades', date: '2023-12-10', icon: '🤝' },
  ];

  const recentActivity = [
    { id: 1, action: 'A complété le cours "Algèbre avancée"', time: 'Il y a 2 heures', score: 92 },
    { id: 2, action: 'A répondu à un quiz de physique', time: 'Hier', score: 88 },
    { id: 3, action: 'A téléchargé des ressources', time: 'Il y a 2 jours', score: null },
    { id: 4, action: 'A posé une question sur le forum', time: 'Il y a 3 jours', score: null },
  ];

  const handleSave = () => {
    // Ici, vous ajouteriez l'appel API pour sauvegarder les modifications
    console.log('Saving user data:', user);
    setIsEditing(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mon Profil</h1>
            <p className="text-gray-600">Gérez vos informations personnelles et suivez votre progression</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Sauvegarder
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
              >
                <Edit className="w-4 h-4 mr-2" />
                Modifier le profil
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                {/* Avatar */}
                <div className="relative">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                    {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md border">
                      <Edit className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* User Info */}
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        {isEditing ? (
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={user.firstName}
                              onChange={(e) => setUser({...user, firstName: e.target.value})}
                              className="border border-gray-300 rounded px-2 py-1"
                            />
                            <input
                              type="text"
                              value={user.lastName}
                              onChange={(e) => setUser({...user, lastName: e.target.value})}
                              className="border border-gray-300 rounded px-2 py-1"
                            />
                          </div>
                        ) : (
                          `${user.firstName} ${user.lastName}`
                        )}
                      </h2>
                      <div className="flex items-center mt-1">
                        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded mr-2">
                          {user.branch}
                        </span>
                        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">
                          {user.grade}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 md:mt-0">
                      <div className="text-3xl font-bold text-gray-900">{stats.avgScore}%</div>
                      <div className="text-sm text-gray-600">Moyenne générale</div>
                    </div>
                  </div>

                  {/* Bio */}
                  {isEditing ? (
                    <textarea
                      value={user.bio}
                      onChange={(e) => setUser({...user, bio: e.target.value})}
                      className="w-full border border-gray-300 rounded px-3 py-2 mb-4"
                      rows={3}
                    />
                  ) : (
                    <p className="text-gray-600 mb-4">{user.bio}</p>
                  )}

                  {/* Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <Mail className="w-5 h-5 text-gray-400 mr-3" />
                      {isEditing ? (
                        <input
                          type="email"
                          value={user.email}
                          onChange={(e) => setUser({...user, email: e.target.value})}
                          className="flex-1 border border-gray-300 rounded px-2 py-1"
                        />
                      ) : (
                        <span className="text-gray-700">{user.email}</span>
                      )}
                    </div>
                    
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 text-gray-400 mr-3" />
                      {isEditing ? (
                        <input
                          type="tel"
                          value={user.phone}
                          onChange={(e) => setUser({...user, phone: e.target.value})}
                          className="flex-1 border border-gray-300 rounded px-2 py-1"
                        />
                      ) : (
                        <span className="text-gray-700">{user.phone}</span>
                      )}
                    </div>
                    
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 text-gray-400 mr-3" />
                      {isEditing ? (
                        <input
                          type="date"
                          value={user.birthDate}
                          onChange={(e) => setUser({...user, birthDate: e.target.value})}
                          className="flex-1 border border-gray-300 rounded px-2 py-1"
                        />
                      ) : (
                        <span className="text-gray-700">
                          Né le {new Date(user.birthDate).toLocaleDateString('fr-FR')}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                      {isEditing ? (
                        <input
                          type="text"
                          value={user.address}
                          onChange={(e) => setUser({...user, address: e.target.value})}
                          className="flex-1 border border-gray-300 rounded px-2 py-1"
                        />
                      ) : (
                        <span className="text-gray-700">{user.address}</span>
                      )}
                    </div>
                    
                    <div className="flex items-center">
                      <User className="w-5 h-5 text-gray-400 mr-3" />
                      {isEditing ? (
                        <select
                          value={user.school}
                          onChange={(e) => setUser({...user, school: e.target.value})}
                          className="flex-1 border border-gray-300 rounded px-2 py-1"
                        >
                          <option>Lycée Louis-le-Grand</option>
                          <option>Lycée Henri-IV</option>
                          <option>Lycée Saint-Louis</option>
                        </select>
                      ) : (
                        <span className="text-gray-700">{user.school}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                <div className="flex items-center">
                  <div className="p-2 rounded-lg bg-blue-50 mr-3">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.totalCourses}</div>
                    <div className="text-sm text-gray-600">Cours</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                <div className="flex items-center">
                  <div className="p-2 rounded-lg bg-green-50 mr-3">
                    <Award className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.completedCourses}</div>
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
                    <div className="text-2xl font-bold">{stats.studyHours}h</div>
                    <div className="text-sm text-gray-600">Étude</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                <div className="flex items-center">
                  <div className="p-2 rounded-lg bg-yellow-50 mr-3">
                    <Award className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.certificates}</div>
                    <div className="text-sm text-gray-600">Certificats</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Activité récente</h3>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{activity.action}</div>
                      <div className="text-sm text-gray-500">{activity.time}</div>
                    </div>
                    {activity.score && (
                      <div className="text-sm font-medium text-green-600">
                        {activity.score}%
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Achievements & Progress */}
          <div className="space-y-6">
            {/* Achievements */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-600" />
                Récompenses
              </h3>
              <div className="space-y-3">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl mr-3">{achievement.icon}</div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{achievement.name}</div>
                      <div className="text-sm text-gray-600">{achievement.description}</div>
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(achievement.date).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                Voir toutes les récompenses
              </button>
            </div>

            {/* Study Goals */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Objectifs d'étude</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Objectif quotidien</span>
                    <span>2h / jour</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Cours par semaine</span>
                    <span>3 / 5</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Score moyen cible</span>
                    <span>85% / 90%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '94.4%' }} />
                  </div>
                </div>
              </div>
              <button className="w-full mt-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Définir de nouveaux objectifs
              </button>
            </div>

            {/* Streak */}
            <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">Série d'étude</h3>
                <div className="text-2xl font-bold">🔥 {stats.streakDays} jours</div>
              </div>
              <p className="text-sm opacity-90 mb-4">Continuez pour battre votre record de 21 jours !</p>
              <div className="flex gap-1">
                {[...Array(30)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 rounded ${i < stats.streakDays ? 'bg-white' : 'bg-white/30'}`}
                  />
                ))}
              </div>
            </div>

            {/* Rank */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Classement</h3>
                <div className="flex items-center">
                  <Award className="w-5 h-5 text-yellow-500 mr-1" />
                  <span className="text-xl font-bold">#{stats.rank}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Vous êtes parmi les <span className="font-bold text-blue-600">top 5%</span> des étudiants
              </p>
              <button className="w-full py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                Voir le classement complet
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}