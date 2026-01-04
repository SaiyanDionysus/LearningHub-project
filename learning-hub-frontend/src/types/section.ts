export interface SectionItem {
    id: number;
    title: string;
    content: string;
    type: 'TEXT' | 'CHECKLIST' | 'QUIZ' | 'INTERACTIVE' | 'IMAGE';
    orderIndex: number;
    metadata?: string;
    imageUrl?: string;
}

export interface Section {
    id: number;
    title: string;
    description: string;
    icon: string;
    gradient: string;
    orderIndex: number;
    items: SectionItem[];
}