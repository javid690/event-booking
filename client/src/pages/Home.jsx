import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import { getEventImage } from '../utils/helpers';
import { FaCalendarAlt, FaMapMarkerAlt, FaSearch, FaRegClock, FaTicketAlt, FaShieldAlt } from 'react-icons/fa';

const getSeatProgress = (event) => {
    const total = Number(event?.totalSeats) || 0;
    const available = Number(event?.availableSeats) || 0;
    if (total <= 0) return 0;
    return Math.min(100, Math.max(0, (available / total) * 100));
};

const Home = () => {
    const [testimonail, settestimonail] = useState([])
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchEvents = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const { data } = await api.get('/events', {
                params: { search: search.trim() || undefined },
            });

            if (!Array.isArray(data)) {
                throw new Error('Invalid response from server');
            }

            setEvents(data);
        } catch (err) {
            console.error('Error fetching events:', err);
            setEvents([]);
            if (err.code === 'ERR_NETWORK' || !err.response) {
                setError('Cannot reach the server. Make sure the backend is running on port 5000.');
            } else {
                setError(err.response?.data?.message || 'Failed to load events. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    }, [search]);

    useEffect(() => {
        const timeoutId = setTimeout(fetchEvents, 400);
        return () => clearTimeout(timeoutId);
    }, [fetchEvents]);



    // testimonaiol 
    const fecthTestimonial = async () => {
        try {
            const response = await api.get("/testimonials")
            console.log(response.data)
            settestimonail(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fecthTestimonial()
    }, [])


    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <div className="relative bg-black text-white rounded-3xl overflow-hidden mb-12 shadow-2xl">
                <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
                <div className="relative p-10 md:p-20 text-center flex flex-col items-center z-10">
                    <span className="bg-white/20 text-white backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-white/20">Welcome to Eventora</span>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight drop-shadow-lg">
                        Find Your Next <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">Unforgettable</span> Experience
                    </h1>
                    <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        Discover the best tech conferences, late-night music festivals, and hands-on workshops happening directly in your area. Secure your spot today.
                    </p>

                    <div className="w-full max-w-2xl mx-auto relative flex items-center shadow-2xl group">
                        <FaSearch className="absolute left-6 text-gray-500 text-xl group-focus-within:text-black transition-colors" />
                        <input
                            type="text"
                            placeholder="Search events by title..."
                            className="w-full pl-16 pr-6 py-5 rounded-full text-lg text-black bg-white/95 backdrop-blur-sm border-2 border-transparent focus:border-gray-500 focus:outline-none transition-all placeholder-gray-400 font-medium"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Why Choose Us / Features row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 px-4">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-md shadow-gray-200/50">
                        <FaRegClock />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Fast Booking</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">Secure your tickets instantly with our fast streamlined booking infrastructure built for speed.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-md shadow-gray-200/50">
                        <FaTicketAlt />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Seamless Access</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">Download tickets instantly or manage them right from your personal dashboard with easily.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-md shadow-gray-200/50">
                        <FaShieldAlt />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Platform</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">All transactions and registrations are bounded by cutting-edge security and 2FA OTP tech.</p>
                </div>
            </div>

            <div className="flex items-center justify-between mb-8 px-2 border-b border-gray-200 pb-4">
                <h2 className="text-3xl font-extrabold text-gray-900">Upcoming Events</h2>
                <div className="text-gray-500 font-medium">{events.length} results found</div>
            </div>

            {error && (
                <div className="text-center py-8 mb-4">
                    <p className="text-red-600 bg-red-50 border border-red-100 rounded-lg px-6 py-4 inline-block font-medium">{error}</p>
                    <button
                        onClick={fetchEvents}
                        className="block mx-auto mt-4 bg-gray-900 text-white font-semibold px-6 py-2 rounded-lg hover:bg-black transition"
                    >
                        Retry
                    </button>
                </div>
            )}

            {loading ? (
                <div className="text-center py-20 text-xl font-semibold text-gray-600">Loading events...</div>
            ) : !error && events.length === 0 ? (
                <div className="text-center py-20 text-xl text-gray-500">No events found matching your search.</div>
            ) : !error && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event) => {
                        const imageSrc = getEventImage(event);
                        const seatProgress = getSeatProgress(event);

                        return (
                            <div key={event._id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition flex flex-col">
                                <div className="h-48 bg-gray-200 overflow-hidden relative">
                                    {imageSrc ? (
                                        <img
                                            src={imageSrc}
                                            alt={event.title}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                            onError={(e) => {
                                                e.currentTarget.style.display = 'none';
                                            }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-600 font-bold text-2xl">
                                            {event.category || 'Event'}
                                        </div>
                                    )}
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                                        {event.ticketPrice === 0 ? <span className="text-green-600">FREE</span> : <span className="text-gray-900">₹{event.ticketPrice}</span>}
                                    </div>
                                </div>
                                <div className="p-6 flex-grow flex flex-col">
                                    <div className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">{event.category}</div>
                                    <h2 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h2>
                                    <div className="flex flex-col gap-2 mb-4 text-gray-600 text-sm">
                                        <div className="flex items-center gap-2">
                                            <FaCalendarAlt className="text-gray-400" />
                                            <span>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FaMapMarkerAlt className="text-gray-400" />
                                            <span>{event.location}</span>
                                        </div>
                                    </div>
                                    <div className="mt-auto">
                                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                                            <div className="bg-gray-700 h-2 rounded-full" style={{ width: `${seatProgress}%` }}></div>
                                        </div>
                                        <p className="text-xs text-gray-500 mb-4">{event.availableSeats ?? 0} of {event.totalSeats ?? 0} seats remaining</p>
                                        <Link to={`/events/${event._id}`} className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-2 rounded-lg transition">
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* testimonail secction */}
            <section className="mt-24 mb-20">
                <div className="text-center mb-14">
                    <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-semibold">
                        Client Reviews
                    </span>

                    <h2 className="text-4xl font-black text-gray-900 mt-4">
                        What Our Clients Say
                    </h2>

                    <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
                        Thousands of users trust Eventora to discover and book amazing events.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonail.map((item) => (
                        <div
                            key={item.id}
                            className="group relative bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 overflow-hidden"
                        >
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-transparent to-gray-200 opacity-0 group-hover:opacity-100 transition duration-500"></div>

                            <div className="relative z-10">
                                {/* Stars */}
                                <div className="flex gap-1 mb-5 text-yellow-400 text-lg">
                                    {[...Array(item.rating)].map((_, index) => (
                                        <span key={index}>★</span>
                                    ))}
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    {item.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 leading-relaxed mb-8">
                                    {item.description}
                                </p>

                                {/* User */}
                                <div className="flex items-center">
                                    <div className="relative">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
                                        />

                                        <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></span>
                                    </div>

                                    <div className="ml-4">
                                        <h4 className="font-bold text-gray-900">
                                            {item.name}
                                        </h4>

                                        <p className="text-sm text-gray-400">
                                            {item.date}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            {/* Footer Section */}
            <footer className="mt-auto pt-16 pb-8 border-t border-gray-200 text-center">
                <div className="flex justify-center items-center gap-2 mb-4">
                    <FaTicketAlt className="text-gray-800 text-2xl" />
                    <span className="text-xl font-bold text-gray-900">Eventora</span>
                </div>
                <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">
                    The simplest, most dynamic way to manage, discover, and host world-class events in your local city. Let's make memories together.
                </p>
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                    &copy; {new Date().getFullYear()} Eventora Platform. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Home;
