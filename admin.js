const AdminPage = {
    render: () => {
        return `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
                    <div>
                        <h1 class="text-4xl font-bold text-slate-900">Admin Dashboard</h1>
                        <p class="text-slate-500 mt-1">Manage listings and marketplace analytics</p>
                    </div>
                    <div class="flex gap-3">
                        <button class="px-4 py-2 bg-white border border-slate-200 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-slate-50">
                            <i data-lucide="download" class="w-4 h-4"></i> Export Data
                        </button>
                        <button class="px-4 py-2 bg-primary text-white rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-slate-800">
                            <i data-lucide="plus" class="w-4 h-4"></i> Add Worker
                        </button>
                    </div>
                </div>

                <!-- Stats Grid -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
                            <i data-lucide="users"></i>
                        </div>
                        <p class="text-sm text-slate-500">Total Workers</p>
                        <p class="text-2xl font-bold text-slate-900">${APP_DATA.workers.length + 142}</p>
                    </div>
                    <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div class="w-12 h-12 bg-green-50 text-accent rounded-2xl flex items-center justify-center mb-4">
                            <i data-lucide="message-circle"></i>
                        </div>
                        <p class="text-sm text-slate-500">Daily Contacts</p>
                        <p class="text-2xl font-bold text-slate-900">842</p>
                    </div>
                    <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div class="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-4">
                            <i data-lucide="award"></i>
                        </div>
                        <p class="text-sm text-slate-500">Featured Pros</p>
                        <p class="text-2xl font-bold text-slate-900">12</p>
                    </div>
                    <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div class="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-4">
                            <i data-lucide="trending-up"></i>
                        </div>
                        <p class="text-sm text-slate-500">Monthly Revenue</p>
                        <p class="text-2xl font-bold text-slate-900">Rs. 45.2k</p>
                    </div>
                </div>

                <!-- Management Table -->
                <div class="bg-white rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
                    <div class="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 class="font-bold text-slate-900">Recent Listings</h3>
                        <div class="flex gap-2">
                            <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">All</span>
                            <span class="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-xs font-bold hover:bg-slate-200 cursor-pointer">Pending</span>
                        </div>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left">
                            <thead>
                                <tr class="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider">
                                    <th class="px-8 py-4 font-semibold">Provider</th>
                                    <th class="px-8 py-4 font-semibold">Service</th>
                                    <th class="px-8 py-4 font-semibold">Location</th>
                                    <th class="px-8 py-4 font-semibold">Status</th>
                                    <th class="px-8 py-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-100">
                                ${APP_DATA.workers.map(w => `
                                    <tr class="hover:bg-slate-50 transition-colors">
                                        <td class="px-8 py-6">
                                            <div class="flex items-center gap-4">
                                                <img src="${w.image}" class="w-10 h-10 rounded-xl object-cover">
                                                <div>
                                                    <p class="font-bold text-slate-900">${w.name}</p>
                                                    <p class="text-xs text-slate-500">${w.phone}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="px-8 py-6 text-sm text-slate-600">${w.skill.toUpperCase()}</td>
                                        <td class="px-8 py-6 text-sm text-slate-600">${w.city}</td>
                                        <td class="px-8 py-6">
                                            <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase">Active</span>
                                        </td>
                                        <td class="px-8 py-6 text-right">
                                            <div class="flex justify-end gap-2">
                                                <button class="p-2 text-slate-400 hover:text-accent transition-colors"><i data-lucide="edit-2" class="w-4 h-4"></i></button>
                                                <button class="p-2 text-slate-400 hover:text-red-500 transition-colors"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                                                <button class="p-2 text-slate-400 hover:text-blue-500 transition-colors"><i data-lucide="external-link" class="w-4 h-4"></i></button>
                                            </div>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    }
};
