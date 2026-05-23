const CategoryPage = {
    render: (categoryId) => {
        const category = APP_DATA.categories.find(c => c.id === categoryId) || { name: 'Premium Services', id: 'all' };
        const workers = categoryId === 'all' 
            ? APP_DATA.workers 
            : APP_DATA.workers.filter(w => w.skill === categoryId);

        return `
            <div class="bg-white border-b border-slate-100 py-16">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">
                        <a href="#" class="hover:text-accent transition-colors">Marketplace</a>
                        <i data-lucide="chevron-right" class="w-3 h-3"></i>
                        <span class="text-slate-900">${category.name}</span>
                    </div>
                    <h1 class="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">${category.name} <span class="text-accent">Experts</span></h1>
                    <p class="text-slate-500 mt-4 text-lg font-medium">${workers.length} hand-picked verified professionals available in Pakistan.</p>
                </div>
            </div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div class="flex flex-col lg:flex-row gap-16">
                    <!-- Premium Filters Sidebar -->
                    <aside class="w-full lg:w-72 space-y-12">
                        <div>
                            <h3 class="font-black text-slate-900 text-xs uppercase tracking-widest mb-6">Filter by City</h3>
                            <div class="space-y-3">
                                ${APP_DATA.cities.map(city => `
                                    <label class="flex items-center gap-4 cursor-pointer group">
                                        <div class="relative flex items-center justify-center">
                                            <input type="checkbox" class="peer appearance-none w-6 h-6 rounded-lg border-2 border-slate-200 checked:bg-accent checked:border-accent transition-all">
                                            <i data-lucide="check" class="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity"></i>
                                        </div>
                                        <span class="text-slate-600 font-bold group-hover:text-slate-900 transition-colors">${city}</span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>

                        <div>
                            <h3 class="font-black text-slate-900 text-xs uppercase tracking-widest mb-6">Price Range</h3>
                            <div class="flex items-center gap-3">
                                <div class="relative flex-1">
                                    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">MIN</span>
                                    <input type="number" placeholder="500" class="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/10">
                                </div>
                                <div class="relative flex-1">
                                    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">MAX</span>
                                    <input type="number" placeholder="5000" class="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/10">
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 class="font-black text-slate-900 text-xs uppercase tracking-widest mb-6">Minimum Rating</h3>
                            <div class="space-y-3">
                                ${[4.5, 4.0, 3.5].map(r => `
                                    <label class="flex items-center gap-4 cursor-pointer group">
                                        <div class="relative flex items-center justify-center">
                                            <input type="radio" name="rating" class="peer appearance-none w-6 h-6 rounded-full border-2 border-slate-200 checked:border-accent transition-all">
                                            <div class="absolute w-2.5 h-2.5 bg-accent rounded-full opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                                        </div>
                                        <span class="text-slate-600 font-bold group-hover:text-slate-900 flex items-center gap-2">
                                            ${r}+ <i data-lucide="star" class="w-3 h-3 text-yellow-500 fill-yellow-500"></i>
                                        </span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                    </aside>

                    <!-- Main List -->
                    <div class="flex-1">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                            <p class="text-slate-500 font-bold text-sm uppercase tracking-widest">Showing <span class="text-slate-900">${workers.length}</span> Results</p>
                            <div class="flex items-center gap-4 px-6 py-3 bg-white border border-slate-100 rounded-2xl shadow-sm">
                                <span class="text-xs font-black text-slate-400 uppercase tracking-widest">Sort by</span>
                                <select class="text-sm font-black bg-transparent focus:outline-none border-none cursor-pointer">
                                    <option>Top Rated</option>
                                    <option>Nearest First</option>
                                    <option>Price: Low to High</option>
                                    <option>Newest Members</option>
                                </select>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            ${workers.length > 0 
                                ? workers.map(w => Components.WorkerCard(w)).join('') 
                                : `
                                    <div class="col-span-full py-32 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                                        <div class="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-premium">
                                            <i data-lucide="search-x" class="w-10 h-10 text-slate-300"></i>
                                        </div>
                                        <h3 class="text-3xl font-black text-slate-900 mb-2">No results found</h3>
                                        <p class="text-slate-500 font-medium">Try adjusting your filters or searching in a different city.</p>
                                    </div>
                                `
                            }
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};
