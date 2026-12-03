# Gym Management – DS2 Angular

Frontend standalone (Angular 20.3, TypeScript, HTML, CSS) du projet Gym Management fourni pour le DS1. Six modules : membres, coachs, séances, formules, abonnements et réservations. Aucun changement automatique du backend.

## 1. Démarrage

1. Démarrer MySQL (port 3306). Créer `gym_db` si besoin. Pour reprendre les données du DS1, importer `gym_db.sql` fourni dans une base vide via phpMyAdmin. Ne pas réimporter dans une base contenant des données à conserver.
2. Extraire `gym-management-full.zip`, ouvrir le projet Maven, vérifier les identifiants de MySQL dans `src/main/resources/application.properties` et démarrer `GymManagementApplication`. Le POM fourni indique Java 25 et Spring Boot 4.1.2 : utiliser l'environnement DS1 qui fonctionnait déjà.
3. Tester `http://localhost:8081/api/plans` dans le navigateur. Une réponse JSON (même `[]`) confirme la disponibilité de cette API.
4. Installer Node.js compatible Angular 20 (par exemple Node 22.12+ de la série 22). Extraire le frontend, ouvrir son dossier dans VS Code, puis lancer :

```bash
npm install
npm start
```

Ouvrir http://localhost:4200. Pour compiler : `npm run build`.

Le proxy de développement `proxy.conf.json` redirige `/api/**` vers `http://localhost:8081`. Il évite les erreurs CORS en développement sans modification Spring. En production, configurer le serveur web pour transmettre `/api` au backend, ou configurer explicitement CORS et l'URL des services. Le proxy Angular de développement n'est pas inclus dans le résultat de `ng build`.

## 2. Routes Angular

| Module | Liste | Ajout | Modification | Détails |
|---|---|---|---|---|
| Membre | `/members` | `/members/add` | `/members/edit/:id` | `/members/:id` |
| Coach | `/coaches` | `/coaches/add` | `/coaches/edit/:id` | `/coaches/:id` |
| Séance | `/sessions` | `/sessions/add` | `/sessions/edit/:id` | `/sessions/:id` |
| Formule | `/plans` | `/plans/add` | `/plans/edit/:id` | `/plans/:id` |
| Abonnement | `/subscriptions` | `/subscriptions/add` | Non exposée par le DS1 | `/subscriptions/:id` |
| Réservation | `/bookings` | `/bookings/add` | Non exposée par le DS1 | `/bookings/:id` |

## 3. Contrat REST vérifié dans les contrôleurs DS1

| Ressource | GET | POST | PUT | DELETE |
|---|---|---|---|---|
| Plans | `/api/plans` et `/{id}` | `/api/plans` (JSON) | `/api/plans/{id}` (JSON) | `/api/plans/{id}` |
| Members | `/api/members` et `/{id}` | `/api/members` (JSON) | `/api/members/{id}` (JSON) | `/api/members/{id}` |
| Coaches | `/api/coaches` et `/{id}` | `/api/coaches` (JSON) | `/api/coaches/{id}` (JSON) | `/api/coaches/{id}` |
| Sessions | `/api/sessions` et `/{id}` | `/api/sessions/coach/{coachId}` (JSON) | `/api/sessions/{id}` (JSON) | `/api/sessions/{id}` |
| Subscriptions | `/api/subscriptions` et `/{id}` | `/api/subscriptions/{memberId}/{planId}` (sans corps) | Absente | `/api/subscriptions/{id}` |
| Bookings | `/api/bookings` et `/{id}` | `/api/bookings/{memberId}/{sessionId}` (sans corps) | Absente | `/api/bookings/{id}` |

Les DELETE renvoient du texte, d'où `responseType: 'text'`. Les dates d'abonnement et réservation sont calculées par le backend. La modification d'une séance conserve son coach. Les services exposent également les GET spécialisés présents dans le DS1 (filtres de spécialité, séances par coach, abonnements expirés, séances d'un membre), sans interface spécifique obligatoire dans cette version.

## 4. Notions pour la soutenance

- Architecture : `model/`, `service/`, `components/`, `pipes/`, `app.routes.ts`, `app.config.ts`.
- Interpolation : `{{ item.name }}` ; property binding : `[disabled]="saving"` ; event binding : `(click)="load()"` ; two-way binding : `[(ngModel)]="search"`.
- `*ngIf`, `*ngFor` : affichage conditionnel et boucle ; `[ngClass]` : lignes colorées.
- `RowActions` : le parent transmet l'identifiant via `@Input()` ; l'enfant émet `remove` via `@Output()` et `EventEmitter<number>` ; le parent exécute le DELETE.
- Pipes standards : `uppercase`, `date`, `currency` ; pipe personnalisé `duration`.
- `ngOnInit()` charge les données et préremplit le formulaire en modification.
- Formulaire réactif : `FormBuilder`, `FormGroup`, `Validators`, `[formGroup]`, `formControlName`, `(ngSubmit)`.
- `HttpClient` renvoie des `Observable` ; `subscribe` déclenche l'appel et traite les résultats ou erreurs. `provideHttpClient()` configure l'injection.
- `ActivatedRoute` lit l'identifiant ; `Router.navigate()` revient à la liste après succès.
- Prix en TND : choix d'affichage pour le projet tunisien (le backend ne stocke pas la devise). Les erreurs de formulaire et HTTP sont visibles. Le backend peut renvoyer 500 au lieu de 404 car il lève RuntimeException.

## 5. Test manuel à réaliser avant la soutenance

1. Formules : ajouter `Premium`, prix `120`, durée `30`. Vérifier l'affichage, les détails et la recherche.
2. Modifier le prix, enregistrer, actualiser la page et contrôler la persistance. Supprimer une formule de test non liée à un abonnement.
3. Vérifier les erreurs de validation : nom vide, prix négatif, durée zéro ou fractionnaire. Vérifier qu'aucun POST ne part.
4. Ajouter membre et coach ; tester email, âge minimum 16 et téléphone à 8 chiffres (facultatif selon les annotations backend).
5. Ajouter une séance avec un coach existant, date future et capacité positive.
6. Ajouter un abonnement avec un membre et une formule. Vérifier les dates générées.
7. Réserver une séance, puis tenter le doublon ou la réservation au-delà de la capacité. Le serveur doit refuser. La liste reste cohérente.
8. Ouvrir un détail avec un identifiant inexistant ; arrêter temporairement Spring Boot et vérifier l'affichage d'erreur. Relancer ensuite le serveur.

## 6. Limites à signaler

Le sujet demande le CRUD complet. Le backend fourni ne possède pas de PUT pour Booking et Subscription : le frontend respecte les opérations existantes, sans simuler une modification par suppression/recréation. Si le professeur exige un PUT pour ces deux entités, faire valider l'ajout des méthodes dans les contrôleurs/services Spring Boot puis ajouter les routes et formulaires de modification correspondants. Ne pas présenter cette version comme un CRUD complet pour ces deux ressources.

Code généré et contrôlé statiquement. L'installation des dépendances Angular et l'exécution complète n'ont pas pu être validées dans l'environnement de génération. Tester sur le poste local avec le backend réel avant de soumettre.

Le sujet PDF indique 20 minutes par groupe, quatre étudiants, et un passage à partir du 6 décembre ; cinq archives individuelles ont été fournies. Vérifier la composition du groupe avec l'enseignant.

## Base commune
Les six pages métier sont des placeholders avant fusion. Les modèles, services et design sont préinstallés. Chaque personne remplace uniquement ses composants et son fichier de routes. Les routes détaillées décrites ci-dessus sont disponibles après intégration.
