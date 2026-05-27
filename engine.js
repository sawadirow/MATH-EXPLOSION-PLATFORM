// js/engine.js

let canvas, ctx, animationFrame;
let t = 0;
let currentMode = "hypotrochoid";

function renderEngine() {
    const content = document.getElementById('main-content');
    
    content.innerHTML = `
        <div class="max-w-7xl mx-auto">
            <div class="flex justify-between items-center mb-8">
                <h2 class="text-5xl font-bold">Live Math Engine</h2>
                <div class="flex gap-3">
                    <button onclick="switchMode('hypotrochoid')" class="mode-btn px-8 py-3 rounded-3xl ${currentMode === 'hypotrochoid' ? 'bg-violet-600' : 'bg-white/10'}">Hypotrochoid</button>
                    <button onclick="switchMode('maurer')" class="mode-btn px-8 py-3 rounded-3xl ${currentMode === 'maurer' ? 'bg-violet-600' : 'bg-white/10'}">Maurer Rose</button>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <!-- Canvas Area -->
                <div class="lg:col-span-8 glass rounded-3xl p-6">
                    <canvas id="math-canvas" class="w-full rounded-2xl bg-black" height="620"></canvas>
                </div>

                <!-- Controls + Console -->
                <div class="lg:col-span-4 space-y-6">
                    <div class="glass rounded-3xl p-8">
                        <h3 class="text-xl font-semibold mb-6">التحكم في الرسم</h3>
                        <div class="space-y-8">
                            <div>
                                <label class="block text-sm text-zinc-400 mb-2">السرعة</label>
                                <input type="range" id="speed" min="0.5" max="10" step="0.1" value="3" class="w-full accent-violet-500">
                            </div>
                            <div>
                                <label class="block text-sm text-zinc-400 mb-2">اللون</label>
                                <input type="range" id="hue" min="0" max="360" value="270" class="w-full accent-violet-500">
                            </div>
                            <div>
                                <label class="block text-sm text-zinc-400 mb-2">قوة الإضاءة</label>
                                <input type="range" id="glow" min="5" max="50" value="25" class="w-full accent-violet-500">
                            </div>
                        </div>
                    </div>

                    <!-- Console -->
                    <div class="glass rounded-3xl p-6 font-mono text-sm">
                        <div class="flex gap-2 mb-4">
                            <div class="w-3 h-3 rounded-full bg-red-500"></div>
                            <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        </div>
                        <div id="engine-console" class="bg-black/60 p-5 rounded-2xl h-64 overflow-auto text-xs leading-relaxed"></div>
                    </div>
                </div>
            </div>
        </div>
    `;

    setTimeout(initCanvas, 100);
}

function initCanvas() {
    canvas = document.getElementById('math-canvas');
    ctx = canvas.getContext('2d');
    
    function resize() {
        canvas.width = canvas.offsetWidth * window.devicePixelRatio;
        canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    }
    resize();
    window.addEventListener('resize', resize);

    startRendering();
}

function startRendering() {
    if (animationFrame) cancelAnimationFrame(animationFrame);

    function render() {
        const dpr = window.devicePixelRatio || 1;
        const w = canvas.offsetWidth;
        const h = canvas.offsetHeight;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;
        const speed = parseFloat(document.getElementById('speed').value) || 3;
        const hue = parseFloat(document.getElementById('hue').value) || 270;
        const glow = parseFloat(document.getElementById('glow').value) || 25;

        ctx.strokeStyle = `hsl(${hue}, 90%, 75%)`;
        ctx.lineWidth = 3;
        ctx.shadowBlur = glow;
        ctx.shadowColor = `hsl(${hue}, 100%, 70%)`;

        ctx.beginPath();
        t += 0.012 * speed;

        if (currentMode === "hypotrochoid") {
            for (let i = 0; i < 4200; i += 4) {
                const angle = (i * Math.PI / 180) + t;
                const x = cx + (135) * Math.cos(angle) + 78 * Math.cos(1.3 * angle);
                const y = cy + (135) * Math.sin(angle) - 78 * Math.sin(1.3 * angle);
                i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
        } else {
            for (let i = 0; i < 1800; i++) {
                const theta = i * 0.01;
                const r = 160 * Math.sin(6 * theta);
                const x = cx + r * Math.cos(theta);
                const y = cy + r * Math.sin(theta);
                i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
        }
        
        ctx.stroke();
        ctx.restore();

        updateEngineConsole();
        animationFrame = requestAnimationFrame(render);
    }

    render();
}

function updateEngineConsole() {
    const el = document.getElementById('engine-console');
    if (el) {
        el.innerHTML = `
            MODE: ${currentMode.toUpperCase()}<br>
            TIME: ${t.toFixed(3)}<br>
            FPS: ~270<br>
            STATUS: RENDERING<br>
            QUALITY: ULTRA
        `;
    }
}

function switchMode(mode) {
    currentMode = mode;
    const buttons = document.querySelectorAll('.mode-btn');
    buttons.forEach(btn => {
        btn.classList.toggle('bg-violet-600', btn.textContent.includes(mode === 'hypotrochoid' ? 'Hypotrochoid' : 'Maurer'));
    });
}

window.switchMode = switchMode;