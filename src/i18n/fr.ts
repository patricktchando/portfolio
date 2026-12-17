// Textes du site en français. Les mêmes clés existent dans en.ts.
export const fr = {
  meta: {
    title: 'Senior Dev iTech – Portfolio',
    description: 'Développeur DevOps & IoT et formateur, basé à Douala (Cameroun).',
  },
  nav: {
    services: 'Services',
    projects: 'Projets',
    method: 'Méthode',
    contact: 'Contact',
  },
  hero: {
    label: 'DÉVELOPPEUR DEVOPS & IOT · FORMATEUR',
    title: 'Du capteur au déploiement.',
    sub: "Je conçois des systèmes connectés, j'automatise leur déploiement et j'enseigne le numérique. Basé à Douala, au Cameroun.",
    cta1: 'Voir mes projets',
    cta2: 'Me contacter',
    panelTitle: 'PROJET PHARE',
    panelStatus: 'PLANIFIÉ',
    nodes: ['Capteur DHT11', 'ESP32 · C / C++', 'API Python · Docker', 'Tableau de bord web', 'Alerte mobile · Flutter'],
  },
  services: {
    label: '// SERVICES',
    title: 'Ce que je peux faire pour vous.',
    rate: 'Tarif : sur devis',
    items: [
      {
        title: 'Soutien scolaire',
        desc: 'Maths, physique, chimie et français, pour les élèves du primaire à la Terminale.',
        details: [
          { label: 'Format', value: 'À domicile (tout Douala, transport à la charge du client), en ligne ou, prochainement, dans mon centre ; en individuel ou en groupe de 6' },
          { label: 'Séances', value: '2 à 3 h selon le cours' },
          { label: 'Disponibilités', value: 'Jours fixés selon ma disponibilité : en semaine à partir de 18 h (flexible) ; week-end de 16 h à 20 h 30' },
        ],
      },
      {
        title: 'Informatique pour tous',
        desc: 'Bureautique, bases de programmation et initiation au numérique, du débutant au confirmé.',
        details: [
          { label: 'Pour qui', value: 'Tout le monde, aucun niveau exigé' },
          { label: 'Format', value: 'À domicile (tout Douala, transport à la charge du client), en ligne ou, prochainement, dans mon centre ; en individuel ou en groupe' },
        ],
      },
      {
        title: 'Formation DevOps & IoT',
        desc: 'Docker, Git, CI/CD, ESP32 et Arduino, avec des projets concrets.',
        details: [
          { label: 'Pour qui', value: 'Tout le monde' },
          { label: 'Prérequis', value: 'Probatoire ou GCE au minimum, et un ordinateur personnel' },
          { label: 'Format', value: 'À domicile, en ligne ou, prochainement, dans mon centre ; en individuel ou en groupe' },
        ],
      },
      {
        title: 'Solutions IoT sur mesure',
        desc: 'Surveillance, alertes et automatisation pour les petits commerces.',
        details: [
          { label: 'Pour qui', value: 'Petits commerces, en priorité les boutiques' },
          { label: 'Format', value: 'Sur mesure, selon vos besoins' },
        ],
      },
      {
        title: 'Développement de solutions IT',
        desc: 'Sites web, Odoo Community, modules sur mesure et autres solutions informatiques.',
        details: [
          { label: 'Exemples', value: 'Sites web, Odoo Community, modules Odoo sur mesure' },
          { label: 'Format', value: 'Sur mesure, selon vos besoins' },
        ],
      },
      {
        title: 'Ordinateurs et consommables',
        desc: 'Ordinateurs et consommables informatiques, fournis sur commande.',
        details: [
          { label: 'Délai', value: '6 à 8 semaines minimum, car la commande est faite à l’étranger' },
        ],
      },
      {
        title: 'Caméras de surveillance',
        desc: 'Fourniture et installation de caméras de surveillance.',
        details: [
          { label: 'Délai', value: '6 à 8 semaines minimum, car la commande est faite à l’étranger' },
        ],
      },
    ],
  },
  projects: {
    label: '// PROJETS',
    title: 'Des projets documentés pas à pas.',
    more: 'Voir le détail',
    items: [
      { status: 'PLANIFIÉ', title: 'Surveillance IoT pour commerces', desc: 'Capteurs ESP32, API Python, tableau de bord, application Flutter et module Odoo.', stack: 'ESP32 · Python · Docker · Flutter · Odoo' },
      { status: 'EN COURS', title: 'Ce portfolio', desc: 'Site bilingue déployé automatiquement avec Docker et GitHub Actions.', stack: 'Docker · GitHub Actions · GitHub Pages' },
      { status: 'BIENTÔT', title: 'Démo WordPress sous Docker', desc: 'Site modèle pour petite entreprise, avec une pile WordPress conteneurisée.', stack: 'WordPress · Docker' },
    ],
  },
  projectIot: {
    path: 'projects/fr-iot',
    label: '// PROJET',
    title: 'Surveillance IoT pour commerces',
    status: 'PLANIFIÉ',
    intro: "Un commerçant ne peut pas surveiller en permanence la température de son congélateur ou de sa réserve. Ce projet prévoit un petit boîtier connecté qui mesure, enregistre et prévient en cas de problème.",
    chainTitle: 'La chaîne technique',
    steps: [
      { title: 'Capteur DHT11', desc: "Mesure la température et l'humidité." },
      { title: 'ESP32 (C / C++)', desc: 'Lit le capteur et envoie les mesures par Wi-Fi.' },
      { title: 'API Python sous Docker', desc: 'Reçoit, enregistre et contrôle les mesures.' },
      { title: 'Tableau de bord web', desc: "Affiche les mesures et leur historique." },
      { title: 'Alerte mobile (Flutter)', desc: 'Prévient quand un seuil est dépassé.' },
      { title: 'Module Odoo', desc: 'Relie les alertes à la gestion du commerce.' },
    ],
    progressTitle: 'Où en est le projet ?',
    progress: "Le projet est au stade de la planification : son backlog est préparé dans Jira. Aucune réalisation n'est encore publiée ; cette page sera mise à jour à chaque étape.",
    stages: ['Planification et backlog Jira', 'Prototype : capteur et ESP32', 'API et tableau de bord', 'Alerte mobile', 'Module Odoo et documentation'],
    back: 'Retour aux projets',
  },
  method: {
    label: '// MÉTHODE',
    title: 'Un projet personnel, géré comme en équipe.',
    sub: 'Backlog Jira, sprints Scrum, branches et pull requests sur GitHub, intégration et déploiement continus.',
    backlogLink: 'Voir le backlog',
    steps: ['Backlog Jira', 'Sprint Scrum', 'Commit & Pull Request', 'CI GitHub Actions', 'Déploiement'],
  },
  backlog: {
    path: 'backlog',
    label: '// BACKLOG',
    title: 'Le backlog de ce site, en toute transparence.',
    intro: 'Voici le vrai backlog Jira de ce portfolio : épopées, stories et sous-tâches, avec leur sprint, leur durée estimée et leur état.',
    owner: 'Responsable',
    ownerName: 'Patrick Tchando',
    updated: 'Instantané du',
    sprintsTitle: 'Les sprints',
    sprint: 'Sprint',
    progress: 'sous-tâches terminées',
    epic: 'Épopée',
    story: 'Story',
    task: 'Tâche',
    status: { todo: 'À faire', doing: 'En cours', done: 'Terminé' },
    back: 'Retour à la méthode',
  },
  contact: {
    label: '// CONTACT',
    title: 'Parlons de votre projet.',
    sub: 'Cours, formation ou solution IoT : écrivez-moi.',
    whatsapp: 'Écrire sur WhatsApp',
    newTab: 's’ouvre dans un nouvel onglet',
    hours: 'Réponse sous 24 h, du lundi au samedi.',
    area: 'Basé à Douala, cours à domicile dans toute la ville.',
    soon: 'Le contact par WhatsApp sera bientôt disponible.',
    github: 'Voir GitHub',
  },
  footer: '© 2026 Senior Dev iTech · Tchando Patrick Junior · Douala, Cameroun',
  common: {
    soon: 'Site en construction',
    switchTo: 'English',
  },
};

// Forme commune à toutes les langues : en.ts doit avoir exactement les mêmes clés.
export type Messages = typeof fr;