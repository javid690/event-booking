export const getErrorMessage = (err, fallback = 'Something went wrong') => {
    if (!err) return fallback;
    if (typeof err === 'string') return err;
    if (typeof err.message === 'string') return err.message;
    if (typeof err.response?.data?.message === 'string') return err.response.data.message;
    return fallback;
};

export const getEventImage = (event) => {
    if (!event) return null;
    const url = event.imageUrl || event.image;
    if (!url) return null;
    if (url.startsWith('http') || url.startsWith('data:')) return url;
    const base = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    return url.startsWith('/') ? `${base}${url}` : `${base}/${url}`;
};
