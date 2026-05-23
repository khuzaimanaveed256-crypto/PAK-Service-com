const HomePage = {
    render: () => {
        return `
            <!-- Hero Section -->
            <section class="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center justify-center bg-[#06102b]">
                <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.2),transparent_60%)] pointer-events-none"></div>
                
                <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center text-center">
                    
                    <!-- Avatars Badge -->
                    <div class="inline-flex items-center gap-3 px-5 py-2.5 bg-white/5 backdrop-blur-xl rounded-full border border-white/10 mb-10 shadow-[0_0_30px_rgba(37,99,235,0.2)] reveal">
                        <div class="flex -space-x-2">
                            <img src="https://i.pravatar.cc/100?img=11" class="w-7 h-7 rounded-full border border-[#06102b]" alt="user">
                            <img src="https://i.pravatar.cc/100?img=12" class="w-7 h-7 rounded-full border border-[#06102b]" alt="user">
                            <img src="https://i.pravatar.cc/100?img=13" class="w-7 h-7 rounded-full border border-[#06102b]" alt="user">
                        </div>
                        <span class="text-xs font-semibold text-white tracking-wide">Trusted by 500+ customers</span>
                    </div>

                    <!-- Heading & Subtitle -->
                    <h1 class="text-5xl md:text-7xl font-poppins font-bold text-white leading-[1.1] tracking-tight mb-8 reveal" style="transition-delay: 100ms;">
                        Find Trusted Services <br class="hidden md:block"/> Near You
                    </h1>
                    <p class="text-lg md:text-xl text-slate-300 font-medium mb-12 max-w-2xl leading-relaxed reveal" style="transition-delay: 200ms;">
                        Electricians, plumbers, tutors, AC repair & more — all verified and ready to help in one place.
                    </p>
                    
                    <!-- Centered Search Bar -->
                    <div class="w-full max-w-3xl bg-white/10 backdrop-blur-2xl p-2 rounded-[2.5rem] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex flex-col sm:flex-row gap-2 mb-10 reveal" style="transition-delay: 300ms;">
                        <div class="flex-1 flex items-center gap-3 px-5 py-3 border-b sm:border-b-0 sm:border-r border-white/20">
                            <i data-lucide="map-pin" class="w-5 h-5 text-slate-300"></i>
                            <select class="w-full bg-transparent focus:outline-none text-white font-medium text-sm appearance-none cursor-pointer [&>option]:text-slate-900">
                                <option value="">Karachi, Pakistan</option>
                                ${APP_DATA.cities.map(city => `<option value="${city}">${city}</option>`).join('')}
                            </select>
                        </div>
                        <div class="flex-[1.5] flex items-center gap-3 px-5 py-3">
                            <i data-lucide="search" class="w-5 h-5 text-slate-300"></i>
                            <input type="text" placeholder="What service do you need?" class="w-full bg-transparent focus:outline-none text-white font-medium text-sm placeholder:text-slate-400">
                        </div>
                        <button class="bg-secondary text-white px-10 py-4 rounded-[2rem] font-bold text-sm hover:bg-blue-600 transition-all active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.4)] whitespace-nowrap">
                            Search
                        </button>
                    </div>

                    <!-- Category Pills -->
                    <div class="flex flex-wrap justify-center gap-4 reveal" style="transition-delay: 400ms;">
                        ${APP_DATA.categories.slice(0, 5).map(cat => `
                            <a href="#category/${cat.id}" class="px-5 py-2.5 bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-white/90 text-sm font-semibold hover:bg-white/20 hover:-translate-y-1 transition-all flex items-center gap-2 shadow-lg">
                                <i data-lucide="${cat.icon}" class="w-4 h-4 text-secondary"></i> ${cat.name}
                            </a>
                        `).join('')}
                    </div>
                    
                </div>
            </section>


            <!-- Popular Categories -->
            <section class="py-32 bg-white">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
                    ${Components.SectionHeading('Popular Categories', 'Discover hand-picked experts vetted for high-trust and exceptional delivery.')}
                    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                        ${APP_DATA.categories.slice(0, 6).map(cat => Components.CategoryCard(cat)).join('')}
                    </div>
                </div>
            </section>

            <!-- Why Choose Us -->
            <section class="py-32 bg-slate-50">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
                    <div class="text-center mb-20">
                        <h2 class="text-5xl md:text-6xl font-poppins font-bold text-slate-900 mb-6 tracking-tight">Why Choose FixKar?</h2>
                        <p class="text-slate-500 text-xl font-medium">The most reliable platform for your home and professional needs.</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        ${APP_DATA.features.map(f => Components.FeatureCard(f)).join('')}
                    </div>
                </div>
            </section>

            <!-- Featured Experts -->
            <section class="py-32 bg-gradient-to-b from-[#06102b] to-[#020617] relative border-y border-white/5">
                <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.08),transparent_50%)] pointer-events-none"></div>
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 reveal">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-poppins font-bold text-white mb-4 tracking-tight">Top Rated Professionals Near You</h2>
                        <p class="text-slate-400 text-lg max-w-2xl mx-auto font-medium">Discover the highest-rated experts ready to help you today.</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        ${APP_DATA.workers.filter(w => w.featured).slice(0, 3).map(w => Components.WorkerCard(w)).join('')}
                    </div>
                </div>
            </section>

            <!-- How It Works -->
            <section class="py-32 bg-primary text-white overflow-hidden relative">
                <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.1),transparent)]"></div>
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative reveal text-center">
                    <h2 class="text-5xl md:text-6xl font-poppins font-bold mb-20 tracking-tight">How It Works</h2>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-16">
                        <div class="flex flex-col items-center">
                            <div class="w-20 h-20 bg-secondary rounded-[2rem] flex items-center justify-center mb-8 shadow-glow text-white text-3xl font-black">1</div>
                            <h3 class="text-2xl font-bold mb-4">Search Service</h3>
                            <p class="text-slate-400 font-medium leading-relaxed">Find exactly what you need with our advanced filters and search.</p>
                        </div>
                        <div class="flex flex-col items-center">
                            <div class="w-20 h-20 bg-accent rounded-[2rem] flex items-center justify-center mb-8 shadow-glow text-white text-3xl font-black">2</div>
                            <h3 class="text-2xl font-bold mb-4">Connect</h3>
                            <p class="text-slate-400 font-medium leading-relaxed">Instantly chat with providers on WhatsApp or call them directly.</p>
                        </div>
                        <div class="flex flex-col items-center">
                            <div class="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center mb-8 border border-white/10 text-white text-3xl font-black">3</div>
                            <h3 class="text-2xl font-bold mb-4">Get Work Done</h3>
                            <p class="text-slate-400 font-medium leading-relaxed">Sit back and relax while our trusted pros handle the rest.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Reviews -->
            <section class="py-32 bg-slate-50 overflow-hidden">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
                    <div class="text-center mb-20">
                        <h2 class="text-5xl md:text-6xl font-poppins font-bold text-slate-900 mb-6 tracking-tight">What Our Customers Say</h2>
                        <p class="text-slate-500 text-xl font-medium">Join thousands of satisfied residents across Pakistan.</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        ${APP_DATA.reviews.map(r => Components.ReviewCard(r)).join('')}
                    </div>
                </div>
            </section>

            <!-- Mobile App Banner -->
            <section class="py-20 px-4 reveal">
                <div class="max-w-7xl mx-auto bg-gradient-to-br from-secondary to-blue-700 rounded-[4rem] p-16 md:p-32 relative overflow-hidden text-white shadow-2xl">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div class="relative z-10">
                            <h2 class="text-5xl md:text-7xl font-poppins font-bold mb-10 tracking-tight leading-tight">Book Services From <br> Your Phone</h2>
                            <p class="text-white/80 text-xl mb-16 leading-relaxed font-medium">Download the FixKar app for faster bookings, live tracking, and exclusive discounts.</p>
                            <div class="flex flex-wrap gap-6">
                                <button class="px-10 py-5 bg-primary text-white font-bold rounded-2xl flex items-center gap-3 hover:scale-105 transition-all">
                                    <i data-lucide="play" class="w-6 h-6 fill-white"></i> Google Play
                                </button>
                                <button class="px-10 py-5 bg-white text-secondary font-bold rounded-2xl flex items-center gap-3 hover:scale-105 transition-all">
                                    <i data-lucide="apple" class="w-6 h-6 fill-secondary"></i> App Store
                                </button>
                            </div>
                        </div>
                        <div class="hidden lg:block relative z-10">
                            <div class="w-full h-[500px] bg-white/10 backdrop-blur-2xl rounded-[3rem] border border-white/20 flex items-center justify-center">
                                <i data-lucide="smartphone" class="w-32 h-32 text-white opacity-20"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
};
