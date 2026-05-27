// js/dashboard.js

function renderDashboard() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="flex h-screen">
            <!-- Sidebar -->
            <div class="w-72 glass border-l border-white/10 flex flex-col">
                <div class="p-8">
                    <h1 class="text-4xl font-bold text-glow">Math<span class="text-violet-400">Explosion</span></h1>
                    <p class="text-sm text-zinc-400 mt-1">by Sader Ahmed</p>
                </div>
                
                <div class="flex-1 px-6 py-8 space-y-2">
                    <div onclick="navigate('dashboard')" class="nav-item active px-6 py-4 rounded-3xl cursor-pointer bg-violet-600">🏠 الرئيسية</div>
                    <div onclick="navigate('engine')" class="nav-item px-6 py-4 rounded-3xl cursor-pointer hover:bg-white/10">⚡ Live Engine</div>
                    <div onclick="navigate('creator')" class="nav-item px-6 py-4 rounded-3xl cursor-pointer hover:bg-white/10">✍️ Creator Mode</div>
                    <div onclick="navigate('settings')" class="nav-item px-6 py-4 rounded-3xl cursor-pointer hover:bg-white/10">⚙️ الإعدادات</div>
                </div>
                
                <div class="p-6 text-xs text-zinc-500 text-center border-t border-white/10">
                    Developed by Sader
                </div>
            </div>

            <!-- Main Content -->
            <div class="flex-1 overflow-auto p-10" id="main-content">
                <!-- سيتم ملؤه حسب الصفحة -->
            </div>
        </div>
    `;

    navigate('dashboard');
}

function navigate(page) {
    const content = document.getElementById('main-content');
    
    if (page === 'dashboard') {
        content.innerHTML = `
            <h1 class="text-6xl font-bold mb-4">مرحبا</h1>
            <p class="text-2xl text-zinc-400 mb-12">جاهز نبدأ رحلتنا في الرياضيات التوليدية؟</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
                <div onclick="navigate('engine')" class="glass rounded-3xl p-8 cursor-pointer hover:scale-105 transition glow">
                    <h3 class="text-2xl font-semibold mb-3">Live Math Engine</h3>
                    <p class="text-zinc-400">شاهد معادلات رياضية تتحرك بشكل حي</p>
                </div>
                <div onclick="navigate('creator')" class="glass rounded-3xl p-8 cursor-pointer hover:scale-105 transition glow">
                    <h3 class="text-2xl font-semibold mb-3">Creator Mode</h3>
                    <p class="text-zinc-400">اكتب معادلاتك الخاصة وشوفها تتحرك</p>
                </div>
            </div>
        `;
    }
}

window.navigate = navigate;