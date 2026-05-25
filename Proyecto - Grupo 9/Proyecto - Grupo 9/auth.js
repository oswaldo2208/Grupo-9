// Eliana Ruiz - Módulo: Auth & Middleware
function inicializarUsuariosPrueba() {
    // Array de usuarios guardado en LocalStorage
    const usuarios = [
        { usuario: 'estudiante', password: '123', rol: 'Estudiante' },
        { usuario: 'admin', password: '123', rol: 'Administrador' },
        { usuario: 'tutor.aca', password: '123', rol: 'Tutor Académico' },
        { usuario: 'tutor.ext', password: '123', rol: 'Tutor Externo' }
    ];
    if (!localStorage.getItem('usuariosDb')) {
        localStorage.setItem('usuariosDb', JSON.stringify(usuarios));
    }
}

function login(user, pass, role) {
    const usuariosDb = JSON.parse(localStorage.getItem('usuariosDb')) || [];
    
    // Simulación de login buscando en el array
    const usuarioEncontrado = usuariosDb.find(u => u.usuario === user && u.password === pass && u.rol === role);

    if (usuarioEncontrado) {
        // Guardar un token falso y el rol en localStorage
        const fakeToken = btoa(user + Date.now());
        localStorage.setItem('sessionToken', fakeToken);
        localStorage.setItem('sessionRole', role);
        localStorage.setItem('sessionUser', user);
        
        let destino = 'login.html'; 
        // Enrutamiento basado en el rol (Todos los módulos conectados)
        if (role === 'Estudiante') destino = 'seguimiento.html';
        if (role === 'Administrador') destino = 'asignacion.html';
        if (role === 'Tutor Académico') destino = 'convenios.html';
        if (role === 'Tutor Externo') destino = 'evaluacion.html';
        
        return { exito: true, destino: destino };
    }
    return { exito: false };
}

function verificarAcceso(rolesPermitidos) {
    const token = localStorage.getItem('sessionToken');
    const rolActual = localStorage.getItem('sessionRole');

    // Bloquear acceso si no hay sesión iniciada
    if (!token) {
        alert("🔒 Acceso denegado: Por favor, inicie sesión primero.");
        window.location.href = "login.html";
        return;
    }

    // Bloquear acceso si no tiene el rol permitido
    if (!rolesPermitidos.includes(rolActual)) {
        alert(`🔒 Acceso denegado: El rol '${rolActual}' no tiene permiso para ver esta página.`);
        window.location.href = "login.html";
    }
}

function logout() {
    localStorage.removeItem('sessionToken');
    localStorage.removeItem('sessionRole');
    localStorage.removeItem('sessionUser');
    window.location.href = "login.html";
}
