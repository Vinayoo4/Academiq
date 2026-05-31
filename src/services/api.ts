// Mock backend using LocalStorage

export type SectionType = 'bio' | 'services' | 'links' | 'testimonials';

export interface Service {
  id: string;
  title: string;
  description: string;
  price?: string;
}

export interface Link {
  id: string;
  title: string;
  url: string;
}

export interface Testimonial {
  id: string;
  author: string;
  content: string;
}

export interface PageContent {
  name: string;
  bio: string;
  services: Service[];
  links: Link[];
  testimonials: Testimonial[];
  visibleSections: Record<SectionType, boolean>;
  layout: string;
}

export interface PageData {
  id: string;
  slug: string;
  userId: string;
  content: PageContent;
  views: number;
  _v: number;
  updatedAt: number;
}

// Initial seed data
const SEED_DATA: Record<string, PageData> = {
  'demo-1': {
    id: 'demo-1',
    slug: 'alice',
    userId: 'user-1',
    views: 120,
    _v: 1,
    updatedAt: Date.now(),
    content: {
      name: 'Alice Cooper',
      bio: 'Freelance Web Designer & Developer based in NYC.',
      services: [
        { id: 's1', title: 'Web Design', description: 'Custom website design tailored to your brand.', price: '$50/hr' },
        { id: 's2', title: 'Frontend Development', description: 'React and Vue development.', price: '$60/hr' }
      ],
      links: [
        { id: 'l1', title: 'Portfolio', url: 'https://example.com' },
        { id: 'l2', title: 'Twitter', url: 'https://twitter.com' }
      ],
      testimonials: [
        { id: 't1', author: 'Bob', content: 'Alice did a fantastic job on our website!' }
      ],
      visibleSections: {
        bio: true,
        services: true,
        links: true,
        testimonials: true
      },
      layout: 'default'
    }
  },
  'demo-2': {
    id: 'demo-2',
    slug: 'bob',
    userId: 'user-2',
    views: 45,
    _v: 1,
    updatedAt: Date.now(),
    content: {
      name: 'Bob Builder',
      bio: 'I build stuff on the internet.',
      services: [
        { id: 's3', title: 'Backend Development', description: 'Node.js and Python APIs.', price: '$70/hr' }
      ],
      links: [
        { id: 'l3', title: 'GitHub', url: 'https://github.com' }
      ],
      testimonials: [],
      visibleSections: {
        bio: true,
        services: true,
        links: true,
        testimonials: false
      },
      layout: 'dark'
    }
  }
};

const STORAGE_KEY = 'blink_page_data';
const SEEDED_KEY = 'blink_page_seeded';

class MockAPI {
  private data: Record<string, PageData>;

  constructor() {
    const stored = localStorage.getItem(STORAGE_KEY);
    const seeded = localStorage.getItem(SEEDED_KEY);

    if (stored && seeded) {
      this.data = JSON.parse(stored);
    } else {
      this.data = { ...SEED_DATA };
      localStorage.setItem(SEEDED_KEY, 'true');
      this.save();
    }
  }

  private save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
  }

  // List all pages
  getAllPages(): PageData[] {
    return Object.values(this.data);
  }

  // Get a page by slug
  getPageBySlug(slug: string): PageData | null {
    const page = Object.values(this.data).find(p => p.slug === slug);
    return page || null;
  }

  // Increment views for a page
  incrementViews(slug: string) {
    const page = this.getPageBySlug(slug);
    if (page) {
      page.views += 1;
      this.save();
    }
  }

  // Check if a slug exists and belongs to another user
  isSlugAvailable(slug: string, excludeId?: string): boolean {
    const existing = this.getPageBySlug(slug);
    if (!existing) return true;
    if (excludeId && existing.id === excludeId) return true;
    return false;
  }

  // Save or update a draft (simulating saving for current user, hardcoded to user-1/demo-1 for simplicity of editor)
  saveDraft(content: PageContent, newSlug?: string) {
    if (this.data['demo-1']) {
       if (newSlug) {
           this.data['demo-1'].slug = newSlug;
       }
       this.data['demo-1'].content = content;
       this.data['demo-1'].updatedAt = Date.now();
       this.data['demo-1']._v = (this.data['demo-1']._v || 1) + 1;
       this.save();
    }
  }

  getDraft(): PageContent | null {
      return this.data['demo-1']?.content || null;
  }

  getDraftSlug(): string {
      return this.data['demo-1']?.slug || '';
  }

  getDraftViews(): number {
      return this.data['demo-1']?.views || 0;
  }

  deletePage(id: string) {
      if (this.data[id]) {
          delete this.data[id];
          this.save();
      }
  }
}

export const api = new MockAPI();
