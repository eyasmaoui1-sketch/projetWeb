// ============================================
// GESTION DE LA CONNEXION
// ============================================

let userType = null;

// Récupération des éléments
const clientBtn = document.getElementById('clientBtn');
const agriculteurBtn = document.getElementById('agriculteurBtn');

// Gestion du choix du type d'utilisateur
clientBtn.addEventListener('click', function() {
    userType = 'client';
    clientBtn.classList.add('active');
    agriculteurBtn.classList.remove('active');
});

agriculteurBtn.addEventListener('click', function() {
    userType = 'agriculteur';
    agriculteurBtn.classList.add('active');
    clientBtn.classList.remove('active');
});

// Gestion de la soumission du formulaire
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (!userType) {
        alert('Veuillez choisir le type de compte (Client ou Agriculteur)');
        return;
    }
    
    if (!email || !password) {
        alert('Veuillez remplir tous les champs');
        return;
    }
    
    // Vérifier si l'utilisateur existe dans localStorage
    const users = JSON.parse(localStorage.getItem('biobladi_users')) || [];
    
    const user = users.find(u => u.email === email && u.password === password && u.type === userType);
    
    if (user) {
        // Connexion réussie - Stocker la session
        const session = {
            email: user.email,
            nom: user.nom,
            prenom: user.prenom,
            type: user.type,
            telephone: user.telephone,
            adresse: user.adresse,
            ferme: user.ferme,
            typeProduction: user.typeProduction,
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('biobladi_session', JSON.stringify(session));
        
        // Redirection selon le type d'utilisateur
        if (userType === 'client') {
            window.location.href = '../compte/compte.html';
        } else if (userType === 'agriculteur') {
            window.location.href = '../agriculteur/agriculteur.html';
        }
    } else {
        alert('Email ou mot de passe incorrect, ou type de compte invalide');
    }
});