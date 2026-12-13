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
    items: [
      { status: 'PLANIFIÉ', title: 'Surveillance IoT pour commerces', desc: 'Capteurs ESP32, API Python, tableau de bord, application Flutter et module Odoo.', stack: 'ESP32 · Python · Docker · Flutter · Odoo' },
      { status: 'EN COURS', title: 'Ce portfolio', desc: 'Site bilingue déployé automatiquement avec Docker et GitHub Actions.', stack: 'Docker · GitHub Actions · GitHub Pages' },
      { status: 'BIENTÔT', title: 'Démo WordPress sous Docker', desc: 'Site modèle pour petite entreprise, avec une pile WordPress conteneurisée.', stack: 'WordPress · Docker' },
    ],
  },
  method: {
    label: '// MÉTHODE',
    title: 'Un projet personnel, géré comme en équipe.',
    sub: 'Backlog Jira, sprints Scrum, branches et pull requests sur GitHub, intégration et déploiement continus.',
    steps: ['Backlog Jira', 'Sprint Scrum', 'Commit & Pull Request', 'CI GitHub Actions', 'Déploiement'],
  },
  contact: {
    title: 'Parlons de votre projet.',
    sub: 'Cours, formation ou solution IoT : écrivez-moi.',
    whatsapp: 'Écrire sur WhatsApp',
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
