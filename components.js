const Components = {
    CategoryCard: (category) => `
        <a href="#category/${category.id}" class="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-premium hover:shadow-glow flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-2">
            <div class="w-20 h-20 ${category.color} rounded-3xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-lg">
                <i data-lucide="${category.icon}" class="w-10 h-10"></i>
            </div>
            <h3 class="font-poppins font-bold text-slate-900 text-lg tracking-tight">${category.name}</h3>
            <p class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-2">${category.count || 0} Experts</p>
        </a>
    `,

    WorkerCard: (worker) => `
        <div class="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[28px] overflow-hidden group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(37,99,235,0.2)] transition-all duration-500 flex flex-col h-full">
            <!-- Image Area -->
            <div class="relative h-56 overflow-hidden shrink-0">
                <img src="${worker.image}" alt="${worker.name}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                <div class="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-transparent to-transparent opacity-90"></div>
                
                <div class="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-white flex items-center gap-1.5 border border-white/10">
                    <i data-lucide="star" class="w-3.5 h-3.5 text-yellow-400 fill-yellow-400"></i>
                    ${worker.rating}
                </div>
            </div>
            
            <!-- Content Area -->
            <div class="p-6 flex-1 flex flex-col">
                <div class="flex items-center gap-2 mb-1">
                    <h3 class="font-poppins font-bold text-xl text-white tracking-tight">${worker.name}</h3>
                    <i data-lucide="badge-check" class="w-5 h-5 text-blue-400"></i>
                </div>
                
                <div class="space-y-3 mt-5 mb-6">
                    <div class="flex items-center gap-3 text-slate-300 text-sm font-medium">
                        <i data-lucide="map-pin" class="w-4 h-4 text-slate-400"></i>
                        <span>${worker.location}, ${worker.city}</span>
                    </div>
                    <div class="flex items-center gap-3 text-slate-300 text-sm font-medium">
                        <i data-lucide="award" class="w-4 h-4 text-slate-400"></i>
                        <span>${worker.experience} Years Experience</span>
                    </div>
                    <div class="flex items-center gap-3 text-slate-300 text-sm font-medium">
                        <i data-lucide="briefcase" class="w-4 h-4 text-slate-400"></i>
                        <span class="capitalize">${worker.category}</span>
                    </div>
                </div>

                <div class="mt-auto pt-5 border-t border-white/10 flex items-center justify-between">
                    <div>
                        <p class="text-[10px] uppercase tracking-widest text-slate-400 mb-1">Starting from</p>
                        <p class="text-lg font-poppins font-bold text-white">Rs. ${worker.price}</p>
                    </div>
                    <a href="#worker/${worker.id}" class="px-6 py-2.5 bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white border border-blue-500/30 rounded-xl font-semibold text-sm transition-all shadow-[0_0_15px_rgba(37,99,235,0.15)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)]">
                        View Details
                    </a>
                </div>
            </div>
        </div>
    `,

    FeatureCard: (feature) => `
        <div class="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-premium hover:shadow-glow transition-all duration-500 group">
            <div class="w-16 h-16 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <i data-lucide="${feature.icon}" class="w-8 h-8"></i>
            </div>
            <h3 class="text-2xl font-poppins font-bold text-slate-900 mb-4 tracking-tight">${feature.title}</h3>
            <p class="text-slate-500 font-medium leading-relaxed">${feature.desc}</p>
        </div>
    `,

    ReviewCard: (review) => `
        <div class="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-premium">
            <div class="flex items-center gap-4 mb-8">
                <img src="${review.image}" class="w-14 h-14 rounded-full border-2 border-white shadow-lg">
                <div>
                    <h4 class="font-poppins font-bold text-slate-900">${review.name}</h4>
                    <div class="flex gap-1 mt-1">
                        ${Array(review.rating).fill('<i data-lucide="star" class="w-3 h-3 text-yellow-500 fill-yellow-500"></i>').join('')}
                    </div>
                </div>
            </div>
            <p class="text-slate-600 font-medium italic leading-relaxed">"${review.text}"</p>
        </div>
    `,

    SectionHeading: (title, subtitle, actionText = '', actionLink = '#') => `
        <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
            <div class="max-w-3xl">
                <h2 class="text-5xl md:text-6xl font-poppins font-bold text-slate-900 tracking-tight leading-none mb-6">${title}</h2>
                <div class="h-2 w-24 bg-secondary rounded-full mb-8"></div>
                <p class="text-slate-500 text-xl font-medium leading-relaxed">${subtitle}</p>
            </div>
            ${actionText ? `
                <a href="${actionLink}" class="group px-10 py-5 bg-white border border-slate-100 rounded-[2.5rem] font-bold text-slate-900 flex items-center gap-3 hover:bg-slate-50 transition-all shadow-premium">
                    ${actionText} <i data-lucide="arrow-right" class="w-5 h-5 transition-transform group-hover:translate-x-2"></i>
                </a>
            ` : ''}
        </div>
    `
};
