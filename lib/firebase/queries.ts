import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { getFirebaseDb, isFirebaseConfigured } from './client';
import type {
  CompanyProfile,
  FeaturedWorkItem,
  InquiryInput,
  LandingPageData,
  PortfolioSettings,
  SiteSettings,
  Testimonial,
} from './types';

async function getDocData<T>(collectionName: string, docId: string): Promise<T | null> {
  if (!isFirebaseConfigured()) return null;
  const snap = await getDoc(doc(getFirebaseDb(), collectionName, docId));
  return snap.exists() ? (snap.data() as T) : null;
}

export async function fetchCompanyProfile(): Promise<CompanyProfile | null> {
  return getDocData<CompanyProfile>('settings', 'company');
}

export async function fetchSiteSettings(): Promise<SiteSettings | null> {
  return getDocData<SiteSettings>('settings', 'site');
}

export async function fetchPortfolioSettings(): Promise<PortfolioSettings | null> {
  return getDocData<PortfolioSettings>('settings', 'portfolio');
}

export async function fetchFeaturedWork(limit = 8): Promise<FeaturedWorkItem[]> {
  if (!isFirebaseConfigured()) return [];

  const featuredSnap = await getDocs(
    query(collection(getFirebaseDb(), 'featured_projects'), orderBy('rank', 'asc')),
  );

  const items: FeaturedWorkItem[] = [];

  for (const featuredDoc of featuredSnap.docs) {
    if (items.length >= limit) break;
    const featured = featuredDoc.data() as FeaturedWorkItem;
    const initiativeSnap = await getDoc(doc(getFirebaseDb(), 'initiatives', featured.id));
    items.push({
      ...featured,
      initiative: initiativeSnap.exists() ? initiativeSnap.data() : undefined,
    } as FeaturedWorkItem);
  }

  return items;
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  if (!isFirebaseConfigured()) return [];

  const snap = await getDocs(
    query(
      collection(getFirebaseDb(), 'testimonials'),
      where('featured', '==', true),
      orderBy('order', 'asc'),
    ),
  );

  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Testimonial);
}

export async function fetchLandingPageData(): Promise<LandingPageData> {
  const [company, site, portfolio, featuredWork, testimonials] = await Promise.all([
    fetchCompanyProfile(),
    fetchSiteSettings(),
    fetchPortfolioSettings(),
    fetchFeaturedWork(),
    fetchTestimonials(),
  ]);

  return { company, site, portfolio, featuredWork, testimonials };
}

export async function submitInquiry(input: InquiryInput): Promise<void> {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured');
  }

  await addDoc(collection(getFirebaseDb(), 'inquiries'), {
    name: input.name.trim().slice(0, 100),
    email: input.email.trim().slice(0, 200),
    company: (input.company ?? '').trim().slice(0, 200),
    message: input.message.trim().slice(0, 2000),
    locale: input.locale.slice(0, 5),
    status: 'new',
    createdAt: serverTimestamp(),
  });
}
