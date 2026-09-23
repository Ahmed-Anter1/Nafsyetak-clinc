import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://nafsyetak-clinic.vercel.app';
const DEFAULT_TITLE = 'Nafsyetak Clinic | Mental Health & Psychotherapy';
const DEFAULT_DESCRIPTION = 'Nafsyetak Clinic provides professional mental health, psychotherapy, counseling, and online booking services.';

const pageMetadata = {
    '/': { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
    '/services': {
        title: 'Mental Health Services | Nafsyetak Clinic',
        description: 'Explore the mental health, psychotherapy, and counseling services available at Nafsyetak Clinic.'
    },
    '/about': {
        title: 'About Nafsyetak Clinic',
        description: 'Learn about Nafsyetak Clinic and its approach to professional mental health and psychotherapy care.'
    },
    '/blog': {
        title: 'Mental Health Articles | Nafsyetak Clinic',
        description: 'Read practical mental health, wellness, counseling, and psychotherapy articles from Nafsyetak Clinic.'
    },
    '/faq': {
        title: 'Frequently Asked Questions | Nafsyetak Clinic',
        description: 'Find answers to common questions about therapy, appointments, and services at Nafsyetak Clinic.'
    },
    '/contact': {
        title: 'Contact Nafsyetak Clinic',
        description: 'Contact Nafsyetak Clinic for questions about mental health services, therapy, and appointments.'
    }
};

const privatePrefixes = ['/admin', '/profile', '/book', '/login', '/signup', '/forgot-password', '/reset-password'];

const setMeta = (selector, attribute, value) => {
    const element = document.head.querySelector(selector);
    if (element) element.setAttribute(attribute, value);
};

const SeoManager = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const isPrivate = privatePrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
        const isService = pathname.startsWith('/services/');
        const isArticle = pathname.startsWith('/blog/');
        const metadata = pageMetadata[pathname]
            || (isService ? {
                title: 'Therapy Service | Nafsyetak Clinic',
                description: 'View service details and booking information from Nafsyetak Clinic.'
            } : null)
            || (isArticle ? {
                title: 'Mental Health Article | Nafsyetak Clinic',
                description: 'Read this mental health and wellness article from Nafsyetak Clinic.'
            } : null)
            || { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION };

        const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;
        document.title = metadata.title;
        setMeta('meta[name="description"]', 'content', metadata.description);
        setMeta('meta[name="robots"]', 'content', isPrivate ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
        setMeta('meta[property="og:title"]', 'content', metadata.title);
        setMeta('meta[property="og:description"]', 'content', metadata.description);
        setMeta('meta[property="og:url"]', 'content', canonicalUrl);
        setMeta('meta[name="twitter:title"]', 'content', metadata.title);
        setMeta('meta[name="twitter:description"]', 'content', metadata.description);

        const canonical = document.head.querySelector('link[rel="canonical"]');
        if (canonical) canonical.setAttribute('href', canonicalUrl);
    }, [pathname]);

    return null;
};

export default SeoManager;
