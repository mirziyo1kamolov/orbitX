import { Link } from '@tanstack/react-router';
import { ArrowUpRight, BookOpen, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { courses } from './data';

export function CourseCard({ course }: { course: typeof courses[number] }) {
  return <article className="course-card">
    <Link to="/practice" search={{ course: course.id }} aria-label={`${course.title} kursini ochish`} className={`course-art ${course.id}`}>
      <div className="art-grid" /><span className="course-tag">{course.category}</span><span className="formula">{course.art}</span><span className="formula-small">{course.detail}</span>
    </Link>
    <div className="course-body"><h3>{course.title}</h3><div className="course-meta"><span><BookOpen />{course.lessons} ta dars</span><span><Clock />{course.id === 'math' ? '4 soat 20 daq' : '5 soat 10 daq'}</span></div>
      <div className="course-progress"><span>{course.completed} / {course.lessons} dars yakunlandi</span><span className={course.id === 'math' ? 'text-lilac' : 'text-primary'}>{course.progress}%</span></div><div className="progress-track"><div className={`progress-fill ${course.id === 'math' ? 'lilac' : ''}`} style={{ width: `${course.progress}%` }} /></div>
      <div className="course-footer"><div className="teacher"><span className="teacher-avatar">{course.initials}</span>{course.teacher}</div><Button variant="ghost" size="icon" asChild><Link to="/practice" search={{ course: course.id }} aria-label="Darsni davom ettirish"><ArrowUpRight /></Link></Button></div>
    </div>
  </article>;
}