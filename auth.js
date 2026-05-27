// js/auth.js

let currentUser = null;

function renderAuthPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="max-w-md mx-auto mt-20 px-4">
            <div class="glass rounded-3xl p-10 text-center">
                <h1 class="text-5xl font-bold mb-2 text-glow">Math Explosion</h1>
                <p class="text-violet-400 mb-10">by Sader Ahmed</p>
                
                <button onclick="googleLogin()" 
                        class="w-full py-5 bg-white text-black rounded-3xl text-lg font-medium mb-4">
                    تسجيل الدخول بـ Google
                </button>
                
                <button onclick="phoneLogin()" 
                        class="w-full py-5 bg-emerald-600 rounded-3xl text-lg font-medium">
                    تسجيل الدخول برقم الهاتف
                </button>
            </div>
        </div>
    `;
}

async function googleLogin() {
    const provider = new firebase.auth.GoogleAuthProvider();
    try {
        const result = await auth.signInWithPopup(provider);
        currentUser = result.user;
        renderDashboard();
    } catch (error) {
        console.error(error);
        alert("خطأ في تسجيل الدخول");
    }
}

function phoneLogin() {
    alert("سيتم إضافته قريباً");
}

window.googleLogin = googleLogin;
window.phoneLogin = phoneLogin;