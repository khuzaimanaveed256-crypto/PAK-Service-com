const ProfilePage = {
    render: (workerId) => {
        const worker = APP_DATA.workers.find(w => w.id === workerId);
        if (!worker) return `<div class="p-20 text-center text-2xl font-bold">Worker not found</div>`;

        return `
            <div class="relative">
                <!-- Cover Banner -->
                <div class="h-64 md:h-80 w-full relative overflow-hidden">
                    <img src="${worker.banner}" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                </div>

                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
                    <div class="flex flex-col lg:flex-row gap-12">
                        <!-- Left Column: Profile Info -->
                        <div class="flex-1">
                            <div class="bg-white rounded-[3rem] p-8 md:p-12 shadow-premium border border-slate-100 mb-12 animate-fade-up">
                                <div class="flex flex-col md:flex-row gap-8 items-start md:items-center mb-10">
                                    <div class="relative">
                                        <div class="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-white shadow-xl rotate-3 overflow-hidden">
                                            <img src="${worker.image}" alt="${worker.name}" class="w-full h-full object-cover rounded-full">
                                        </div>
                                        <div class="absolute -bottom-2 -right-2 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center border-4 border-white shadow-lg animate-bounce">
                                            <i data-lucide="shield-check" class="w-6 h-6"></i>
                                        </div>
                                    </div>
                                    <div class="flex-1">
                                        <div class="flex flex-wrap items-center gap-4 mb-3">
                                            <h1 class="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">${worker.name}</h1>
                                            <span class="px-4 py-1.5 bg-brand-50 text-brand-600 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2">
                                                <i data-lucide="star" class="w-3 h-3 fill-brand-600"></i> ${worker.rating} Verified Pro
                                            </span>
                                        </div>
                                        <p class="text-2xl text-accent font-bold mb-6">${worker.skill.charAt(0).toUpperCase() + worker.skill.slice(1)} Expert</p>
                                        
                                        <div class="flex flex-wrap gap-6 text-slate-500 font-medium">
                                            <div class="flex items-center gap-2">
                                                <div class="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                                                    <i data-lucide="map-pin" class="w-4 h-4"></i>
                                                </div>
                                                <span>${worker.location}</span>
                                            </div>
                                            <div class="flex items-center gap-2">
                                                <div class="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                                                    <i data-lucide="briefcase" class="w-4 h-4"></i>
                                                </div>
                                                <span>${worker.experience}+ Years Experience</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-slate-100">
                                    <div class="text-center">
                                        <p class="text-3xl font-black text-slate-900 mb-1">${worker.reviews_count}</p>
                                        <p class="text-xs uppercase tracking-widest font-bold text-slate-400">Total Reviews</p>
                                    </div>
                                    <div class="text-center border-x border-slate-100">
                                        <p class="text-3xl font-black text-slate-900 mb-1">98%</p>
                                        <p class="text-xs uppercase tracking-widest font-bold text-slate-400">Success Rate</p>
                                    </div>
                                    <div class="text-center">
                                        <p class="text-3xl font-black text-slate-900 mb-1">~30m</p>
                                        <p class="text-xs uppercase tracking-widest font-bold text-slate-400">Response Time</p>
                                    </div>
                                </div>
                            </div>

                            <!-- About Section -->
                            <div class="space-y-16 animate-fade-up" style="animation-delay: 200ms">
                                <section>
                                    <h2 class="text-3xl font-black text-slate-900 mb-8 flex items-center gap-4">
                                        About Professional <div class="h-1 flex-1 bg-slate-100 rounded-full"></div>
                                    </h2>
                                    <p class="text-slate-500 leading-relaxed text-xl font-medium">
                                        High-end ${worker.skill} services with a focus on precision and quality. With over ${worker.experience} years of expertise in ${worker.city}, I have successfully completed 500+ projects for premium residential and commercial clients. My approach is data-driven, safe, and always customer-first.
                                    </p>
                                </section>

                                <!-- Portfolio Section -->
                                <section>
                                    <h2 class="text-3xl font-black text-slate-900 mb-8 flex items-center gap-4">
                                        Portfolio Gallery <div class="h-1 flex-1 bg-slate-100 rounded-full"></div>
                                    </h2>
                                    <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
                                        ${worker.portfolio.map(img => `
                                            <div class="aspect-square rounded-[2rem] overflow-hidden shadow-premium group cursor-pointer">
                                                <img src="${img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                                            </div>
                                        `).join('')}
                                    </div>
                                </section>

                                <!-- Service Packages -->
                                <section>
                                    <h2 class="text-3xl font-black text-slate-900 mb-8 flex items-center gap-4">
                                        Service Packages <div class="h-1 flex-1 bg-slate-100 rounded-full"></div>
                                    </h2>
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        ${worker.packages.map(pkg => `
                                            <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 hover:border-accent transition-all lift-glow">
                                                <h3 class="text-xl font-bold mb-2">${pkg.name}</h3>
                                                <p class="text-slate-500 text-sm mb-6">${pkg.desc}</p>
                                                <p class="text-2xl font-black text-slate-900">Rs. ${pkg.price}</p>
                                            </div>
                                        `).join('')}
                                    </div>
                                </section>

                                <!-- Reviews Section -->
                                <section class="pb-20">
                                    <h2 class="text-3xl font-black text-slate-900 mb-8 flex items-center gap-4">
                                        Recent Reviews <div class="h-1 flex-1 bg-slate-100 rounded-full"></div>
                                    </h2>
                                    <div class="space-y-6">
                                        ${worker.reviews.map(rev => `
                                            <div class="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                                                <div class="flex justify-between items-start mb-4">
                                                    <div class="flex items-center gap-4">
                                                        <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center font-bold text-slate-400 border border-slate-100">
                                                            ${rev.user.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p class="font-bold text-slate-900">${rev.user}</p>
                                                            <p class="text-xs text-slate-400 font-bold uppercase tracking-widest">${rev.date}</p>
                                                        </div>
                                                    </div>
                                                    <div class="flex gap-1">
                                                        ${Array(rev.rating).fill('<i data-lucide="star" class="w-3 h-3 text-yellow-500 fill-yellow-500"></i>').join('')}
                                                    </div>
                                                </div>
                                                <p class="text-slate-600 font-medium italic leading-relaxed">"${rev.comment}"</p>
                                            </div>
                                        `).join('')}
                                    </div>
                                </section>
                            </div>
                        </div>

                        <!-- Right Column: Sticky Contact Card -->
                        <div class="w-full lg:w-[400px]">
                            <div class="bg-slate-900 text-white rounded-[3rem] p-10 shadow-2xl sticky top-28 border border-white/10 overflow-hidden animate-fade-up" style="animation-delay: 400ms">
                                <div class="absolute top-0 right-0 w-32 h-32 bg-accent/20 blur-3xl rounded-full"></div>
                                
                                <div class="mb-10 text-center">
                                    <p class="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2">Availability: Mon - Sat</p>
                                    <div class="flex items-center justify-center gap-2 mb-4">
                                        <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                        <span class="text-sm font-black uppercase tracking-widest">Available Now</span>
                                    </div>
                                    <p class="text-5xl font-black mb-1">Rs. ${worker.price}</p>
                                    <p class="text-slate-400 text-sm font-medium">Starting service price</p>
                                </div>
                                
                                <div class="space-y-4 mb-10">
                                    <div class="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                                        <div class="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-accent">
                                            <i data-lucide="zap"></i>
                                        </div>
                                        <div>
                                            <p class="font-black text-sm">Instant Booking</p>
                                            <p class="text-xs text-slate-400">Response within 30 minutes</p>
                                        </div>
                                    </div>
                                    <div class="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                                        <div class="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-brand-600">
                                            <i data-lucide="shield-check"></i>
                                        </div>
                                        <div>
                                            <p class="font-black text-sm">Verified Security</p>
                                            <p class="text-xs text-slate-400">Background checked expert</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="flex flex-col gap-4">
                                    <a href="https://wa.me/${worker.phone}" target="_blank" class="w-full py-5 bg-accent text-white rounded-[1.8rem] font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-glow active:scale-95">
                                        <i data-lucide="message-circle" class="w-6 h-6"></i> WhatsApp Chat
                                    </a>
                                    <a href="tel:${worker.phone}" class="w-full py-5 bg-white text-primary rounded-[1.8rem] font-black text-lg flex items-center justify-center gap-3 hover:bg-slate-100 transition-all active:scale-95">
                                        <i data-lucide="phone" class="w-6 h-6"></i> Call Now
                                    </a>
                                </div>
                                
                                <p class="text-center text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-8 flex items-center justify-center gap-2">
                                    <i data-lucide="info" class="w-3 h-3"></i> Payment only after work
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};
