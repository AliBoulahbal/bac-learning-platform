import { Clock, BookOpen, Users, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  branch: string;
  duration: number;
  totalStudents: number;
  chapters: number;
  isFree: boolean;
  image?: string;
  className?: string;
}

export function CourseCard({
  id,
  title,
  description,
  category,
  branch,
  duration,
  totalStudents,
  chapters,
  isFree,
  image,
  className,
}: CourseCardProps) {
  return (
    <Link href={`/courses/${id}`}>
      <div className={cn(
        "group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1",
        className
      )}>
        {/* Course Image */}
        <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden">
          {image ? (
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-white/80" />
            </div>
          )}
          
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-800">
              {category}
            </span>
          </div>
          
          {/* Branch Badge */}
          <div className="absolute top-3 right-3">
            <span className={cn(
              "px-3 py-1 rounded-full text-xs font-semibold text-white",
              branch === 'Science' ? 'bg-blue-600' :
              branch === 'Literature' ? 'bg-purple-600' :
              branch === 'Economics' ? 'bg-green-600' :
              'bg-orange-600'
            )}>
              {branch}
            </span>
          </div>
          
          {/* Free/Premium Badge */}
          {!isFree && (
            <div className="absolute bottom-3 right-3">
              <Lock className="w-5 h-5 text-white" />
            </div>
          )}
        </div>
        
        {/* Course Content */}
        <div className="p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1">
            {title}
          </h3>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {description}
          </p>
          
          {/* Stats */}
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{duration}h</span>
              </div>
              
              <div className="flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                <span>{chapters} chapitres</span>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{totalStudents}</span>
            </div>
          </div>
        </div>
        
        {/* Action Button */}
        <div className="px-6 pb-6">
          <button className={cn(
            "w-full py-2.5 rounded-lg font-medium text-sm transition-colors",
            isFree 
              ? "bg-blue-600 text-white hover:bg-blue-700" 
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          )}>
            {isFree ? 'Commencer le cours' : 'Acheter le cours'}
          </button>
        </div>
      </div>
    </Link>
  );
}