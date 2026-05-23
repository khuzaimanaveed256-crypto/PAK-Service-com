const APP_DATA = {
    name: 'FixKar',
    tagline: 'KaamWala - Find Trusted Local Services Near You',
    cities: ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad'],
    categories: [
        { id: 'electrician', name: 'Electrician', icon: 'bolt', color: 'bg-yellow-50 text-yellow-600', count: 120 },
        { id: 'plumber', name: 'Plumber', icon: 'wrench', color: 'bg-blue-50 text-blue-600', count: 85 },
        { id: 'ac-repair', name: 'AC Repair', icon: 'snowflake', color: 'bg-cyan-50 text-cyan-600', count: 64 },
        { id: 'tutor', name: 'Home Tutor', icon: 'book-open', color: 'bg-purple-50 text-purple-600', count: 150 },
        { id: 'graphic-designer', name: 'Graphic Designer', icon: 'palette', color: 'bg-pink-50 text-pink-600', count: 42 },
        { id: 'cleaning', name: 'Cleaning', icon: 'sparkles', color: 'bg-green-50 text-green-600', count: 95 },
        { id: 'beautician', name: 'Beautician', icon: 'heart', color: 'bg-rose-50 text-rose-600', count: 78 },
        { id: 'photographer', name: 'Photographer', icon: 'camera', color: 'bg-slate-50 text-slate-600', count: 35 }
    ],
    popularServices: ['AC Repair', 'Electrician', 'Home Tutor', 'Cleaning', 'Makeup Artist', 'Photographer'],
    features: [
        { title: 'Verified Providers', icon: 'shield-check', desc: 'Background checked experts' },
        { title: 'Affordable Prices', icon: 'banknote', desc: 'Best market rates' },
        { title: 'Nearby Experts', icon: 'map-pin', desc: 'Find pros in your area' },
        { title: 'Fast Response', icon: 'zap', desc: 'Connect within minutes' },
        { title: 'Trusted Reviews', icon: 'star', desc: '100% real customer feedback' },
        { title: '24/7 Support', icon: 'headphones', desc: 'We are here to help' }
    ],
    reviews: [
        { name: 'Ahmed Khan', rating: 5, text: 'Great experience! The electrician was professional and fixed the wiring in no time.', image: 'https://i.pravatar.cc/150?u=ahmed' },
        { name: 'Sara Malik', rating: 5, text: 'Best tutor for my kids. Very patient and knowledgeable. Highly recommended!', image: 'https://i.pravatar.cc/150?u=sara' },
        { name: 'Usman Sheikh', rating: 4, text: 'AC repair was quick. The technician knew exactly what the problem was.', image: 'https://i.pravatar.cc/150?u=usman' }
    ],
    workers: [
        {
            id: 'w1',
            name: 'Zia Ul Rehman',
            skill: 'electrician',
            city: 'Karachi',
            location: 'Gulshan-e-Iqbal',
            experience: 8,
            rating: 4.9,
            reviews_count: 142,
            price: 500,
            image: 'https://images.unsplash.com/photo-1540560485458-347454028c11?w=400&fit=crop',
            banner: 'https://images.unsplash.com/photo-1621905252507-b354bcadcabc?w=1200&fit=crop',
            featured: true,
            phone: '+923001234567',
            portfolio: [
                'https://images.unsplash.com/photo-1460518451285-cd7bcaf19591?w=400',
                'https://images.unsplash.com/photo-1558402529-d2638a7023e9?w=400'
            ],
            packages: [
                { name: 'Basic Checkup', price: 500, desc: 'Fault identification and minor fixing' },
                { name: 'Complete Wiring', price: 5000, desc: 'Full room wiring with high-quality materials' }
            ],
            reviews: [
                { user: 'Khurram', rating: 5, comment: 'Excellent service, highly professional.', date: '2 days ago' }
            ]
        },
        {
            id: 'w2',
            name: 'Aslam Pervez',
            skill: 'plumber',
            city: 'Karachi',
            location: 'DHA Phase 5',
            experience: 12,
            rating: 4.8,
            reviews_count: 98,
            price: 700,
            image: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=400&fit=crop',
            banner: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=1200&fit=crop',
            featured: true,
            phone: '+923129876543',
            portfolio: [],
            packages: [],
            reviews: []
        },
        {
            id: 'w3',
            name: 'Kashif Ali',
            skill: 'ac-repair',
            city: 'Islamabad',
            location: 'F-7 Markaz',
            experience: 5,
            rating: 4.7,
            reviews_count: 56,
            price: 1500,
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&fit=crop',
            banner: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=1200&fit=crop',
            featured: false,
            phone: '+923334445556',
            portfolio: [],
            packages: [],
            reviews: []
        }
    ],
    projects: [
        {
            id: 'p1',
            title: 'Zia Ul Rehman Service Suite',
            desc: 'A premium full-stack services platform built for a high-end client in Karachi. Features real-time booking and WhatsApp integration.',
            category: 'Web Development / Services Platform',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
            link: '#'
        },
        {
            id: 'p2',
            title: 'Karachi Home Care App',
            desc: 'Mobile-first marketplace connecting 500+ professionals with households in Karachi.',
            category: 'Mobile App / Marketplace',
            image: 'https://images.unsplash.com/photo-1551288049-bbbda5366391?w=800&q=80',
            link: '#'
        }
    ]
};
