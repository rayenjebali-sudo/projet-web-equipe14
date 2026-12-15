/* ===== FitZone - script.js ===== */
const $ = id => document.getElementById(id);   // raccourci pour getElementById
 
/* ---------- Validation : outils ---------- */
// Colore le champ (vert/rouge) et affiche le message d'erreur dessous
function setEtat(champ, ok, msg) {
  const el = $(champ), err = $('err-' + champ);
  if (el) { el.classList.toggle('valide', ok); el.classList.toggle('invalide', !ok); }
  if (err) err.textContent = ok ? '' : msg;
  return ok;
}
 
/* ---------- Fonctions de vérification ---------- */
function verifierNom() {
  const re = /^[A-Za-zÀ-ÿ' -]{2,}$/;
  const a = setEtat('nom', re.test($('nom').value.trim()), 'Nom invalide (2 lettres minimum).');
  const b = setEtat('prenom', re.test($('prenom').value.trim()), 'Prénom invalide (2 lettres minimum).');
  return a && b;
}
function verifierEmail() {
  return setEtat('email', /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test($('email').value.trim()), 'Email invalide (ex: nom@domaine.com).');
}
function verifierTelephone() {
  const tel = $('telephone').value.replace(/\s/g, '');
  return setEtat('telephone', /^(\+216)?[0-9]{8}$/.test(tel), 'Téléphone invalide (8 chiffres, ex: 22 123 456).');
}
function verifierDate() {
  const v = $('naissance').value, d = new Date(v), auj = new Date();
  let ok = v !== '' && d < auj;
  let msg = 'Date de naissance obligatoire et passée.';
  if (ok) {
    const age = (auj - d) / (365.25 * 24 * 3600 * 1000);
    if (age < 14) { ok = false; msg = 'Âge minimum : 14 ans.'; }
  }
  return setEtat('naissance', ok, msg);
}
function verifierGenre() {
  const ok = Array.from(document.getElementsByName('genre')).some(r => r.checked);
  $('err-genre').textContent = ok ? '' : 'Veuillez choisir un genre.';
  return ok;
}
function verifierInterets() {
  const ok = Array.from(document.getElementsByName('interets')).some(c => c.checked);
  $('err-interets').textContent = ok ? '' : 'Choisissez au moins un centre d\'intérêt.';
  return ok;
}
function verifierMessage() {
  return setEtat('message', $('message').value.trim().length >= 10, 'Message trop court (10 caractères minimum).');
}
 
/* ---------- Soumission ---------- */
function validerFormulaire(event) {
  event.preventDefault();                       // empêche l'envoi réel
  // on exécute TOUTES les vérifications pour afficher toutes les erreurs
  const resultats = [verifierNom(), verifierEmail(), verifierTelephone(), verifierDate(),
                     verifierGenre(), verifierInterets(), verifierMessage()];
  if (resultats.every(r => r)) {
    afficherDansTableau();
    viderFormulaire();
    $('succes').textContent = 'Inscription enregistrée avec succès !';
  } else {
    $('succes').textContent = '';
  }
}
 
function afficherDansTableau() {
  const genre = Array.from(document.getElementsByName('genre')).find(r => r.checked).value;
  const interets = Array.from(document.getElementsByName('interets')).filter(c => c.checked).map(c => c.value).join(', ');
  const valeurs = [$('nom').value.trim(), $('prenom').value.trim(), $('email').value.trim(),
                   $('telephone').value.trim(), $('naissance').value, genre, interets, $('message').value.trim()];
  const tr = document.createElement('tr');
  valeurs.forEach(v => { const td = document.createElement('td'); td.textContent = v; tr.appendChild(td); });
  const td = document.createElement('td');
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'btn-suppr'; btn.textContent = 'Supprimer';
  btn.addEventListener('click', supprimerLigne);
  td.appendChild(btn); tr.appendChild(td);
  $('corps-tableau').appendChild(tr);
  majTableauVide();
}
 
function viderFormulaire() {
  $('form-inscription').reset();
  document.querySelectorAll('.valide,.invalide').forEach(e => e.classList.remove('valide', 'invalide'));
  document.querySelectorAll('.erreur').forEach(e => e.textContent = '');
}
 
function supprimerLigne(event) {
  event.target.closest('tr').remove();
  majTableauVide();
}
function majTableauVide() {
  $('tableau-vide').style.display = $('corps-tableau').children.length ? 'none' : 'block';
}
 
/* ---------- Calculateur IMC ---------- */
function calculerIMC(event) {
  event.preventDefault();
  const p = parseFloat($('poids').value), t = parseFloat($('taille').value) / 100;
  if (!(p > 0 && t > 0)) { $('imc-resultat').textContent = 'Entrez des valeurs valides.'; return; }
  const imc = p / (t * t);
  const cat = imc < 18.5 ? 'Insuffisance pondérale' : imc < 25 ? 'Poids normal' : imc < 30 ? 'Surpoids' : 'Obésité';
  $('imc-resultat').textContent = 'IMC : ' + imc.toFixed(1) + ' → ' + cat;
}
 
/* ---------- Compteurs animés ---------- */
function animerCompteur(el) {
  const cible = +el.dataset.cible; let n = 0;
  const pas = Math.max(1, Math.ceil(cible / 80));
  const t = setInterval(() => { n += pas; if (n >= cible) { n = cible; clearInterval(t); } el.textContent = n; }, 25);
}
 
/* ---------- Initialisation (une fois la page chargée) ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Menu mobile
  const btn = $('menu-btn');
  if (btn) btn.addEventListener('click', () => {
    const ouvert = $('menu').classList.toggle('ouvert');
    btn.setAttribute('aria-expanded', ouvert);
  });
 
  // Animations au scroll + compteurs (IntersectionObserver)
  const obs = new IntersectionObserver(entrees => entrees.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    if (e.target.classList.contains('compteur')) animerCompteur(e.target);
    obs.unobserve(e.target);
  }), { threshold: 0.3 });
  document.querySelectorAll('.reveal,.compteur').forEach(e => obs.observe(e));
 
  // FAQ interactive
  document.querySelectorAll('.faq-question').forEach(q => q.addEventListener('click', () => {
    const rep = q.nextElementSibling, ouvert = q.getAttribute('aria-expanded') === 'true';
    q.setAttribute('aria-expanded', !ouvert);
    rep.classList.toggle('ouvert', !ouvert);
    rep.style.maxHeight = ouvert ? '0' : rep.scrollHeight + 'px';
  }));
 
  // IMC
  if ($('imc-form')) $('imc-form').addEventListener('submit', calculerIMC);
 
  // Formulaire d'inscription
  if ($('form-inscription')) {
    $('form-inscription').addEventListener('submit', validerFormulaire);
    $('form-inscription').addEventListener('reset', () => setTimeout(viderFormulaire, 0));
    $('nom').addEventListener('blur', verifierNom);
    $('prenom').addEventListener('blur', verifierNom);
    $('email').addEventListener('blur', verifierEmail);
    $('telephone').addEventListener('blur', verifierTelephone);
    $('naissance').addEventListener('change', verifierDate);
    $('message').addEventListener('blur', verifierMessage);
    document.getElementsByName('genre').forEach(r => r.addEventListener('change', verifierGenre));
    document.getElementsByName('interets').forEach(c => c.addEventListener('change', verifierInterets));
  }
});
 