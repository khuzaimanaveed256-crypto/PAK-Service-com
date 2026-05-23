const RegisterPage = {
    render: () => {
        return `
            <div class="max-w-3xl mx-auto px-4 py-12">
                <div class="text-center mb-12">
                    <h1 class="text-4xl font-bold text-slate-900 mb-4">Join as a Service Provider</h1>
                    <p class="text-slate-500">List your skills and start receiving jobs from local customers.</p>
                </div>

                <div class="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
                    <div class="flex border-b border-slate-100">
                        <div class="flex-1 py-4 text-center font-bold text-accent border-b-2 border-accent">1. Personal Info</div>
                        <div class="flex-1 py-4 text-center font-bold text-slate-400">2. Professional Details</div>
                        <div class="flex-1 py-4 text-center font-bold text-slate-400">3. Verification</div>
                    </div>

                    <form class="p-8 md:p-12 space-y-8" onsubmit="event.preventDefault(); alert('Registration submitted for review!'); location.hash = '#';">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div class="space-y-2">
                                <label class="text-sm font-bold text-slate-700">Full Name</label>
                                <input type="text" required placeholder="e.g. Mohammad Ali" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all">
                            </div>
                            <div class="space-y-2">
                                <label class="text-sm font-bold text-slate-700">Phone Number (WhatsApp)</label>
                                <input type="tel" required placeholder="e.g. 03001234567" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all">
                            </div>
                            <div class="space-y-2">
                                <label class="text-sm font-bold text-slate-700">Service Category</label>
                                <select required class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all appearance-none">
                                    <option value="">Select Category</option>
                                    ${APP_DATA.categories.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('')}
                                </select>
                            </div>
                            <div class="space-y-2">
                                <label class="text-sm font-bold text-slate-700">City</label>
                                <select required class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all appearance-none">
                                    <option value="">Select City</option>
                                    ${APP_DATA.cities.map(city => `<option value="${city}">${city}</option>`).join('')}
                                </select>
                            </div>
                            <div class="space-y-2">
                                <label class="text-sm font-bold text-slate-700">Experience (Years)</label>
                                <input type="number" required placeholder="e.g. 5" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all">
                            </div>
                            <div class="space-y-2">
                                <label class="text-sm font-bold text-slate-700">Starting Price (Rs.)</label>
                                <input type="number" required placeholder="e.g. 500" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all">
                            </div>
                        </div>

                        <div class="space-y-2">
                            <label class="text-sm font-bold text-slate-700">Profile Image</label>
                            <div class="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-accent transition-colors cursor-pointer group">
                                <i data-lucide="camera" class="w-10 h-10 text-slate-300 mx-auto mb-2 group-hover:text-accent"></i>
                                <p class="text-sm text-slate-500">Click to upload your professional photo</p>
                            </div>
                        </div>

                        <div class="pt-6">
                            <button type="submit" class="w-full py-4 bg-primary text-white font-bold rounded-2xl text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                                Submit Listing for Approval
                            </button>
                            <p class="text-center text-xs text-slate-400 mt-4">
                                By clicking submit, you agree to our terms of service and professional code of conduct.
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        `;
    }
};
