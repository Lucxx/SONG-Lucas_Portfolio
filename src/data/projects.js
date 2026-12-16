import bibilyone from '../assets/img/bibilyone.jpg';
import respirestat from '../assets/img/respirestat.png';
import gsb from '../assets/img/GSB.png';

// doc (facultatif) = lien vers la documentation, affiché en bouton sous la carte
export const projects = [
    {
        status: 'Réalisé en stage',
        title: 'Amazon FBA Analyzer',
        description: "Pipeline Python analysant automatiquement la rentabilité de 8 100 produits sur 16 marketplaces Amazon, du catalogue jusqu'au calcul du ROI.",
        features: [
            'Intégration Amazon SP-API (catalogue + frais)',
            'Calcul frais FBA, marge, ROI par marketplace',
            'Export Excel automatisé multi-fichiers',
        ],
        tags: ['Python', 'MySQL', 'SP-API'],
    },
    {
        status: 'Réalisé en stage',
        title: 'Master API Marketplace',
        description: "Réflexion sur une API centrale pour synchroniser les niveaux de stock entre plusieurs marketplaces (Amazon, Cdiscount, Back Market, eBay) à partir d'une base de données unique.",
        features: [
            "Modélisation d'une base de données centralisée",
            'Logique de synchronisation multi-marketplaces',
            'Étape suivante : endpoints de mise à jour en temps réel',
        ],
        tags: ['Python', 'MySQL', 'API REST'],
    },
    {
        image: {
            src: bibilyone, width: 966, height: 604,
            alt: "Page d'accueil de Bibilyone : barre de recherche et catalogue de livres sous forme de cartes",
        },
        status: 'Projet pédagogique',
        title: 'Bibilyone',
        description: 'Site vitrine de bibliothèque développé en équipe, du cahier des charges à la mise en production.',
        features: [
            'Gestion des rôles (utilisateur, bibliothécaire, admin)',
            'Favoris, historique et notation par étoiles',
            'Clean URLs via .htaccess',
        ],
        tags: ['PHP', 'MySQL', 'JavaScript'],
        doc: 'https://github.com/Lucxx/Bibilyone/blob/main/DOCUMENTATION.md',
    },
    {
        image: {
            src: respirestat, width: 942, height: 705,
            alt: "Fenêtre RespireStat : tableaux des taux d'évolution du NO2, du PM10 et du PM2.5 par département",
        },
        status: 'Projet pédagogique',
        title: 'RespireStat',
        description: "Application Java à onglets qui exploite des relevés de pollution de l'air : architecture orientée objet et algorithmes de calcul pour classer, moyenner et comparer les mesures.",
        features: [
            'Classement des sites les plus pollués',
            'Moyennes par ville et par département en 2017',
            'Taux d\'évolution 2012 → 2017 du NO2, du PM10 et du PM2.5',
        ],
        tags: ['Java', 'POO', 'GitLab'],
        doc: 'https://github.com/Lucxx/Respirestat/blob/main/DOCUMENTATION.md',
    },
    {
        image: {
            src: gsb, width: 1272, height: 567,
            alt: "Page d'accueil du Laboratoire GSB : catalogue de médicaments pour les professionnels de santé, avec bouton de connexion",
        },
        status: 'Projet pédagogique · en cours',
        title: 'Laboratoire GSB',
        description: "Application web de vente en ligne pour le laboratoire pharmaceutique Galaxy Swiss Bourdin : du cadrage du besoin jusqu'à la mise en production.",
        features: [
            'Catalogue des produits et fiche produit',
            'Panier et passage de commande',
            'Espace d\'administration : produits, stocks, commandes',
        ],
        tags: ['Web', 'E-commerce', 'Mode projet'],
        doc: 'https://github.com/Lucxx/Laboratoire-Galaxy-Swiss-Bourdin-GSB-/blob/main/DOCUMENTATION.md',
    },
];
