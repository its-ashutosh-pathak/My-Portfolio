import { useEffect } from 'react';

const BASE_URL = 'https://itsashutoshpathak.vercel.app';

export function usePageMeta({ title, description, path = '/' }) {
    useEffect(() => {
        if (title) {
            document.title = title;
        }

        if (description) {
            let metaDesc = document.querySelector('meta[name="description"]');
            if (!metaDesc) {
                metaDesc = document.createElement('meta');
                metaDesc.name = 'description';
                document.head.appendChild(metaDesc);
            }
            metaDesc.content = description;
        }

        const canonicalUrl = `${BASE_URL}${path === '/' ? '/' : path}`;
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = canonicalUrl;
    }, [title, description, path]);
}
