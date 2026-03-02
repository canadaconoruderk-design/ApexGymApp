// Apex Gym App - Pro Version Backend v1.0
const globalExercises = [
    { id: 1, name: 'Press de Banca', zone: 'Pecho', icon: '🏋️', machine: 'Banco de Pecho', img: 'assets/bench_press.png' },
    { id: 2, name: 'Aperturas con Mancuernas', zone: 'Pecho', icon: '🦋', machine: 'Mancuernas', img: 'assets/dumbbell_fly.png' },
    { id: 3, name: 'Flexiones de Brazos', zone: 'Pecho', icon: '💪', machine: 'Mancuernas', img: 'assets/pushup.png' },
    { id: 4, name: 'Remo con Barra', zone: 'Espalda', icon: '🚣', machine: 'Mancuernas', img: 'assets/barbell_row.png' },
    { id: 5, name: 'Jalón al Pecho', zone: 'Espalda', icon: '📉', machine: 'Polea Alta', img: 'https://images.unsplash.com/photo-1596357393202-2309e3a6ae62?q=80&w=1000&auto=format&fit=crop' },
    { id: 6, name: 'Sentadillas', zone: 'Piernas', icon: '🦵', machine: 'Rack de Sentadillas', img: 'https://images.unsplash.com/photo-1566241477600-ac026ad43874?q=80&w=1000&auto=format&fit=crop' },
    { id: 7, name: 'Prensa de Piernas', zone: 'Piernas', icon: '🚜', machine: 'Prensa Hidráulica', img: 'https://images.unsplash.com/photo-1434596922112-19c563067271?q=80&w=1000&auto=format&fit=crop' },
    { id: 8, name: 'Press Militar', zone: 'Hombros', icon: '🔺', machine: 'Mancuernas', img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000&auto=format&fit=crop' },
    { id: 9, name: 'Vuelos Laterales', zone: 'Hombros', icon: '🦅', machine: 'Mancuernas', img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop' },
    { id: 10, name: 'Curl de Bíceps', zone: 'Brazos', icon: '🦾', machine: 'Mancuernas', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop' },
    { id: 11, name: 'Tríceps en Polea', zone: 'Brazos', icon: '⚡', machine: 'Polea Alta', img: 'https://images.unsplash.com/photo-1596357393202-2309e3a6ae62?q=80&w=1000&auto=format&fit=crop' },
    { id: 12, name: 'Plancha (Plank)', zone: 'Core', icon: '➖', machine: 'Mancuernas', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop' }
];

function initializeData() {
    const existingUsers = localStorage.getItem('users');
    if (!existingUsers) {
        const initialUsers = [
            {
                email: 'admin@apex.com', pass: 'admin123', name: 'Apex Trainer', role: 'admin'
            },
            {
                email: 'leo@pro.com', pass: 'pro123', name: 'Leonel Messi', dni: '10', role: 'member', kcal: 1250, activeDays: 24, goal: 5000,
                routine: {
                    name: "Plan Élite 7 Días",
                    days: [
                        {
                            title: "Lunes", exercises: [
                                { name: 'Press de Banca', tracking: 'reps', sets: 4, reps: '10-12', weight: '80kg', machine: 'Banco de Pecho', done: false, using: false },
                                { name: 'Aperturas con Mancuernas', tracking: 'reps', sets: 3, reps: '15', weight: '20kg', machine: 'Mancuernas', done: false, using: false }
                            ]
                        },
                        {
                            title: "Martes", exercises: [
                                { name: 'Remo con Barra', tracking: 'reps', sets: 4, reps: '8-10', weight: '70kg', machine: 'Mancuernas', done: false, using: false },
                                { name: 'Jalón al Pecho', tracking: 'time', sets: 1, reps: 'Max Time', rest: 60, weight: '-', machine: 'Polea Alta', done: false, using: false }
                            ]
                        },
                        { title: "Miércoles", exercises: [] },
                        {
                            title: "Jueves", exercises: [
                                { name: 'Sentadillas', tracking: 'reps', sets: 5, reps: '6-8', weight: '120kg', machine: 'Rack de Sentadillas', done: false, using: false },
                                { name: 'Prensa de Piernas', tracking: 'reps', sets: 4, reps: '12', weight: '200kg', machine: 'Prensa Hidráulica', done: false, using: false }
                            ]
                        },
                        {
                            title: "Viernes", exercises: [
                                { name: 'Press Militar', tracking: 'reps', sets: 4, reps: '10', weight: '50kg', machine: 'Mancuernas', done: false, using: false },
                                { name: 'Plancha (Plank)', tracking: 'time', sets: 3, reps: '60s', rest: 30, weight: '-', machine: 'Mancuernas', done: false, using: false }
                            ]
                        },
                        { title: "Sábado", exercises: [] },
                        { title: "Domingo", exercises: [] }
                    ]
                }
            }
        ];
        localStorage.setItem('users', JSON.stringify(initialUsers));
    }

    if (!localStorage.getItem('machines')) {
        const initialMachines = {
            'Banco de Pecho': { total: 2, occupied: 0 },
            'Prensa Hidráulica': { total: 1, occupied: 0 },
            'Polea Alta': { total: 3, occupied: 0 },
            'Mancuernas': { total: 20, occupied: 5 },
            'Rack de Sentadillas': { total: 1, occupied: 0 }
        };
        localStorage.setItem('machines', JSON.stringify(initialMachines));
    }
    if (!localStorage.getItem('globalRoutines')) localStorage.setItem('globalRoutines', JSON.stringify([]));
    if (!localStorage.getItem('customExercises')) localStorage.setItem('customExercises', JSON.stringify([]));
}

initializeData();

// --- API Helpers ---
async function uploadToImgBB(file, apiKey) {
    const formData = new FormData();
    formData.append('image', file);
    try {
        const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, { method: 'POST', body: formData });
        const result = await response.json();
        return result.data.url;
    } catch (e) { return null; }
}

function getMachineStatus(name) {
    const m = JSON.parse(localStorage.getItem('machines'));
    return m[name] || { total: 99, occupied: 0 };
}

function updateMachineUsage(name, delta) {
    const m = JSON.parse(localStorage.getItem('machines'));
    if (m[name]) {
        m[name].occupied = Math.max(0, m[name].occupied + delta);
        localStorage.setItem('machines', JSON.stringify(m));
        return true;
    }
    return false;
}

function suggestAlternative(userEmail, busyName) {
    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(u => u.email === userEmail);
    if (!user || !user.routine) return null;
    for (const day of user.routine.days) {
        const alt = day.exercises.find(ex => ex.name !== busyName && !ex.done && !ex.using && getMachineStatus(ex.machine).occupied < getMachineStatus(ex.machine).total);
        if (alt) return alt;
    }
    return null;
}

// --- Exercise/Routine Storage ---
function addCustomExercise(ex) {
    const custom = JSON.parse(localStorage.getItem('customExercises'));
    custom.push({ ...ex, id: Date.now() });
    localStorage.setItem('customExercises', JSON.stringify(custom));
}

function updateCustomExercise(id, newData) {
    const custom = JSON.parse(localStorage.getItem('customExercises'));
    const idx = custom.findIndex(e => e.id === id);
    if (idx !== -1) {
        custom[idx] = { ...custom[idx], ...newData };
        localStorage.setItem('customExercises', JSON.stringify(custom));
        return true;
    }
    const baseEx = globalExercises.find(e => e.id === id);
    if (baseEx) {
        custom.push({ ...baseEx, ...newData });
        localStorage.setItem('customExercises', JSON.stringify(custom));
        return true;
    }
    return false;
}

function getFullExerciseLib() {
    const custom = JSON.parse(localStorage.getItem('customExercises'));
    const baseCopy = [...globalExercises];
    const finalLib = baseCopy.map(be => {
        const overwritten = custom.find(ce => ce.name === be.name);
        return overwritten || be;
    });
    custom.forEach(ce => {
        if (!finalLib.find(fe => fe.name === ce.name)) finalLib.push(ce);
    });
    return finalLib;
}

// --- Auth & Users ---
function login(email, pass) {
    const u = JSON.parse(localStorage.getItem('users')).find(u => u.email === email && u.pass === pass);
    if (u) { localStorage.setItem('currentUser', JSON.stringify(u)); return u; }
    return null;
}

function getCurrentUser() {
    const u = localStorage.getItem('currentUser');
    return u ? JSON.parse(u) : null;
}

function registerMember(data) {
    const users = JSON.parse(localStorage.getItem('users'));
    if (users.find(u => u.email === data.email)) return null;
    const n = { ...data, role: 'member', kcal: 0, activeDays: 0, goal: 1000, routine: null, using: false, done: false };
    users.push(n);
    localStorage.setItem('users', JSON.stringify(users));
    return n;
}

function register(name, email, pass) { return registerMember({ name, email, pass }); }

function updateMember(email, newData) {
    const users = JSON.parse(localStorage.getItem('users'));
    const i = users.findIndex(u => u.email === email);
    if (i !== -1) {
        users[i] = { ...users[i], ...newData };
        localStorage.setItem('users', JSON.stringify(users));
        const current = getCurrentUser();
        if (current && current.email === email) localStorage.setItem('currentUser', JSON.stringify(users[i]));
        return true;
    }
    return false;
}

function deleteMember(email) {
    const users = JSON.parse(localStorage.getItem('users')).filter(u => u.email !== email);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
}

function logout() { localStorage.removeItem('currentUser'); window.location.href = 'index.html'; }

// --- Routines ---
function getRoutines() { return JSON.parse(localStorage.getItem('globalRoutines')); }
function saveRoutine(r) {
    const rs = getRoutines();
    rs.push(r);
    localStorage.setItem('globalRoutines', JSON.stringify(rs));
}
function updateRoutine(oldName, newData) {
    const rs = getRoutines();
    const i = rs.findIndex(r => r.name === oldName);
    if (i !== -1) {
        rs[i] = newData;
        localStorage.setItem('globalRoutines', JSON.stringify(rs));
        return true;
    }
    return false;
}
function deleteRoutine(name) {
    const rs = getRoutines().filter(r => r.name !== name);
    localStorage.setItem('globalRoutines', JSON.stringify(rs));
    return true;
}
function getAllMembers() { return JSON.parse(localStorage.getItem('users')).filter(u => u.role === 'member'); }
