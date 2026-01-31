
import React from 'react';
import { Course, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'خدماتنا', href: '#services' },
  { label: 'من نحن', href: '#about' },
  { label: 'المستشار الذكي', href: '#ai-advisor' },
];

export const COURSES: Course[] = [
  {
    id: 1,
    title: 'القيادة الإستراتيجية',
    description: 'تطوير مهارات القيادة العليا وإدارة الفرق بفعالية في بيئات العمل المتغيرة.',
    category: 'الإدارة',
    instructor: 'د. أحمد السعيد',
    duration: '12 ساعة',
    image: 'https://picsum.photos/seed/leadership/400/250'
  },
  {
    id: 2,
    title: 'تحليل البيانات المتقدم',
    description: 'تعلم أدوات التحليل الحديثة واستخراج الأفكار من البيانات الضخمة.',
    category: 'التكنولوجيا',
    instructor: 'م. سارة علي',
    duration: '20 ساعة',
    image: 'https://picsum.photos/seed/data/400/250'
  },
  {
    id: 3,
    title: 'التسويق الرقمي الحديث',
    description: 'إتقان استراتيجيات التسويق عبر منصات التواصل الاجتماعي ومحركات البحث.',
    category: 'التسويق',
    instructor: 'أ. خالد منصور',
    duration: '15 ساعة',
    image: 'https://picsum.photos/seed/marketing/400/250'
  }
];

export const SERVICES_LIST = [
  {
    title: 'مجالس تدريبية تخصصية',
    description: 'نقدم دورات تحت إشراف مباشر من مجالس خبراء في كل مجال لضمان الجودة.',
    icon: (
      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'شهادات معتمدة',
    description: 'جميع برامجنا تنتهي بشهادات معترف بها من أرقى الهيئات المحلية والدولية.',
    icon: (
      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'بيئة تعليمية تفاعلية',
    description: 'منصة متكاملة تدعم الفيديوهات الحية، ورش العمل، والاختبارات التفاعلية.',
    icon: (
      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
];
