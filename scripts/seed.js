const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = 'mongodb://localhost:27017/bac_learning';

// Modèles (chemin corrigé)
const path = require('path');

// Définir les schémas directement dans le script
const UserSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  userId: {
    type: String,
    default: null,
  },
  firstName: {
    type: String,
    default: '',
  },
  lastName: {
    type: String,
    default: '',
  },
  phone: {
    type: String,
    default: null,
  },
  otp: {
    type: String,
    default: null,
  },
  branch: {
    type: String,
    required: true,
    enum: ['Science', 'Literature', 'Economics', 'Technology', 'General'],
    default: 'General',
  },
  userType: {
    type: Number,
    default: 1,
    enum: [1, 2, 3],
  },
  email: {
    type: String,
    lowercase: true,
    sparse: true,
  },
  password: {
    type: String,
    select: false,
  },
  image: {
    type: String,
    default: '',
  },
  soldToken: {
    type: String,
    unique: true,
    sparse: true,
  },
  isTokenConsumed: {
    type: Boolean,
    default: false,
  },
  contractEndDate: {
    type: Date,
  },
  isContractActive: {
    type: Boolean,
    default: true,
  },
  progress: {
    completedLessons: [{
      lessonId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lesson',
      },
      completedAt: Date,
    }],
    totalTimeSpent: {
      type: Number,
      default: 0,
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  if (this.password) {
    try {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
      return next(error);
    }
  }
  next();
});

const TokenSchema = new mongoose.Schema({
  soldToken: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
  },
  deviceId: {
    type: String,
    default: null,
  },
  isConsumed: {
    type: Boolean,
    default: false,
  },
  consumedAt: {
    type: Date,
  },
  contractId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contract',
  },
  expiresAt: {
    type: Date,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const LessonSchema = new mongoose.Schema({
  unitId: {
    type: String,
    required: true,
  },
  subjectId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  order: {
    type: Number,
    required: true,
  },
  branch: {
    type: String,
    required: true,
    enum: ['Science', 'Literature', 'Economics', 'Technology'],
  },
  subject: {
    type: String,
    required: true,
  },
  unit: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  thumbnail: {
    type: String,
    default: '',
  },
  duration: {
    type: Number,
    default: 0,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const QuestionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true,
  },
  options: [{
    text: String,
    isCorrect: Boolean,
  }],
  explanation: {
    type: String,
    default: '',
  },
});

const ContentSchema = new mongoose.Schema({
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson',
    required: true,
  },
  type: {
    type: String,
    enum: ['video', 'text', 'quiz'],
    required: true,
  },
  order: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  data: {
    url: String,
    duration: Number,
    body: String,
    questions: [QuestionSchema],
  },
  branch: {
    type: String,
    required: true,
  },
  isFree: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const AnnouncementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  body: {
    type: String,
    required: true,
  },
  branch: {
    type: String,
    required: true,
    enum: ['Science', 'Literature', 'Economics', 'Technology', 'All'],
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const ContractSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  tokenId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Token',
    required: true,
  },
  startDate: {
    type: Date,
    default: Date.now,
  },
  endDate: {
    type: Date,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  maxDevices: {
    type: Number,
    default: 1,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Créer les modèles
const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Token = mongoose.models.Token || mongoose.model('Token', TokenSchema);
const Lesson = mongoose.models.Lesson || mongoose.model('Lesson', LessonSchema);
const Content = mongoose.models.Content || mongoose.model('Content', ContentSchema);
const Announcement = mongoose.models.Announcement || mongoose.model('Announcement', AnnouncementSchema);
const Contract = mongoose.models.Contract || mongoose.model('Contract', ContractSchema);

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Nettoyer la base
    await Promise.all([
      User.deleteMany({}),
      Token.deleteMany({}),
      Lesson.deleteMany({}),
      Content.deleteMany({}),
      Announcement.deleteMany({}),
      Contract.deleteMany({}),
    ]);

    console.log('🗑️  Database cleaned');

    // Créer des jetons d'activation
    const tokens = await Token.insertMany([
      {
        soldToken: 'ABC12345',
        expiresAt: new Date('2025-12-31'),
      },
      {
        soldToken: 'DEF67890',
        expiresAt: new Date('2025-12-31'),
      },
      {
        soldToken: 'GHI13579',
        expiresAt: new Date('2024-01-31'),
      },
    ]);

    console.log('🔑 Activation tokens created');

    // Créer un utilisateur admin
    const adminUser = await User.create({
      deviceId: 'admin_device',
      firstName: 'Admin',
      lastName: 'System',
      email: 'admin@bac-learning.com',
      password: 'admin123',
      branch: 'Science',
      userType: 3,
    });

    // Créer des leçons
    const lessons = await Lesson.insertMany([
      {
        unitId: 'UNIT-01',
        subjectId: 'MATH-01',
        name: 'Introduction à l\'Algèbre',
        order: 1,
        branch: 'Science',
        subject: 'Mathématiques',
        unit: 'Algèbre',
        description: 'Les bases de l\'algèbre pour débutants',
        duration: 120,
        isPublished: true,
      },
      {
        unitId: 'UNIT-01',
        subjectId: 'MATH-01',
        name: 'Équations du Premier Degré',
        order: 2,
        branch: 'Science',
        subject: 'Mathématiques',
        unit: 'Algèbre',
        description: 'Résolution d\'équations simples',
        duration: 90,
        isPublished: true,
      },
      {
        unitId: 'UNIT-02',
        subjectId: 'PHYS-01',
        name: 'Mécanique Classique',
        order: 1,
        branch: 'Science',
        subject: 'Physique',
        unit: 'Mécanique',
        description: 'Les lois de Newton',
        duration: 150,
        isPublished: true,
      },
    ]);

    console.log('📚 Lessons created');

    // Créer du contenu pour les leçons
    await Content.insertMany([
      {
        lessonId: lessons[0]._id,
        type: 'video',
        order: 1,
        title: 'Introduction aux Variables',
        data: {
          url: 'https://example.com/video1.mp4',
          duration: 300,
        },
        branch: 'Science',
      },
      {
        lessonId: lessons[0]._id,
        type: 'text',
        order: 2,
        title: 'Résumé des Concepts',
        data: {
          body: '<h1>Introduction à l\'Algèbre</h1><p>L\'algèbre est une branche des mathématiques qui...</p>',
        },
        branch: 'Science',
      },
      {
        lessonId: lessons[0]._id,
        type: 'quiz',
        order: 3,
        title: 'Quiz de Vérification',
        data: {
          questions: [
            {
              questionText: "Qu'est-ce qu'une variable en algèbre ?",
              options: [
                { text: "Une valeur fixe", isCorrect: false },
                { text: "Un symbole qui représente une valeur inconnue", isCorrect: true },
                { text: "Une équation", isCorrect: false },
              ],
            },
          ],
        },
        branch: 'Science',
      },
    ]);

    console.log('📝 Content created');

    // Créer des annonces
    await Announcement.insertMany([
      {
        title: 'Examen Blanc Disponible',
        body: 'Un nouvel examen blanc de mathématiques est maintenant disponible dans la section examens.',
        branch: 'Science',
        priority: 'high',
      },
      {
        title: 'Nouveau Contenu Ajouté',
        body: 'Des vidéos supplémentaires sur la mécanique quantique ont été ajoutées.',
        branch: 'Science',
        priority: 'medium',
      },
      {
        title: 'Maintenance Planifiée',
        body: 'Le système sera en maintenance le samedi de 2h à 6h du matin.',
        branch: 'All',
        priority: 'low',
      },
    ]);

    console.log('📢 Announcements created');

    // Créer un utilisateur étudiant avec jeton
    const studentUser = await User.create({
      deviceId: 'student_device_001',
      soldToken: 'ABC12345',
      isTokenConsumed: true,
      firstName: 'John',
      lastName: 'Doe',
      branch: 'Science',
      userType: 1,
    });

    // Marquer le jeton comme utilisé
    await Token.findOneAndUpdate(
      { soldToken: 'ABC12345' },
      {
        deviceId: studentUser.deviceId,
        isConsumed: true,
        consumedAt: new Date(),
      }
    );

    // Créer un contrat pour l'étudiant
    await Contract.create({
      userId: studentUser._id,
      tokenId: tokens[0]._id,
      endDate: new Date('2025-12-31'),
      isActive: true,
    });

    console.log('👤 Student user created with contract');

    console.log('\n✅ Database seeded successfully!');
    console.log('\n🔑 Activation Tokens:');
    console.log('   ABC12345 - Available');
    console.log('   DEF67890 - Available');
    console.log('   GHI13579 - Expired');
    console.log('\n👤 Test Accounts:');
    console.log('   Admin: admin@bac-learning.com / admin123');
    console.log('   Student: Use token "ABC12345" with device ID "student_device_001"');
    console.log('\n🚀 Start the app with: npm run dev');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();