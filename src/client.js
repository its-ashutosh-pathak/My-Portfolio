import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
    projectId: '9dyzkm9i',
    dataset: 'production',
    useCdn: true, // set to false if you want to ensure fresh data
    apiVersion: '2023-05-03', // use a UTC date string
});

const builder = imageUrlBuilder(client);

export const urlFor = (source) => {
    return builder.image(source);
};

export const sortByEndingDate = (items) => {
    const parseEndingDate = (dateStr) => {
        if (!dateStr) return 0;
        const parts = dateStr.split(/[-–—]/);
        const endStr = (parts.length > 1 ? parts[1] : parts[0]).trim();
        if (/present/i.test(endStr)) return Infinity;
        const timestamp = Date.parse(endStr);
        return isNaN(timestamp) ? 0 : timestamp;
    };

    return [...items].sort((a, b) => {
        const diff = parseEndingDate(b.date) - parseEndingDate(a.date);
        if (diff !== 0) return diff;
        return new Date(b._createdAt || 0) - new Date(a._createdAt || 0);
    });
};
