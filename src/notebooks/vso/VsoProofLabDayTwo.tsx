"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import "./vso-proof-lab.css";

type Stage = "attempt" | "discover" | "teach" | "explore";

type Problem = {
  id: string;
  tab: string;
  number: string;
  title: string;
  contest: string;
  year: string;
  field: string;
  source: string;
  solutionSource: string;
  dayOneProblem: "subsets" | "function" | "modulus" | "geometry" | "inequality";
  bridgeFrom: string;
  bridgeTo: string;
  hints: ReactNode[];
  recapQuestions: string[];
  laterQuestion: string;
};

const problems: Problem[] = [
  {
    id: "partial-sums",
    tab: "Sommes partielles",
    number: "01",
    title: "Sommes partielles et congruences",
    contest: "UK MOG",
    year: "2012 · Problème 2",
    field: "Combinatoire · Arithmétique",
    source: "https://bmos.ukmt.org.uk/home/ukmog-2012.pdf",
    solutionSource: "https://bmos.ukmt.org.uk/home/ukmog-2012-solutions.pdf",
    dayOneProblem: "subsets",
    bridgeFrom: "principe des tiroirs + congruences",
    bridgeTo: "former une suite de sommes partielles",
    hints: [
      <>Choisis un ordre pour les éléments et pose <Tex>{String.raw`s_k=a_1+\cdots+a_k`}</Tex>.</>,
      <>Étudie les <Tex>{String.raw`n`}</Tex> restes de <Tex>{String.raw`s_1,\ldots,s_n`}</Tex> modulo <Tex>{String.raw`n`}</Tex>.</>,
      <>Si <Tex>{String.raw`s_j\equiv s_k\ [n]`}</Tex> avec <Tex>{String.raw`j<k`}</Tex>, que peux-tu dire de <Tex>{String.raw`a_{j+1}+\cdots+a_k`}</Tex> ?</>,
      <>Si les <Tex>{String.raw`n`}</Tex> restes sont tous différents, ce sont nécessairement <Tex>{String.raw`0,1,\ldots,n-1`}</Tex>. L’un d’eux vaut donc <Tex>{String.raw`0`}</Tex>.</>,
    ],
    recapQuestions: [
      "Définis une somme partielle et explique pourquoi l’ordre choisi pour les éléments n’affecte pas la validité de la preuve.",
      "Pourquoi deux sommes partielles qui ont le même reste modulo n fournissent-elles un sous-ensemble de S dont la somme est divisible par n ?",
      "Pourquoi ce sous-ensemble est-il nécessairement différent de S ?",
      "Si les n restes sont tous différents, pourquoi sont-ils exactement 0, 1, …, n−1 ?",
      "Pourquoi la seule somme partielle qui puisse être divisible par n est-elle sₙ ?",
      "Quels sont précisément les objets et les tiroirs dans cette nouvelle application du principe des tiroirs ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu reconstruire le choix des sommes partielles et traiter séparément les cas « deux restes égaux » et « tous les restes différents » ?",
  },
  {
    id: "associativity",
    tab: "Associativité",
    number: "02",
    title: "Équation fonctionnelle et associativité",
    contest: "BMO1",
    year: "2009 · Problème 5",
    field: "Algèbre",
    source: "https://bmos.ukmt.org.uk/home/bmolot.pdf",
    solutionSource: "https://bmos.ukmt.org.uk/solutions/",
    dayOneProblem: "function",
    bridgeFrom: "substitutions dans une équation fonctionnelle",
    bridgeTo: "calculer la même valeur de deux façons",
    hints: [
      <>Commence par <Tex>{String.raw`y=0`}</Tex> et détermine <Tex>{String.raw`f(0)`}</Tex>.</>,
      <>Exprime <Tex>{String.raw`f(x+y+z)`}</Tex> en regroupant d’abord <Tex>{String.raw`x+y`}</Tex>.</>,
      <>Exprime ensuite la même valeur en regroupant d’abord <Tex>{String.raw`y+z`}</Tex>, puis soustrais les deux expressions.</>,
      <>Après simplification et le choix <Tex>{String.raw`y=1`}</Tex>, montre que <Tex>{String.raw`x(f(z)-1)=z(f(x)-1)`}</Tex>.</>,
    ],
    recapQuestions: [
      "Pourquoi la substitution y=0 ne suffit-elle pas à déterminer f ?",
      "Où intervient exactement l’associativité de l’addition ?",
      "Pourquoi les deux développements de f(x+y+z) doivent-ils être égaux ?",
      "Comment la relation x(f(z)−1)=z(f(x)−1) montre-t-elle que f(x)−1 est proportionnel à x ?",
      "Pourquoi faut-il traiter x=0 séparément lorsque l’on divise par x ?",
      "Comment la vérification finale impose-t-elle c²=1 ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu retrouver seul les deux parenthésages de x+y+z et expliquer pourquoi leur comparaison est plus puissante qu’une liste de substitutions particulières ?",
  },
  {
    id: "square-factor",
    tab: "Différence de carrés",
    number: "03",
    title: "Une équation exponentielle diophantienne",
    contest: "UK MOG",
    year: "2012 · Problème 3",
    field: "Arithmétique",
    source: "https://bmos.ukmt.org.uk/home/ukmog-2012.pdf",
    solutionSource: "https://bmos.ukmt.org.uk/home/ukmog-2012-solutions.pdf",
    dayOneProblem: "modulus",
    bridgeFrom: "restes des carrés modulo 4",
    bridgeTo: "passer du filtre modulo à la factorisation",
    hints: [
      <>Montre d’abord que <Tex>{String.raw`m`}</Tex> est impair.</>,
      <>Réduis l’équation modulo <Tex>{String.raw`4`}</Tex>. Les puissances impaires de <Tex>{String.raw`3`}</Tex> ont pour reste <Tex>{String.raw`3`}</Tex>.</>,
      <>Écris donc <Tex>{String.raw`n=2k`}</Tex>, puis reconnais une différence de deux carrés.</>,
      <>Les deux facteurs positifs ont pour produit <Tex>{String.raw`8`}</Tex>. Énumère les couples de facteurs dans le bon ordre.</>,
    ],
    recapQuestions: [
      "Pourquoi m est-il impair ?",
      "Pourquoi 3ⁿ modulo 4 permet-il de déterminer la parité de n ?",
      "Comment n=2k fait-il apparaître une différence de deux carrés ?",
      "Pourquoi les deux facteurs 3ᵏ−m et 3ᵏ+m sont-ils strictement positifs ?",
      "Quels couples de facteurs positifs de 8 faut-il examiner, et pourquoi la liste est-elle complète ?",
      "Pourquoi trouver (m,n)=(1,2) ne suffit-il pas sans l’argument de complétude ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu expliquer le rôle distinct du modulo 4 puis de la factorisation dans la détermination de toutes les solutions ?",
  },
  {
    id: "rotations",
    tab: "Rotations",
    number: "04",
    title: "Deux carrés construits sur un triangle",
    contest: "UK MOG",
    year: "2012 · Problème 5",
    field: "Géométrie",
    source: "https://bmos.ukmt.org.uk/home/ukmog-2012.pdf",
    solutionSource: "https://bmos.ukmt.org.uk/home/ukmog-2012-solutions.pdf",
    dayOneProblem: "geometry",
    bridgeFrom: "angles droits + triangles isométriques",
    bridgeTo: "voir une rotation et un parallélogramme de Varignon",
    hints: [
      <>Pour la première partie, compare <Tex>{String.raw`AB`}</Tex> à <Tex>{String.raw`BK`}</Tex>, puis <Tex>{String.raw`AD`}</Tex> à <Tex>{String.raw`BN`}</Tex>.</>,
      <>Montre que les angles <Tex>{String.raw`\widehat{DAB}`}</Tex> et <Tex>{String.raw`\widehat{NBK}`}</Tex> valent tous deux <Tex>{String.raw`180^\circ-\widehat{ABC}`}</Tex>.</>,
      <>Dans le parallélogramme <Tex>{String.raw`ABCD`}</Tex>, <Tex>{String.raw`P`}</Tex> est aussi le milieu de <Tex>{String.raw`[BD]`}</Tex>. Quelle rotation envoie <Tex>{String.raw`[BD]`}</Tex> sur <Tex>{String.raw`[KN]`}</Tex> ?</>,
      <>Dans le quadrilatère <Tex>{String.raw`AKNC`}</Tex>, identifie les milieux de ses quatre côtés.</>,
    ],
    recapQuestions: [
      "Pourquoi AB=BK et AD=BN ?",
      "Comment justifie-t-on précisément l’égalité des angles utilisée dans le critère côté-angle-côté ?",
      "Pourquoi la rotation de centre O₁ envoie-t-elle B sur K et D sur N ?",
      "Pourquoi cette rotation envoie-t-elle le milieu P de [BD] sur le milieu Q de [KN] ?",
      "Énonce le théorème de Varignon et applique-le au quadrilatère AKNC.",
      "Pourquoi un parallélogramme ayant deux côtés consécutifs égaux et perpendiculaires est-il un carré ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu redessiner seulement le quadrilatère AKNC et retrouver les deux idées : rotation de P vers Q, puis Varignon ?",
  },
  {
    id: "rectangle",
    tab: "Optimisation",
    number: "05",
    title: "Périmètre maximal d’un rectangle inscrit",
    contest: "UK MOG",
    year: "2019 · Problème 4",
    field: "Géométrie · Inégalités",
    source: "https://bmos.ukmt.org.uk/home/ukmog-2019.pdf",
    solutionSource: "https://bmos.ukmt.org.uk/home/ukmog-2019-solutions.pdf",
    dayOneProblem: "inequality",
    bridgeFrom: "Cauchy–Schwarz + cas d’égalité",
    bridgeTo: "traduire une figure en contrainte puis optimiser",
    hints: [
      <>Note <Tex>{String.raw`x,y`}</Tex> les côtés du rectangle. Quelle longueur vaut <Tex>{String.raw`1`}</Tex> dans le triangle rectangle formé ?</>,
      <>Tu obtiens <Tex>{String.raw`x^2+y^2=1`}</Tex> et <Tex>{String.raw`P=2(x+y)`}</Tex>.</>,
      <>Applique <Tex>{String.raw`(x+y)^2\le 2(x^2+y^2)`}</Tex>.</>,
      <>Pour le cercle entier, la diagonale est un diamètre : écris plutôt <Tex>{String.raw`x^2+y^2=4`}</Tex>.</>,
    ],
    recapQuestions: [
      "Pourquoi la diagonale du premier rectangle est-elle un rayon du cercle ?",
      "Comment obtient-on l’inégalité (x+y)²≤2(x²+y²) ?",
      "Pourquoi P≤2√2 montre-t-il immédiatement que P=3 est impossible ?",
      "Pourquoi une majoration ne suffit-elle pas, à elle seule, à déterminer un maximum ?",
      "Quelle condition d’égalité impose x=y ?",
      "Dans le cercle entier, pourquoi la diagonale de tout rectangle inscrit est-elle un diamètre ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu retrouver les deux contraintes pythagoriciennes et justifier à la fois la borne et le cas où elle est atteinte ?",
  },
  {
    id: "invariant",
    tab: "Invariant",
    number: "06",
    title: "Un invariant de coloriage",
    contest: "UK MOG",
    year: "2019 · Problème 2",
    field: "Combinatoire",
    source: "https://bmos.ukmt.org.uk/home/ukmog-2019.pdf",
    solutionSource: "https://bmos.ukmt.org.uk/home/ukmog-2019-solutions.pdf",
    dayOneProblem: "modulus",
    bridgeFrom: "parité et calculs de restes",
    bridgeTo: "inventer une propriété conservée par les mouvements",
    hints: [
      <>Sur la rangée, observe la couleur de la case occupée par chaque jeton après un mouvement.</>,
      <>Les deux jetons changent de couleur au même instant. Leur relation « mêmes couleurs ou couleurs différentes » change-t-elle ?</>,
      <>Pour les cases triangulaires, colorie-les selon leur orientation : pointe vers le haut ou pointe vers le bas.</>,
      <>Deux triangles partageant un côté ont toujours des orientations opposées.</>,
    ],
    recapQuestions: [
      "Qu’appelle-t-on un invariant dans un problème de mouvements ?",
      "Pourquoi chaque déplacement sur la rangée change-t-il la couleur de la case ?",
      "Quelle propriété relative des deux jetons reste inchangée ?",
      "Pourquoi deux jetons situés sur des couleurs différentes ne peuvent-ils pas occuper la même case ?",
      "Pourquoi le coloriage par orientation fonctionne-t-il sur le pavage triangulaire ?",
      "Comment présenterais-tu l’argument pour qu’il couvre une infinité possible de suites de mouvements ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu inventer le coloriage sans le voir et formuler l’invariant en une phrase qui vaut après chaque tour ?",
  },
  {
    id: "paths",
    tab: "Chemins",
    number: "07",
    title: "Dénombrer des chemins par récurrence",
    contest: "UK MOG",
    year: "2018 · Problème 3",
    field: "Dénombrement",
    source: "https://bmos.ukmt.org.uk/home/ukmog-2018.pdf",
    solutionSource: "https://bmos.ukmt.org.uk/home/ukmog-2018-solutions.pdf",
    dayOneProblem: "subsets",
    bridgeFrom: "principe multiplicatif et dénombrement",
    bridgeTo: "décomposer selon le dernier déplacement",
    hints: [
      <>Pour atteindre une position, classe les chemins selon la position occupée juste avant.</>,
      <>Un chemin minimal dans le cube ne revient jamais vers son point de départ : il va seulement à droite, vers l’arrière ou vers le haut.</>,
      <>Inscris <Tex>{String.raw`1`}</Tex> dans la salle de départ, puis remplis les salles dans l’ordre de leur distance au départ.</>,
      <>Inscris <Tex>{String.raw`0`}</Tex> dans la salle centrale interdite. Continue ensuite la même addition.</>,
    ],
    recapQuestions: [
      "Pourquoi b=c+d dans le premier quadrillage ?",
      "Pourquoi un chemin minimal dans le cube comporte-t-il exactement six déplacements ?",
      "Quelles sont les trois directions autorisées dans un chemin minimal ?",
      "Pourquoi le nombre inscrit dans une salle est-il la somme des nombres des salles précédentes accessibles ?",
      "Pourquoi faut-il inscrire 0 dans la salle interdite plutôt que simplement la supprimer du dessin ?",
      "Comment vérifie-t-on que le résultat final 54 compte chaque chemin une seule fois ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu reconstruire les trois couches du cube à partir du seul principe « additionner les prédécesseurs » ?",
  },
  {
    id: "houses",
    tab: "Principe extrémal",
    number: "08",
    title: "Cent maisons en deux couleurs",
    contest: "UK MOG",
    year: "2018 · Problème 4",
    field: "Combinatoire",
    source: "https://bmos.ukmt.org.uk/home/ukmog-2018.pdf",
    solutionSource: "https://bmos.ukmt.org.uk/home/ukmog-2018-solutions.pdf",
    dayOneProblem: "subsets",
    bridgeFrom: "contrainte locale + dénombrement",
    bridgeTo: "obtenir une borne puis étudier l’égalité",
    hints: [
      <>Isole la première maison, puis groupe les <Tex>{String.raw`99`}</Tex> autres en <Tex>{String.raw`33`}</Tex> blocs de trois.</>,
      <>Chaque bloc contient au plus deux maisons jaunes.</>,
      <>Pour atteindre exactement <Tex>{String.raw`67`}</Tex> jaunes, toutes les bornes précédentes doivent être des égalités.</>,
      <>Chaque bloc vaut alors <Tex>{String.raw`JJW`}</Tex>, <Tex>{String.raw`JWJ`}</Tex> ou <Tex>{String.raw`WJJ`}</Tex>. Étudie quels blocs peuvent se suivre.</>,
    ],
    recapQuestions: [
      "Pourquoi le découpage commence-t-il par une maison isolée ?",
      "Comment les 100 maisons se décomposent-elles exactement en 1+33×3 ?",
      "Pourquoi chaque bloc de trois contient-il au plus deux maisons jaunes ?",
      "Donne un coloriage qui atteint effectivement 67 maisons jaunes.",
      "Pourquoi le cas d’égalité impose-t-il que la première maison soit jaune et que chaque bloc contienne exactement deux jaunes ?",
      "Pourquoi le premier bloc WJJ détermine-t-il tous les blocs suivants, et comment obtient-on 34 coloriages ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu retrouver le découpage non chevauchant et expliquer pourquoi l’étude du cas d’égalité résout aussi le dénombrement ?",
  },
  {
    id: "graph",
    tab: "Coloriage de graphe",
    number: "09",
    title: "Colorier un cycle de cinq sommets",
    contest: "UK MOG",
    year: "2024 · Problème 2",
    field: "Combinatoire",
    source: "https://bmos.ukmt.org.uk/home/ukmog-2024.pdf",
    solutionSource: "https://bmos.ukmt.org.uk/home/ukmog-2024-solutions.pdf",
    dayOneProblem: "subsets",
    bridgeFrom: "dénombrement par cas",
    bridgeTo: "modéliser des contraintes par un graphe",
    hints: [
      <>Ne conserve que les relations d’adjacence : les cinq cercles forment un cycle.</>,
      <>Avec deux couleurs et les couleurs de <Tex>{String.raw`A,B`}</Tex> fixées, les couleurs de <Tex>{String.raw`C,D,E`}</Tex> sont forcées successivement.</>,
      <>Avec trois couleurs, fixe d’abord une couleur pour <Tex>{String.raw`A`}</Tex>, puis une couleur différente pour <Tex>{String.raw`B`}</Tex>.</>,
      <>Pour ces couleurs fixées, sépare les cas selon que <Tex>{String.raw`C`}</Tex> reprend la couleur de <Tex>{String.raw`A`}</Tex> ou utilise la troisième couleur.</>,
    ],
    recapQuestions: [
      "Qu’est-ce qu’un sommet, une arête et un coloriage propre d’un graphe ?",
      "Pourquoi la figure est-elle exactement un cycle de longueur 5 ?",
      "Pourquoi un cycle impair ne peut-il pas être colorié avec seulement deux couleurs ?",
      "Pourquoi y a-t-il 3×2 choix ordonnés pour les couleurs de A et B ?",
      "Pour A et B fixés, comment obtient-on exactement cinq prolongements ?",
      "Pourquoi le produit 6×5 ne compte-t-il aucun coloriage deux fois ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu expliquer l’impossibilité à deux couleurs puis retrouver le nombre 30 sans dresser la liste complète des coloriages ?",
  },
  {
    id: "product-trick",
    tab: "Produit constant",
    number: "10",
    title: "Transformer une équation en produit constant",
    contest: "UK MOG",
    year: "2024 · Problème 4",
    field: "Algèbre · Arithmétique",
    source: "https://bmos.ukmt.org.uk/home/ukmog-2024.pdf",
    solutionSource: "https://bmos.ukmt.org.uk/home/ukmog-2024-solutions.pdf",
    dayOneProblem: "function",
    bridgeFrom: "substitutions + différence de carrés",
    bridgeTo: "énumérer les diviseurs d’une constante",
    hints: [
      <>Développe <Tex>{String.raw`(u-3)(v+3)`}</Tex> et compare avec la première équation.</>,
      <>Les deux facteurs entiers ont pour produit <Tex>{String.raw`9`}</Tex> : n’oublie pas les diviseurs négatifs.</>,
      <>Dans la seconde équation, reconnais <Tex>{String.raw`x^2-y^2=(x+y)(x-y)`}</Tex>.</>,
      <>Pose <Tex>{String.raw`u=x+y`}</Tex> et <Tex>{String.raw`v=x-y`}</Tex>, puis vérifie que <Tex>{String.raw`x=(u+v)/2`}</Tex> et <Tex>{String.raw`y=(u-v)/2`}</Tex> sont entiers.</>,
    ],
    recapQuestions: [
      "Qu’est-ce qu’une équation diophantienne ?",
      "Comment trouve-t-on les constantes 3 et 3 dans le produit (u−3)(v+3) ?",
      "Pourquoi les facteurs possibles sont-ils ±1, ±3 et ±9 ?",
      "Pourquoi faut-il associer chaque diviseur d à 9/d plutôt que choisir les deux facteurs indépendamment ?",
      "Comment le changement u=x+y, v=x−y transforme-t-il simultanément x²−y² et 6y ?",
      "Pourquoi faut-il vérifier la parité de u+v et u−v avant de revenir à x et y ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu retrouver le produit constant puis expliquer pourquoi le changement x+y, x−y permet de réutiliser exactement la première équation ?",
  },
];

const stageLabels: { id: Stage; label: string; duration: number }[] = [
  { id: "attempt", label: "Énoncé", duration: 60 },
  { id: "discover", label: "Solution et récapitulatif", duration: 120 },
  { id: "teach", label: "Préparation de l’exposé", duration: 45 },
  { id: "explore", label: "Exploration des autres problèmes", duration: 90 },
];

function Tex({ children, display = false }: { children: string; display?: boolean }) {
  const html = katex.renderToString(children, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
    output: "htmlAndMathml",
  });
  return <span className={display ? "tex tex-display" : "tex"} dangerouslySetInnerHTML={{ __html: html }} />;
}

function SectionTimer({ label, duration }: { label: string; duration: number }) {
  const totalSeconds = duration * 60;
  const [seconds, setSeconds] = useState(totalSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || seconds <= 0) return;
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running, seconds]);

  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  const hasStarted = seconds < totalSeconds;

  return <div className={seconds === 0 ? "section-timer time-up" : "section-timer"} aria-label={`Chronomètre : ${label}`}>
    <div className="section-timer-readout" aria-label={`${minutes} minutes et ${secs} secondes`}>{minutes}:{secs}</div>
    <div className="section-timer-controls">
      <button className="timer-primary" onClick={() => setRunning((value) => !value)} disabled={seconds === 0}>{seconds === 0 ? "Terminé" : running ? "Pause" : hasStarted ? "Reprendre" : "Démarrer"}</button>
      <button onClick={() => { setRunning(false); setSeconds(totalSeconds); }} disabled={!hasStarted}>Arrêter</button>
    </div>
    <span className="section-timer-progress" style={{ width: `${(seconds / totalSeconds) * 100}%` }} />
  </div>;
}

function Hotspot({ id, active, onOpen, children }: { id: string; active: boolean; onOpen: (id: string) => void; children: ReactNode }) {
  return <button className="hotspot" aria-pressed={active} aria-expanded={active} aria-controls="explanation-panel" onClick={() => onOpen(id)}>{children}</button>;
}

const explanationTitles: Record<string, string> = {
  "partial-sum": "Somme partielle",
  "residue-collision": "Deux restes égaux",
  "all-residues": "Obtenir tous les restes",
  associativity: "Utiliser l’associativité",
  "constant-slope": "Une proportion constante",
  sufficient: "Nécessaire et suffisant",
  "odd-square": "Carré d’un entier impair",
  "even-exponent": "Pourquoi l’exposant est pair",
  "factor-pairs": "Énumérer des couples de facteurs",
  congruent: "Le critère côté-angle-côté",
  rotation: "Rotation de 90 degrés",
  varignon: "Le théorème de Varignon",
  pythagoras: "La contrainte de Pythagore",
  "cauchy-opt": "Optimiser avec Cauchy–Schwarz",
  attained: "Une borne atteinte",
  invariant: "Qu’est-ce qu’un invariant ?",
  bipartite: "Un coloriage en deux classes",
  induction: "Pourquoi cela vaut toujours",
  "last-step": "Décomposer selon le dernier pas",
  "shortest-path": "Ce qu’impose un chemin minimal",
  "forbidden-state": "Une position interdite vaut zéro",
  extremal: "Le principe extrémal",
  blocks: "Pourquoi des blocs disjoints ?",
  "equality-structure": "Exploiter chaque égalité",
  graph: "Le langage des graphes",
  "odd-cycle": "Pourquoi un cycle impair bloque",
  "case-count": "Compter sans double compte",
  diophantine: "Équation diophantienne",
  "complete-product": "Compléter un produit",
  "change-vars": "Le changement x+y et x−y",
};

function ExplanationBody({ id }: { id: string }) {
  switch (id) {
    case "partial-sum":
      return <div className="explain-copy"><p>Pour une suite <Tex>{String.raw`a_1,a_2,\ldots,a_n`}</Tex>, la <strong>k-ième somme partielle</strong> est la somme des <Tex>{String.raw`k`}</Tex> premiers termes :</p><Tex display>{String.raw`s_k=a_1+a_2+\cdots+a_k.`}</Tex><p>La différence de deux sommes partielles fait disparaître leur début commun :</p><Tex display>{String.raw`s_k-s_j=a_{j+1}+\cdots+a_k\quad(j<k).`}</Tex><div className="why"><b>Rôle ici</b> Cette différence donne la somme des éléments d’un sous-ensemble de <Tex>{String.raw`S`}</Tex>.</div></div>;
    case "residue-collision":
      return <div className="explain-copy"><p>Dire que <Tex>{String.raw`s_j\equiv s_k\ [n]`}</Tex> signifie que <Tex>{String.raw`n`}</Tex> divise <Tex>{String.raw`s_k-s_j`}</Tex>. Or cette différence vaut <Tex>{String.raw`a_{j+1}+\cdots+a_k`}</Tex>.</p><p>Comme <Tex>{String.raw`j\ge1`}</Tex>, ce sous-ensemble ne contient pas <Tex>{String.raw`a_1`}</Tex> : il est donc différent de <Tex>{String.raw`S`}</Tex>. Il est non vide puisque <Tex>{String.raw`j<k`}</Tex>.</p><div className="why"><b>Contradiction</b> L’hypothèse interdit précisément qu’un tel sous-ensemble ait une somme divisible par <Tex>{String.raw`n`}</Tex>.</div></div>;
    case "all-residues":
      return <div className="explain-copy"><p>Dans une division par <Tex>{String.raw`n`}</Tex>, les restes possibles sont <Tex>{String.raw`0,1,\ldots,n-1`}</Tex> : il y en a exactement <Tex>{String.raw`n`}</Tex>.</p><p>Si <Tex>{String.raw`n`}</Tex> nombres ont des restes tous différents, chaque reste possible apparaît exactement une fois. En particulier, l’un des nombres a pour reste <Tex>{String.raw`0`}</Tex> : il est donc divisible par <Tex>{String.raw`n`}</Tex>.</p><div className="mini-example"><b>Exemple modulo 4</b> Quatre restes différents choisis parmi <Tex>{String.raw`0,1,2,3`}</Tex> sont nécessairement ces quatre restes eux-mêmes.</div></div>;
    case "associativity":
      return <div className="explain-copy"><p>L’associativité de l’addition affirme que <Tex>{String.raw`(x+y)+z=x+(y+z)`}</Tex>. Les deux parenthésages désignent donc la même entrée de <Tex>{String.raw`f`}</Tex>.</p><p>On utilise l’équation fonctionnelle une première fois pour calculer <Tex>{String.raw`f((x+y)+z)`}</Tex>, puis une seconde fois pour calculer <Tex>{String.raw`f(x+(y+z))`}</Tex>. Leur égalité force une nouvelle relation entre <Tex>{String.raw`f(x)`}</Tex> et <Tex>{String.raw`f(z)`}</Tex>.</p><div className="why"><b>Réflexe</b> Lorsqu’une opération est associative, comparer deux façons de regrouper trois variables peut révéler une contrainte invisible avec seulement deux variables fixées.</div></div>;
    case "constant-slope":
      return <div className="explain-copy"><p>La comparaison donne <Tex>{String.raw`x(f(z)-1)=z(f(x)-1)`}</Tex>. Pour <Tex>{String.raw`x,z\ne0`}</Tex>, on peut diviser par <Tex>{String.raw`xz`}</Tex> :</p><Tex display>{String.raw`\frac{f(x)-1}{x}=\frac{f(z)-1}{z}.`}</Tex><p>Le quotient a donc la même valeur pour toutes les entrées non nulles. Notons cette valeur <Tex>{String.raw`c`}</Tex>. Alors <Tex>{String.raw`f(x)=1+cx`}</Tex>. La valeur <Tex>{String.raw`x=0`}</Tex> convient aussi puisque l’on a déjà établi <Tex>{String.raw`f(0)=1`}</Tex>.</p></div>;
    case "sufficient":
      return <div className="explain-copy"><p>Une condition est <strong>nécessaire</strong> si toute solution doit la vérifier. Elle est <strong>suffisante</strong> si tout objet qui la vérifie est effectivement une solution.</p><p>Ici, la comparaison prouve que toute solution est de la forme <Tex>{String.raw`f(x)=1+cx`}</Tex>. Il reste à remplacer cette forme dans l’équation initiale. On obtient <Tex>{String.raw`c^2xy=xy`}</Tex> pour tous <Tex>{String.raw`x,y`}</Tex>, donc <Tex>{String.raw`c^2=1`}</Tex>.</p><div className="why"><b>Conclusion</b> Les deux fonctions <Tex>{String.raw`f(x)=1+x`}</Tex> et <Tex>{String.raw`f(x)=1-x`}</Tex> vérifient bien l’identité.</div></div>;
    case "odd-square":
      return <div className="explain-copy"><p>Tout entier impair s’écrit <Tex>{String.raw`2q+1`}</Tex>. Son carré vaut</p><Tex display>{String.raw`(2q+1)^2=4q(q+1)+1\equiv1\ [4].`}</Tex><p>Dans l’équation, <Tex>{String.raw`3^n-8`}</Tex> est impair ; ainsi <Tex>{String.raw`m`}</Tex> est impair et <Tex>{String.raw`m^2+8\equiv1\ [4]`}</Tex>.</p></div>;
    case "even-exponent":
      return <div className="explain-copy"><p>Modulo quatre, <Tex>{String.raw`3\equiv-1`}</Tex>. Par conséquent,</p><Tex display>{String.raw`3^n\equiv(-1)^n\ [4].`}</Tex><p>Le reste vaut <Tex>{String.raw`3`}</Tex> si <Tex>{String.raw`n`}</Tex> est impair, et <Tex>{String.raw`1`}</Tex> si <Tex>{String.raw`n`}</Tex> est pair. Comme le membre de gauche a pour reste <Tex>{String.raw`1`}</Tex>, l’exposant <Tex>{String.raw`n`}</Tex> doit être pair.</p></div>;
    case "factor-pairs":
      return <div className="explain-copy"><p>Après avoir écrit <Tex>{String.raw`n=2k`}</Tex>, l’équation devient</p><Tex display>{String.raw`(3^k-m)(3^k+m)=8.`}</Tex><p>Les deux facteurs sont des entiers positifs et le premier est strictement inférieur au second. Les seuls couples ordonnés possibles sont donc <Tex>{String.raw`(1,8)`}</Tex> et <Tex>{String.raw`(2,4)`}</Tex>.</p><p>Le premier couple donnerait <Tex>{String.raw`2\cdot3^k=9`}</Tex>, impossible. Le second donne <Tex>{String.raw`3^k=3`}</Tex> et <Tex>{String.raw`m=1`}</Tex>, donc <Tex>{String.raw`(m,n)=(1,2)`}</Tex>.</p></div>;
    case "congruent":
      return <div className="explain-copy"><p>Le critère <strong>côté-angle-côté</strong> affirme que deux triangles sont isométriques lorsque deux côtés et l’angle compris entre ces côtés sont respectivement égaux.</p><p>Ici, <Tex>{String.raw`AB=BK`}</Tex> car ce sont des côtés du même carré. De même, <Tex>{String.raw`AD=BC=BN`}</Tex> grâce au parallélogramme et au second carré. Enfin, <Tex>{String.raw`\widehat{DAB}=\widehat{NBK}`}</Tex>.</p><div className="why"><b>Attention</b> Il faut utiliser l’angle situé entre les deux côtés comparés.</div></div>;
    case "rotation":
      return <div className="explain-copy"><p>Une rotation de centre <Tex>{String.raw`O`}</Tex> et d’angle <Tex>{String.raw`90^\circ`}</Tex> conserve les longueurs et transforme toute direction en une direction perpendiculaire.</p><p>La rotation de centre <Tex>{String.raw`O_1`}</Tex> qui envoie <Tex>{String.raw`B`}</Tex> sur <Tex>{String.raw`K`}</Tex> envoie aussi <Tex>{String.raw`D`}</Tex> sur <Tex>{String.raw`N`}</Tex>, d’après l’isométrie de la première partie. Elle envoie donc le milieu <Tex>{String.raw`P`}</Tex> de <Tex>{String.raw`[BD]`}</Tex> sur le milieu <Tex>{String.raw`Q`}</Tex> de <Tex>{String.raw`[KN]`}</Tex>.</p><p>Ainsi <Tex>{String.raw`O_1P=O_1Q`}</Tex> et <Tex>{String.raw`O_1P\perp O_1Q`}</Tex>.</p></div>;
    case "varignon":
      return <div className="explain-copy"><p>Le théorème de Varignon affirme que les milieux des quatre côtés d’un quadrilatère forment un parallélogramme.</p><p>Dans le quadrilatère <Tex>{String.raw`AKNC`}</Tex>, les milieux de <Tex>{String.raw`[AK],[KN],[NC],[CA]`}</Tex> sont respectivement <Tex>{String.raw`O_1,Q,O_2,P`}</Tex>. Ainsi <Tex>{String.raw`O_1QO_2P`}</Tex> est un parallélogramme.</p><div className="why"><b>Fin de la preuve</b> Ses côtés consécutifs <Tex>{String.raw`O_1P`}</Tex> et <Tex>{String.raw`O_1Q`}</Tex> sont égaux et perpendiculaires ; c’est donc un carré.</div></div>;
    case "pythagoras":
      return <div className="explain-copy"><p>Dans le quart de disque, les côtés <Tex>{String.raw`x,y`}</Tex> et la diagonale du rectangle forment un triangle rectangle. Le sommet opposé au centre est sur l’arc : cette diagonale est donc un rayon de longueur <Tex>{String.raw`1`}</Tex>.</p><Tex display>{String.raw`x^2+y^2=1.`}</Tex><p>Dans le cercle entier, la diagonale d’un rectangle inscrit passe par le centre et vaut le diamètre <Tex>{String.raw`2`}</Tex>, donc <Tex>{String.raw`x^2+y^2=4`}</Tex>.</p></div>;
    case "cauchy-opt":
      return <div className="explain-copy"><p>Cauchy–Schwarz appliquée aux vecteurs <Tex>{String.raw`(x,y)`}</Tex> et <Tex>{String.raw`(1,1)`}</Tex> donne</p><Tex display>{String.raw`(x+y)^2\le(x^2+y^2)(1^2+1^2).`}</Tex><p>Dans le quart de disque, cela devient <Tex>{String.raw`x+y\le\sqrt2`}</Tex>, puis <Tex>{String.raw`P=2(x+y)\le2\sqrt2`}</Tex>.</p><p>Dans le cercle entier, on obtient <Tex>{String.raw`x+y\le2\sqrt2`}</Tex>, donc <Tex>{String.raw`P\le4\sqrt2`}</Tex>.</p></div>;
    case "attained":
      return <div className="explain-copy"><p>Une borne supérieure <Tex>{String.raw`M`}</Tex> est un maximum seulement s’il existe une configuration qui donne exactement <Tex>{String.raw`M`}</Tex>.</p><p>Dans Cauchy–Schwarz, l’égalité a lieu lorsque les deux vecteurs sont proportionnels. Ici, cela impose <Tex>{String.raw`x=y`}</Tex>. Dans le quart de disque, <Tex>{String.raw`x=y=1/\sqrt2`}</Tex> existe bien ; le maximum vaut donc <Tex>{String.raw`2\sqrt2`}</Tex>.</p><div className="why"><b>Dans le cercle entier</b> L’égalité donne encore <Tex>{String.raw`x=y`}</Tex> : le rectangle maximal est un carré et son périmètre vaut <Tex>{String.raw`4\sqrt2`}</Tex>.</div></div>;
    case "invariant":
      return <div className="explain-copy"><p>Un <strong>invariant</strong> est une propriété ou une quantité qui reste inchangée après chaque opération autorisée.</p><p>Ici, chaque jeton change individuellement de couleur à chaque tour. Toutefois, la relation entre les deux couleurs ne change pas : s’ils sont sur des couleurs différentes avant le tour, ils le sont encore après.</p><div className="mini-example"><b>Autre invariant courant</b> Si une opération ajoute toujours un nombre pair, la parité du total reste inchangée.</div></div>;
    case "bipartite":
      return <div className="explain-copy"><p>Un ensemble de positions est <strong>biparti</strong> lorsque l’on peut le séparer en deux classes de sorte que tout mouvement autorisé passe d’une classe à l’autre.</p><p>Sur une rangée, les classes sont les cases noires et blanches alternées. Dans un pavage triangulaire, les triangles pointant vers le haut forment une classe et ceux pointant vers le bas l’autre : deux triangles qui partagent un côté ont des orientations opposées.</p></div>;
    case "induction":
      return <div className="explain-copy"><p>Au départ, les deux jetons sont sur des couleurs différentes. Supposons qu’ils le soient avant un tour. Chaque jeton change de couleur pendant ce tour ; ils sont donc encore sur des couleurs différentes après.</p><p>Ce raisonnement se répète après chaque tour. C’est une démonstration par récurrence sur le nombre de tours, même si l’on peut la formuler sans employer ce mot.</p><div className="why"><b>Conséquence</b> Deux positions identiques auraient nécessairement la même couleur. La rencontre est donc impossible.</div></div>;
    case "last-step":
      return <div className="explain-copy"><p>Pour compter les chemins qui arrivent en une position <Tex>{String.raw`T`}</Tex>, on les classe selon leur avant-dernière position.</p><p>Si <Tex>{String.raw`T`}</Tex> est accessible depuis <Tex>{String.raw`U,V,W`}</Tex>, tout chemin vers <Tex>{String.raw`T`}</Tex> provient exactement de l’une de ces trois positions. Ainsi :</p><Tex display>{String.raw`N(T)=N(U)+N(V)+N(W).`}</Tex><p>Les trois familles sont disjointes parce qu’un chemin possède un unique dernier déplacement.</p></div>;
    case "shortest-path":
      return <div className="explain-copy"><p>Pour aller d’un coin au coin opposé d’un cube de <Tex>{String.raw`3\times3\times3`}</Tex> salles, il faut avancer deux fois dans chacune des trois directions : droite, arrière et haut.</p><p>Un chemin minimal contient donc exactement <Tex>{String.raw`2+2+2=6`}</Tex> déplacements. Tout déplacement dans le sens inverse obligerait à effectuer plus tard un déplacement supplémentaire pour le compenser.</p></div>;
    case "forbidden-state":
      return <div className="explain-copy"><p>La salle centrale est interdite : il existe zéro chemin admissible qui s’y termine. On lui attribue donc la valeur <Tex>{String.raw`0`}</Tex>.</p><p>Les salles situées après elle peuvent toujours être calculées par la même relation de récurrence. Les chemins qui seraient passés par le centre contribuent simplement <Tex>{String.raw`0`}</Tex> à la somme.</p><div className="why"><b>Avantage</b> On conserve une règle unique sur tout le cube sans devoir créer de cas particulier à chaque salle voisine.</div></div>;
    case "extremal":
      return <div className="explain-copy"><p>Un raisonnement extrémal cherche d’abord une borne que toute configuration doit respecter, puis une configuration qui atteint cette borne.</p><p>Ici, la contrainte « jamais trois couleurs identiques de suite » limite le nombre de maisons jaunes dans chaque bloc de trois. L’addition de ces limites locales fournit une limite globale.</p><div className="why"><b>Deux obligations</b> Pour prouver que le maximum vaut <Tex>{String.raw`67`}</Tex>, il faut montrer qu’on ne peut pas dépasser <Tex>{String.raw`67`}</Tex> et exhiber un coloriage qui en contient exactement <Tex>{String.raw`67`}</Tex>.</div></div>;
    case "blocks":
      return <div className="explain-copy"><p>Les blocs choisis sont</p><Tex display>{String.raw`(1),\ (2,3,4),\ldots,(98,99,100).`}</Tex><p>Ils sont disjoints et couvrent toutes les maisons exactement une fois. On peut donc additionner directement leurs nombres de maisons jaunes.</p><p>Des blocs qui se chevauchent pourraient compter une même maison plusieurs fois et ne donneraient pas immédiatement une borne sur le total.</p></div>;
    case "equality-structure":
      return <div className="explain-copy"><p>Pour atteindre <Tex>{String.raw`1+33\times2=67`}</Tex>, la maison isolée doit être jaune et chacun des <Tex>{String.raw`33`}</Tex> blocs doit contenir exactement deux jaunes.</p><p>Un bloc est donc <Tex>{String.raw`JJW`}</Tex>, <Tex>{String.raw`JWJ`}</Tex> ou <Tex>{String.raw`WJJ`}</Tex>. Les frontières entre blocs interdisent certaines successions. Avant le premier bloc <Tex>{String.raw`WJJ`}</Tex>, les blocs sont <Tex>{String.raw`JWJ`}</Tex> ; à partir de ce premier bloc, tous les suivants sont <Tex>{String.raw`WJJ`}</Tex>.</p><p>Le premier bloc <Tex>{String.raw`WJJ`}</Tex> peut être l’un des <Tex>{String.raw`33`}</Tex> blocs, ou ne jamais apparaître : <Tex>{String.raw`34`}</Tex> possibilités.</p></div>;
    case "graph":
      return <div className="explain-copy"><p>Un <strong>graphe</strong> est formé de sommets reliés par des arêtes. Ici, les sommets sont les cinq cercles ; une arête relie deux cercles adjacents.</p><p>Un <strong>coloriage propre</strong> attribue une couleur à chaque sommet de sorte que les deux extrémités de toute arête aient des couleurs différentes.</p><div className="why"><b>Rôle ici</b> La disposition géométrique des cercles n’importe plus une fois que la liste des adjacences est connue.</div></div>;
    case "odd-cycle":
      return <div className="explain-copy"><p>Sur un cycle, deux couleurs doivent alterner. Après un nombre pair d’arêtes, on revient à la couleur de départ ; après un nombre impair, on arrive à l’autre couleur.</p><p>Dans un cycle de longueur <Tex>{String.raw`5`}</Tex>, l’alternance force le cinquième sommet à avoir la même couleur que le premier, alors qu’ils sont adjacents. C’est impossible.</p><div className="mini-example"><b>Contraste</b> Un cycle de longueur <Tex>{String.raw`4`}</Tex> se colorie avec deux couleurs : rouge, jaune, rouge, jaune.</div></div>;
    case "case-count":
      return <div className="explain-copy"><p>Il y a <Tex>{String.raw`3`}</Tex> choix pour la couleur de <Tex>{String.raw`A`}</Tex>, puis <Tex>{String.raw`2`}</Tex> pour une couleur différente en <Tex>{String.raw`B`}</Tex>.</p><p>Une fois ces deux couleurs fixées, l’étude des possibilités pour <Tex>{String.raw`C,D,E`}</Tex> donne exactement <Tex>{String.raw`5`}</Tex> prolongements. Chaque coloriage possède un unique couple ordonné de couleurs en <Tex>{String.raw`(A,B)`}</Tex> : aucun n’est donc compté deux fois.</p><Tex display>{String.raw`3\times2\times5=30.`}</Tex></div>;
    case "diophantine":
      return <div className="explain-copy"><p>Une équation diophantienne est une équation dont on cherche les solutions dans les entiers. Cette restriction transforme parfois une infinité de solutions réelles en une liste finie.</p><p>Si deux entiers ont pour produit <Tex>{String.raw`9`}</Tex>, chacun doit être un diviseur entier de <Tex>{String.raw`9`}</Tex>. On peut donc énumérer <Tex>{String.raw`\pm1,\pm3,\pm9`}</Tex>.</p></div>;
    case "complete-product":
      return <div className="explain-copy"><p>On cherche à fabriquer un produit dont le développement contient <Tex>{String.raw`uv+3u-3v`}</Tex> :</p><Tex display>{String.raw`(u-3)(v+3)=uv+3u-3v-9.`}</Tex><p>L’équation initiale affirme que <Tex>{String.raw`uv+3u-3v=18`}</Tex>. Le produit vaut donc <Tex>{String.raw`18-9=9`}</Tex>.</p><div className="why"><b>Réflexe</b> Devant <Tex>{String.raw`uv+au+bv`}</Tex>, essayer <Tex>{String.raw`(u+b)(v+a)`}</Tex> puis ajuster la constante.</div></div>;
    case "change-vars":
      return <div className="explain-copy"><p>La différence de deux carrés suggère les deux facteurs <Tex>{String.raw`x+y`}</Tex> et <Tex>{String.raw`x-y`}</Tex>. Posons</p><Tex display>{String.raw`u=x+y,\qquad v=x-y.`}</Tex><p>Alors <Tex>{String.raw`uv=x^2-y^2`}</Tex> et <Tex>{String.raw`3u-3v=6y`}</Tex>. La seconde équation devient exactement la première.</p><p>Pour revenir aux variables initiales, on additionne puis on soustrait :</p><Tex display>{String.raw`x=\frac{u+v}{2},\qquad y=\frac{u-v}{2}.`}</Tex><p>Ces quotients doivent encore être vérifiés entiers.</p></div>;
    default:
      return null;
  }
}

function ExplanationRail({ id, onClose }: { id: string; onClose: () => void }) {
  return <>
    <button className="rail-backdrop" aria-label="Fermer l’explication" onClick={onClose} />
    <aside id="explanation-panel" className="explanation-rail" aria-live="polite">
      <div className="rail-tools"><span>Explication</span><button onClick={onClose}>Fermer ×</button></div>
      <div className="rail-body"><h2>{explanationTitles[id]}</h2><ExplanationBody id={id} /></div>
    </aside>
  </>;
}

function CounterBoards({ compact = false }: { compact?: boolean }) {
  const triangles = Array.from({ length: 18 }, (_, index) => index);
  return <div className={compact ? "counter-boards compact" : "counter-boards"} aria-label="Deux plateaux coloriés et positions initiales des jetons">
    <div className="counter-board">
      <span className="diagram-label">Rangée</span>
      <div className="square-strip">
        {Array.from({ length: 9 }, (_, index) => <span className={index % 2 ? "light" : "dark"} key={index}>{index === 1 && <b className="counter black">N</b>}{index === 6 && <b className="counter white">B</b>}</span>)}
      </div>
    </div>
    <div className="counter-board">
      <span className="diagram-label">Pavage triangulaire</span>
      <div className="triangle-strip">
        {triangles.map((index) => <span className={index % 2 ? "triangle down light" : "triangle up dark"} key={index}>{index === 2 && <b className="counter black">N</b>}{index === 13 && <b className="counter white">B</b>}</span>)}
      </div>
    </div>
  </div>;
}

function FiveCycle({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(ratio, ratio);
      const cx = rect.width / 2;
      const cy = rect.height / 2 + 3;
      const radius = Math.min(rect.width, rect.height) * .34;
      const points = Array.from({ length: 5 }, (_, index) => {
        const angle = -Math.PI / 2 + index * 2 * Math.PI / 5;
        return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
      });
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = "#f8f8f2";
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.strokeStyle = "#557b73";
      ctx.lineWidth = 2;
      ctx.beginPath();
      points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
      ctx.closePath();
      ctx.stroke();
      const labels = ["A", "B", "C", "D", "E"];
      const colors = ["#f0c95c", "#d9eae2", "#f0c95c", "#d9eae2", "#f0c95c"];
      points.forEach((point, index) => {
        ctx.fillStyle = colors[index];
        ctx.strokeStyle = "#173b3b";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(point.x, point.y, compact ? 18 : 23, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#173b3b";
        ctx.font = `700 ${compact ? 11 : 13}px Arial`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(labels[index], point.x, point.y);
      });
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [compact]);
  return <canvas ref={ref} className={compact ? "cycle-canvas compact" : "cycle-canvas"} aria-label="Cycle A B C D E de longueur cinq" />;
}

function SquaresFigure({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(ratio, ratio);
      const sx = rect.width / 620;
      const sy = rect.height / 360;
      const point = (x: number, y: number) => ({ x: x * sx, y: y * sy });
      const A = point(150, 180), B = point(290, 180), C = point(435, 95);
      const L = point(150, 320), K = point(290, 320);
      const vx = C.x - B.x, vy = C.y - B.y;
      const N = { x: B.x - vy, y: B.y + vx };
      const M = { x: C.x - vy, y: C.y + vx };
      const D = { x: A.x + C.x - B.x, y: A.y + C.y - B.y };
      const O1 = { x: (A.x + K.x) / 2, y: (A.y + K.y) / 2 };
      const O2 = { x: (B.x + M.x) / 2, y: (B.y + M.y) / 2 };
      const P = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
      const Q = { x: (K.x + N.x) / 2, y: (K.y + N.y) / 2 };
      const line = (items: {x:number;y:number}[], color: string, width = 1.4, close = false) => {
        ctx.beginPath();
        items.forEach((item, index) => index ? ctx.lineTo(item.x, item.y) : ctx.moveTo(item.x, item.y));
        if (close) ctx.closePath();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.stroke();
      };
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = "#f8f8f2";
      ctx.fillRect(0, 0, rect.width, rect.height);
      line([A,B,C], "#173b3b", 2, true);
      line([A,L,K,B], "#6d8e87", 1.7, true);
      line([B,N,M,C], "#6d8e87", 1.7, true);
      line([A,B,C,D], "#9baba6", 1.1, true);
      line([A,K,N,C], "#bdc7c0", 1.1, true);
      line([O1,Q,O2,P], "#d09d20", 2.5, true);
      const points: [string,{x:number;y:number}][] = [["A",A],["B",B],["C",C],["D",D],["K",K],["N",N],["O₁",O1],["O₂",O2],["P",P],["Q",Q]];
      points.forEach(([label, p]) => {
        ctx.fillStyle = label.startsWith("O") || label === "P" || label === "Q" ? "#b47e00" : "#173b3b";
        ctx.beginPath(); ctx.arc(p.x, p.y, compact ? 2.4 : 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.font = `${compact ? 9 : 11}px Arial`;
        ctx.fillText(label, p.x + 6, p.y - 6);
      });
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [compact]);
  return <canvas ref={ref} className={compact ? "squares-canvas compact" : "squares-canvas"} aria-label="Triangle ABC, deux carrés extérieurs et carré O1 Q O2 P" />;
}

function ProblemStatement({ id }: { id: string }) {
  switch (id) {
    case "partial-sums":
      return <p>Soit <Tex>{String.raw`S=\{a_1,a_2,\ldots,a_n\}`}</Tex>, où les <Tex>{String.raw`a_i`}</Tex> sont des entiers naturels non nuls distincts. La somme des éléments de tout sous-ensemble non vide différent de <Tex>{String.raw`S`}</Tex> n’est pas divisible par <Tex>{String.raw`n`}</Tex>. Montrer que la somme de tous les éléments de <Tex>{String.raw`S`}</Tex> est divisible par <Tex>{String.raw`n`}</Tex>.</p>;
    case "associativity":
      return <div><p>Déterminer toutes les fonctions <Tex>{String.raw`f:\mathbb R\to\mathbb R`}</Tex> telles que, pour tous réels <Tex>{String.raw`x,y`}</Tex>,</p><Tex display>{String.raw`f(x)f(y)=f(x+y)+xy.`}</Tex></div>;
    case "square-factor":
      return <p>Déterminer tous les couples <Tex>{String.raw`(m,n)`}</Tex> d’entiers naturels non nuls tels que</p>;
    case "rotations":
      return <div><p>Dans un triangle <Tex>{String.raw`ABC`}</Tex>, on construit extérieurement les carrés <Tex>{String.raw`ALKB`}</Tex> et <Tex>{String.raw`BNMC`}</Tex>. Leurs centres sont <Tex>{String.raw`O_1,O_2`}</Tex>. Le point <Tex>{String.raw`D`}</Tex> est choisi de sorte que <Tex>{String.raw`ABCD`}</Tex> soit un parallélogramme. Enfin, <Tex>{String.raw`Q`}</Tex> est le milieu de <Tex>{String.raw`[KN]`}</Tex> et <Tex>{String.raw`P`}</Tex> celui de <Tex>{String.raw`[AC]`}</Tex>.</p><ol className="statement-parts"><li>Montrer que les triangles <Tex>{String.raw`ABD`}</Tex> et <Tex>{String.raw`BKN`}</Tex> sont isométriques.</li><li>Montrer que <Tex>{String.raw`O_1QO_2P`}</Tex> est un carré.</li></ol><SquaresFigure compact /></div>;
    case "rectangle":
      return <div><ol className="statement-parts"><li>Un rectangle est inscrit dans un quart de disque de rayon <Tex>{String.raw`1`}</Tex>, avec un sommet au centre et le sommet opposé sur l’arc. Montrer que son périmètre ne peut pas être <Tex>{String.raw`3`}</Tex>, puis déterminer son périmètre maximal.</li><li>Un rectangle est inscrit dans un cercle de rayon <Tex>{String.raw`1`}</Tex>. Montrer que celui dont le périmètre est maximal est un carré, puis calculer ce périmètre.</li></ol></div>;
    case "invariant":
      return <div><p>Sur les deux plateaux ci-dessous, un jeton noir et un jeton blanc partent des positions marquées et se déplacent simultanément.</p><ol className="statement-parts"><li>Sur la rangée, chaque jeton se déplace d’une case vers la gauche ou vers la droite. Montrer qu’ils ne peuvent jamais se trouver sur la même case.</li><li>Sur le pavage triangulaire, chaque jeton passe dans une case partageant un côté avec la sienne. Peuvent-ils se rencontrer ? Justifier la réponse pour toute suite de mouvements.</li></ol><CounterBoards compact /></div>;
    case "paths":
      return <div><ol className="statement-parts"><li>Dans un quadrillage orienté, le nombre de chemins allant de <Tex>{String.raw`A`}</Tex> vers <Tex>{String.raw`B,C,D`}</Tex> est respectivement <Tex>{String.raw`b,c,d`}</Tex>. Les seuls derniers pas vers <Tex>{String.raw`B`}</Tex> viennent de <Tex>{String.raw`C`}</Tex> ou <Tex>{String.raw`D`}</Tex>. Expliquer pourquoi <Tex>{String.raw`b=c+d`}</Tex>.</li><li>Une maison possède <Tex>{String.raw`27`}</Tex> salles disposées en un cube <Tex>{String.raw`3\times3\times3`}</Tex>. Combien de chemins minimaux relient deux salles situées à des coins opposés sans passer par la salle centrale ?</li></ol></div>;
    case "houses":
      return <div><p>Cent maisons alignées sont peintes en blanc ou en jaune. Trois maisons consécutives ne peuvent jamais être de la même couleur.</p><ol className="statement-parts"><li>Montrer qu’il y a au plus <Tex>{String.raw`67`}</Tex> maisons jaunes.</li><li>Compter les coloriages comportant exactement <Tex>{String.raw`67`}</Tex> maisons jaunes.</li></ol></div>;
    case "graph":
      return <div><p>Les cinq sommets <Tex>{String.raw`A,B,C,D,E`}</Tex> forment un cycle. Deux sommets reliés doivent recevoir des couleurs différentes.</p><ol className="statement-parts"><li>Donner un coloriage utilisant trois couleurs et montrer que deux couleurs ne suffisent pas.</li><li>Compter tous les coloriages possibles avec trois couleurs.</li></ol><FiveCycle compact /></div>;
    case "product-trick":
      return <div><ol className="statement-parts"><li>Réécrire <Tex>{String.raw`uv+3u-3v-18=0`}</Tex> sous la forme <Tex>{String.raw`(u-a)(v+b)=9`}</Tex>, puis déterminer tous les couples d’entiers <Tex>{String.raw`(u,v)`}</Tex>.</li><li>Déterminer tous les couples d’entiers <Tex>{String.raw`(x,y)`}</Tex> tels que <Tex>{String.raw`x^2-y^2+6y-18=0`}</Tex>.</li></ol></div>;
    default:
      return null;
  }
}

function StatementFormula({ id }: { id: string }) {
  if (id === "square-factor") return <Tex display>{String.raw`m^2+8=3^n.`}</Tex>;
  return null;
}

function AttemptView({ problem }: { problem: Problem }) {
  const [hintsShown, setHintsShown] = useState(0);
  return <div className="stage-view attempt-view">
    <section className="problem-card">
      <div className="card-label">Énoncé</div>
      <ProblemStatement id={problem.id} />
      <StatementFormula id={problem.id} />
      <div className="problem-actions"><a href={problem.source} target="_blank" rel="noreferrer">Énoncé original ↗</a><a href={problem.solutionSource} target="_blank" rel="noreferrer">Solution officielle ↗</a></div>
    </section>
    <section className="hint-ladder">
      <div className="section-heading"><h2>Indices</h2><span>{hintsShown}/{problem.hints.length} révélés</span></div>
      <ol>{problem.hints.slice(0, hintsShown).map((hint, index) => <li key={index}><span>{index + 1}</span><div>{hint}</div></li>)}</ol>
      {hintsShown < problem.hints.length && <button className="reveal-button" onClick={() => setHintsShown((value) => value + 1)}>Révéler l’indice {hintsShown + 1} →</button>}
    </section>
  </div>;
}

function LearnArticle({ problem, activeExplanation, onOpen }: { problem: Problem; activeExplanation: string | null; onOpen: (id: string) => void }) {
  const highlight = (id: string, children: ReactNode) => <Hotspot id={id} active={activeExplanation === id} onOpen={onOpen}>{children}</Hotspot>;
  let article: ReactNode;

  if (problem.id === "partial-sums") article = <>
    <p>Choisissons un ordre des éléments de <Tex>{String.raw`S`}</Tex> et définissons les {highlight("partial-sum", "sommes partielles")} <Tex>{String.raw`s_k=a_1+\cdots+a_k`}</Tex>, pour <Tex>{String.raw`1\le k\le n`}</Tex>. Étudions leurs restes modulo <Tex>{String.raw`n`}</Tex>.</p>
    <p>Supposons que deux de ces restes soient égaux : <Tex>{String.raw`s_j\equiv s_k\ [n]`}</Tex> avec <Tex>{String.raw`j<k`}</Tex>. Ces {highlight("residue-collision", "deux restes égaux")} donnent</p>
    <Tex display>{String.raw`s_k-s_j=a_{j+1}+\cdots+a_k\equiv0\ [n].`}</Tex>
    <p>Les éléments <Tex>{String.raw`a_{j+1},\ldots,a_k`}</Tex> forment un sous-ensemble non vide de <Tex>{String.raw`S`}</Tex>. Il ne contient pas <Tex>{String.raw`a_1`}</Tex>, donc il est différent de <Tex>{String.raw`S`}</Tex>. Sa somme serait divisible par <Tex>{String.raw`n`}</Tex>, contrairement à l’hypothèse. Les restes de <Tex>{String.raw`s_1,\ldots,s_n`}</Tex> sont donc tous différents.</p>
    <p>Les restes possibles dans une division par <Tex>{String.raw`n`}</Tex> sont <Tex>{String.raw`0,1,\ldots,n-1`}</Tex>. Nos <Tex>{String.raw`n`}</Tex> sommes partielles doivent donc {highlight("all-residues", "prendre toutes ces valeurs")}. L’une d’elles a pour reste <Tex>{String.raw`0`}</Tex> : elle est divisible par <Tex>{String.raw`n`}</Tex>.</p>
    <p>Si cette somme était <Tex>{String.raw`s_k`}</Tex> avec <Tex>{String.raw`k<n`}</Tex>, le sous-ensemble <Tex>{String.raw`\{a_1,\ldots,a_k\}`}</Tex> serait non vide, différent de <Tex>{String.raw`S`}</Tex> et de somme divisible par <Tex>{String.raw`n`}</Tex>. C’est impossible. Il reste donc <Tex>{String.raw`s_n=a_1+\cdots+a_n\equiv0\ [n]`}</Tex>, ce qu’il fallait démontrer.</p>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Quand on cherche une somme divisible par <Tex>{String.raw`n`}</Tex>, les sommes partielles transforment deux restes égaux en somme d’un bloc d’éléments.</span></div>
  </>;
  else if (problem.id === "associativity") article = <>
    <p>Avec <Tex>{String.raw`x=y=0`}</Tex>, l’équation donne <Tex>{String.raw`f(0)^2=f(0)`}</Tex>, donc <Tex>{String.raw`f(0)\in\{0,1\}`}</Tex>. D’autre part, <Tex>{String.raw`y=0`}</Tex> donne <Tex>{String.raw`f(x)f(0)=f(x)`}</Tex>. Si <Tex>{String.raw`f(0)=0`}</Tex>, alors <Tex>{String.raw`f(x)=0`}</Tex> pour tout <Tex>{String.raw`x`}</Tex>, ce qui contredit l’équation pour <Tex>{String.raw`x=y=1`}</Tex>. Ainsi <Tex>{String.raw`f(0)=1`}</Tex>.</p>
    <p>Réécrivons l’équation sous la forme <Tex>{String.raw`f(u+v)=f(u)f(v)-uv`}</Tex>. Nous allons maintenant {highlight("associativity", "utiliser l’associativité")} pour développer <Tex>{String.raw`f(x+y+z)`}</Tex> de deux façons :</p>
    <Tex display>{String.raw`\begin{aligned}f((x+y)+z)={}&f(x)f(y)f(z)\\&-xyf(z)-xz-yz,\\[3pt]f(x+(y+z))={}&f(x)f(y)f(z)\\&-yzf(x)-xy-xz.
    \end{aligned}`}</Tex>
    <p>Les deux membres de gauche sont égaux. Après simplification,</p>
    <Tex display>{String.raw`xy(f(z)-1)=yz(f(x)-1).`}</Tex>
    <p>Prenons <Tex>{String.raw`y=1`}</Tex>. On obtient <Tex>{String.raw`x(f(z)-1)=z(f(x)-1)`}</Tex>. Cette relation impose une {highlight("constant-slope", "proportion constante")} : il existe un réel <Tex>{String.raw`c`}</Tex> tel que <Tex>{String.raw`f(x)=1+cx`}</Tex> pour tout réel <Tex>{String.raw`x`}</Tex>.</p>
    <p>Remplaçons cette forme dans l’équation initiale. Les termes constants et linéaires se compensent, et il reste <Tex>{String.raw`c^2xy=xy`}</Tex> pour tous <Tex>{String.raw`x,y`}</Tex>. Donc <Tex>{String.raw`c^2=1`}</Tex>. La {highlight("sufficient", "vérification finale")} confirme les deux solutions :</p>
    <Tex display>{String.raw`\boxed{f(x)=1+x}\qquad\text{ou}\qquad\boxed{f(x)=1-x}.`}</Tex>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Dans une équation fonctionnelle liée à une opération associative, calculer une entrée à trois variables avec deux parenthésages différents.</span></div>
  </>;
  else if (problem.id === "square-factor") article = <>
    <p>Supposons que <Tex>{String.raw`m^2+8=3^n`}</Tex>. Le membre de droite est impair, donc <Tex>{String.raw`m^2`}</Tex>, puis <Tex>{String.raw`m`}</Tex>, sont impairs. Un {highlight("odd-square", "carré impair")} est congru à <Tex>{String.raw`1`}</Tex> modulo <Tex>{String.raw`4`}</Tex>. Ainsi</p>
    <Tex display>{String.raw`3^n=m^2+8\equiv1\ [4].`}</Tex>
    <p>Comme <Tex>{String.raw`3\equiv-1\ [4]`}</Tex>, on a <Tex>{String.raw`3^n\equiv(-1)^n\ [4]`}</Tex>. Le reste vaut <Tex>{String.raw`1`}</Tex> seulement si <Tex>{String.raw`n`}</Tex> est pair. Écrivons donc <Tex>{String.raw`n=2k`}</Tex>. Cette {highlight("even-exponent", "parité de l’exposant")} rend <Tex>{String.raw`3^n`}</Tex> carré.</p>
    <p>L’équation devient une différence de deux carrés :</p>
    <Tex display>{String.raw`8=3^{2k}-m^2=(3^k-m)(3^k+m).`}</Tex>
    <p>Les deux facteurs sont des entiers strictement positifs et le premier est inférieur au second. L’{highlight("factor-pairs", "énumération des facteurs")} de <Tex>{String.raw`8`}</Tex> ne laisse que <Tex>{String.raw`(1,8)`}</Tex> et <Tex>{String.raw`(2,4)`}</Tex>.</p>
    <p>Le premier couple donnerait <Tex>{String.raw`2\cdot3^k=9`}</Tex>, impossible. Le second donne <Tex>{String.raw`2\cdot3^k=6`}</Tex>, donc <Tex>{String.raw`k=1`}</Tex>, puis <Tex>{String.raw`m=1`}</Tex>. On vérifie que <Tex>{String.raw`1^2+8=3^2`}</Tex>. L’unique solution est</p>
    <Tex display>{String.raw`\boxed{(m,n)=(1,2)}.`}</Tex>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Utiliser d’abord un modulo pour forcer une parité, puis factoriser pour exploiter le fait que les solutions doivent être entières.</span></div>
  </>;
  else if (problem.id === "rotations") article = <>
    <p>Dans le carré <Tex>{String.raw`ALKB`}</Tex>, <Tex>{String.raw`AB=BK`}</Tex>. Dans le parallélogramme <Tex>{String.raw`ABCD`}</Tex> et le carré <Tex>{String.raw`BNMC`}</Tex>, <Tex>{String.raw`AD=BC=BN`}</Tex>.</p>
    <p>Comme <Tex>{String.raw`AD\parallel BC`}</Tex>, les angles <Tex>{String.raw`\widehat{DAB}`}</Tex> et <Tex>{String.raw`\widehat{ABC}`}</Tex> sont supplémentaires. Les deux angles droits construits en <Tex>{String.raw`B`}</Tex> donnent aussi <Tex>{String.raw`\widehat{NBK}=180^\circ-\widehat{ABC}`}</Tex>. Ainsi <Tex>{String.raw`\widehat{DAB}=\widehat{NBK}`}</Tex>. Le critère {highlight("congruent", "côté-angle-côté")} prouve que <Tex>{String.raw`ABD`}</Tex> et <Tex>{String.raw`BKN`}</Tex> sont isométriques.</p>
    <p>Les diagonales d’un parallélogramme se coupent en leur milieu. Comme <Tex>{String.raw`P`}</Tex> est le milieu de <Tex>{String.raw`[AC]`}</Tex>, il est aussi le milieu de <Tex>{String.raw`[BD]`}</Tex>. La {highlight("rotation", "rotation de 90°")} de centre <Tex>{String.raw`O_1`}</Tex> qui envoie <Tex>{String.raw`B`}</Tex> sur <Tex>{String.raw`K`}</Tex> envoie <Tex>{String.raw`D`}</Tex> sur <Tex>{String.raw`N`}</Tex>. Elle envoie donc <Tex>{String.raw`P`}</Tex> sur <Tex>{String.raw`Q`}</Tex>. Par conséquent,</p>
    <Tex display>{String.raw`O_1P=O_1Q\qquad\text{et}\qquad O_1P\perp O_1Q.`}</Tex>
    <p>Considérons maintenant le quadrilatère <Tex>{String.raw`AKNC`}</Tex>. Les points <Tex>{String.raw`O_1,Q,O_2,P`}</Tex> sont les milieux successifs de ses quatre côtés. Le {highlight("varignon", "théorème de Varignon")} montre que <Tex>{String.raw`O_1QO_2P`}</Tex> est un parallélogramme.</p>
    <p>Ce parallélogramme possède deux côtés consécutifs égaux et perpendiculaires. C’est donc à la fois un rectangle et un losange, donc un carré.</p>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Devant des carrés construits, chercher une rotation de <Tex>{String.raw`90^\circ`}</Tex> ; devant quatre milieux, chercher le parallélogramme de Varignon.</span></div>
  </>;
  else if (problem.id === "rectangle") article = <>
    <p>Notons <Tex>{String.raw`x,y`}</Tex> les côtés du rectangle placé dans le quart de disque. Sa diagonale est un rayon du cercle. Le {highlight("pythagoras", "théorème de Pythagore")} donne <Tex>{String.raw`x^2+y^2=1`}</Tex>, tandis que son périmètre vaut <Tex>{String.raw`P=2(x+y)`}</Tex>.</p>
    <p>Par {highlight("cauchy-opt", "Cauchy–Schwarz")},</p>
    <Tex display>{String.raw`(x+y)^2\le2(x^2+y^2)=2.`}</Tex>
    <p>Comme <Tex>{String.raw`x,y>0`}</Tex>, on obtient <Tex>{String.raw`x+y\le\sqrt2`}</Tex>, donc <Tex>{String.raw`P\le2\sqrt2<3`}</Tex>. Un périmètre égal à <Tex>{String.raw`3`}</Tex> est donc impossible.</p>
    <p>La borne est {highlight("attained", "effectivement atteinte")} lorsque <Tex>{String.raw`x=y=1/\sqrt2`}</Tex>. Le périmètre maximal dans le quart de disque est donc <Tex>{String.raw`2\sqrt2`}</Tex>.</p>
    <p>Dans le cercle entier, la diagonale du rectangle est un diamètre de longueur <Tex>{String.raw`2`}</Tex>. Ainsi <Tex>{String.raw`x^2+y^2=4`}</Tex>. La même inégalité donne <Tex>{String.raw`x+y\le2\sqrt2`}</Tex>, donc <Tex>{String.raw`P\le4\sqrt2`}</Tex>. L’égalité impose <Tex>{String.raw`x=y=\sqrt2`}</Tex> : le rectangle maximal est un carré et son périmètre vaut <Tex>{String.raw`4\sqrt2`}</Tex>.</p>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Traduire la figure en une équation de contrainte, majorer la quantité à optimiser, puis vérifier précisément le cas d’égalité.</span></div>
  </>;
  else if (problem.id === "invariant") article = <>
    <p>Sur la rangée, colorions alternativement les cases en foncé et en clair. Un déplacement d’une case fait toujours passer un jeton d’une couleur à l’autre. Les deux jetons commencent sur des couleurs différentes.</p>
    <p>À chaque tour, les deux couleurs changent simultanément. La propriété « les jetons occupent des couleurs différentes » reste donc vraie : c’est un {highlight("invariant", "invariant de coloriage")}. Puisque deux jetons sur la même case auraient nécessairement la même couleur, ils ne peuvent jamais se rencontrer.</p>
    <p>Pour le pavage triangulaire, colorions d’une couleur les triangles pointant vers le haut et de l’autre les triangles pointant vers le bas. Deux triangles partageant un côté ont des orientations opposées : ce {highlight("bipartite", "coloriage en deux classes")} fait encore changer de couleur à chaque mouvement.</p>
    <p>Les deux jetons partent sur des couleurs différentes et changent tous deux de couleur à chaque tour. Par {highlight("induction", "répétition du raisonnement")}, ils restent sur des couleurs différentes après n’importe quel nombre de tours. Ils ne peuvent donc pas se rencontrer sur le second plateau non plus.</p>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Quand une exploration de tous les mouvements est impossible, chercher une classification des positions que chaque mouvement modifie de façon prévisible.</span></div>
  </>;
  else if (problem.id === "paths") article = <>
    <p>Dans le petit quadrillage, tout chemin allant de <Tex>{String.raw`A`}</Tex> à <Tex>{String.raw`B`}</Tex> possède un unique dernier pas : il vient soit de <Tex>{String.raw`C`}</Tex>, soit de <Tex>{String.raw`D`}</Tex>. La {highlight("last-step", "décomposition du dernier pas")} donne donc <Tex>{String.raw`b=c+d`}</Tex>.</p>
    <p>Représentons maintenant la maison par trois quadrillages <Tex>{String.raw`3\times3`}</Tex> superposés. Un {highlight("shortest-path", "chemin minimal")} du premier coin au coin opposé effectue exactement deux déplacements vers la droite, deux vers l’arrière et deux vers le haut. Il ne se déplace jamais dans le sens inverse.</p>
    <p>Inscrivons <Tex>{String.raw`1`}</Tex> dans la salle de départ. Dans chaque autre salle, inscrivons la somme des nombres placés dans les salles qui peuvent la précéder immédiatement. Cette règle compte chaque chemin exactement une fois, selon son dernier déplacement.</p>
    <p>La salle centrale est interdite. Nous lui attribuons donc {highlight("forbidden-state", "la valeur zéro")}. La même relation de récurrence s’applique ensuite aux salles suivantes sans compter les chemins qui traverseraient le piège.</p>
    <p>En remplissant successivement les trois couches, les trois salles qui précèdent la salle finale contiennent chacune <Tex>{String.raw`18`}</Tex>. Le nombre cherché est</p>
    <Tex display>{String.raw`18+18+18=\boxed{54}.`}</Tex>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Pour dénombrer des chemins, classer les possibilités selon leur dernier pas et construire une relation de récurrence locale.</span></div>
  </>;
  else if (problem.id === "houses") article = <>
    <p>Numérotons les maisons de <Tex>{String.raw`1`}</Tex> à <Tex>{String.raw`100`}</Tex>. Isolons la première maison, puis formons les <Tex>{String.raw`33`}</Tex> {highlight("blocks", "blocs disjoints")} suivants :</p>
    <Tex display>{String.raw`(2,3,4),(5,6,7),\ldots,(98,99,100).`}</Tex>
    <p>Chaque bloc de trois contient au plus deux maisons jaunes, sinon il contiendrait trois jaunes consécutives. La première maison contribue au plus une jaune. Ainsi, le {highlight("extremal", "raisonnement extrémal")} donne</p>
    <Tex display>{String.raw`1+33\times2=67.`}</Tex>
    <p>Cette borne est atteinte, par exemple, avec une première maison jaune suivie de <Tex>{String.raw`33`}</Tex> blocs <Tex>{String.raw`WJJ`}</Tex>. Le maximum est donc bien <Tex>{String.raw`67`}</Tex>.</p>
    <p>Comptons maintenant les coloriages maximaux. Toutes les bornes précédentes doivent être des égalités : la première maison est jaune et chacun des <Tex>{String.raw`33`}</Tex> blocs contient exactement deux jaunes. Chaque bloc est donc <Tex>{String.raw`JJW`}</Tex>, <Tex>{String.raw`JWJ`}</Tex> ou <Tex>{String.raw`WJJ`}</Tex>.</p>
    <p>Le premier bloc ne peut pas être <Tex>{String.raw`JJW`}</Tex>, sinon les trois premières maisons seraient jaunes. Un bloc <Tex>{String.raw`JWJ`}</Tex> peut être suivi de <Tex>{String.raw`JWJ`}</Tex> ou <Tex>{String.raw`WJJ`}</Tex>. Après un bloc <Tex>{String.raw`WJJ`}</Tex>, tous les suivants doivent être <Tex>{String.raw`WJJ`}</Tex>. Cette {highlight("equality-structure", "structure du cas d’égalité")} est déterminée par la position du premier bloc <Tex>{String.raw`WJJ`}</Tex>, ou par son absence.</p>
    <p>Il y a <Tex>{String.raw`33`}</Tex> positions possibles pour ce premier bloc, plus une possibilité où tous les blocs sont <Tex>{String.raw`JWJ`}</Tex>. Le nombre de coloriages est donc <Tex>{String.raw`\boxed{34}`}</Tex>.</p>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Après avoir obtenu une borne par plusieurs petites inégalités, l’égalité globale force l’égalité dans chacune d’elles et rigidifie toute la configuration.</span></div>
  </>;
  else if (problem.id === "graph") article = <>
    <p>Ne conservons de la figure que les cinq sommets et leurs relations d’adjacence : c’est le {highlight("graph", "langage des graphes")}. Les arêtes forment le cycle <Tex>{String.raw`A-B-C-D-E-A`}</Tex>.</p>
    <p>Avec deux couleurs, supposons <Tex>{String.raw`A`}</Tex> rouge et <Tex>{String.raw`B`}</Tex> jaune. L’alternance force successivement <Tex>{String.raw`C`}</Tex> rouge, <Tex>{String.raw`D`}</Tex> jaune et <Tex>{String.raw`E`}</Tex> rouge. Mais <Tex>{String.raw`E`}</Tex> est adjacent à <Tex>{String.raw`A`}</Tex>. Ce {highlight("odd-cycle", "cycle impair")} ne peut donc pas être colorié avec deux couleurs.</p>
    <p>Utilisons maintenant trois couleurs. Il y a <Tex>{String.raw`3`}</Tex> choix pour <Tex>{String.raw`A`}</Tex>, puis <Tex>{String.raw`2`}</Tex> choix différents pour <Tex>{String.raw`B`}</Tex>. Fixons par exemple <Tex>{String.raw`A=P`}</Tex> et <Tex>{String.raw`B=O`}</Tex>.</p>
    <p>Le sommet <Tex>{String.raw`C`}</Tex> vaut soit <Tex>{String.raw`P`}</Tex>, soit la troisième couleur <Tex>{String.raw`W`}</Tex>. Si <Tex>{String.raw`C=P`}</Tex>, il existe deux choix complets pour <Tex>{String.raw`D,E`}</Tex>. Si <Tex>{String.raw`C=W`}</Tex>, il en existe trois. Il y a donc cinq prolongements pour chaque couple de couleurs fixé en <Tex>{String.raw`A,B`}</Tex>.</p>
    <p>Le {highlight("case-count", "dénombrement sans doublon")} donne finalement</p>
    <Tex display>{String.raw`3\times2\times(2+3)=\boxed{30}.`}</Tex>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Fixer d’abord quelques choix qui brisent la symétrie, compter tous leurs prolongements, puis multiplier par le nombre de choix initiaux.</span></div>
  </>;
  else article = <>
    <p>Développons <Tex>{String.raw`(u-3)(v+3)`}</Tex> :</p>
    <Tex display>{String.raw`(u-3)(v+3)=uv+3u-3v-9.`}</Tex>
    <p>L’équation <Tex>{String.raw`uv+3u-3v-18=0`}</Tex> est donc équivalente à</p>
    <Tex display>{String.raw`(u-3)(v+3)=9.`}</Tex>
    <p>Nous avons {highlight("complete-product", "complété un produit")}. Comme <Tex>{String.raw`u,v`}</Tex> sont entiers, <Tex>{String.raw`u-3`}</Tex> et <Tex>{String.raw`v+3`}</Tex> forment un couple de diviseurs de <Tex>{String.raw`9`}</Tex>. L’{highlight("diophantine", "équation diophantienne")} possède donc exactement les solutions</p>
    <Tex display>{String.raw`\begin{gathered}(u,v)=(4,6),(6,0),(12,-2),\\(2,-12),(0,-6),(-6,-4).
    \end{gathered}`}</Tex>
    <p>Dans la seconde équation, posons <Tex>{String.raw`u=x+y`}</Tex> et <Tex>{String.raw`v=x-y`}</Tex>. Ce {highlight("change-vars", "changement de variables")} donne <Tex>{String.raw`uv=x^2-y^2`}</Tex> et <Tex>{String.raw`3u-3v=6y`}</Tex>. L’équation devient exactement celle que nous venons de résoudre.</p>
    <p>Pour chaque couple <Tex>{String.raw`(u,v)`}</Tex>, calculons <Tex>{String.raw`x=(u+v)/2`}</Tex> et <Tex>{String.raw`y=(u-v)/2`}</Tex>. Tous les résultats sont entiers. Les solutions sont</p>
    <Tex display>{String.raw`\begin{gathered}(x,y)=(5,-1),(3,3),(5,7),\\(-5,7),(-3,3),(-5,-1).
    \end{gathered}`}</Tex>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Transformer une expression bilinéaire en produit constant ; pour une différence de carrés, essayer les variables somme et différence.</span></div>
  </>;

  return <div className="discover-layout"><article className="proof-article"><p className="eyebrow">Solution expliquée</p><h2>La démonstration</h2><p className="highlight-help">Touchez un passage surligné <span aria-hidden="true">+</span> pour ouvrir son explication.</p>{article}</article></div>;
}

function RecapView({ problem }: { problem: Problem }) {
  return <section className="recap-view">
    <div className="section-heading"><div><p className="eyebrow">Récapitulatif</p><h2>Questions de compréhension</h2></div></div>
    <p className="recap-instruction">Réponds oralement ou par écrit, sans recopier la solution. Si une réponse reste floue, reviens seulement au passage concerné.</p>
    <ol className="recap-list">{problem.recapQuestions.map((question) => <li key={question}>{question}</li>)}</ol>
    <p className="research-note">Se rappeler activement une idée et la reconstruire produit de meilleurs apprentissages conceptuels qu’une simple relecture. <a href="https://pubmed.ncbi.nlm.nih.gov/21252317/" target="_blank" rel="noreferrer">Karpicke et Blunt, <i>Science</i>, 2011 ↗</a></p>
  </section>;
}

function TeachView({ problem }: { problem: Problem }) {
  return <div className="stage-view teach-view">
    <div className="section-heading"><div><p className="eyebrow">Préparation</p><h2>Conseils pour ton exposé</h2></div></div>
    <p className="teaching-evidence">Préparer puis expliquer une notion à quelqu’un d’autre aide à organiser les idées et améliore la compréhension différée. <a href="https://doi.org/10.1016/j.cedpsych.2014.01.001" target="_blank" rel="noreferrer">Fiorella et Mayer, 2014 ↗</a></p>
    <ol className="presentation-tips">
      <li><b>Choisis l’idée principale.</b><p>Décide ce que tes camarades doivent absolument comprendre à la fin. Ici : {problem.bridgeTo}.</p></li>
      <li><b>Relie-la au jour 1.</b><p>Commence par rappeler brièvement l’outil déjà connu : {problem.bridgeFrom}. Explique ensuite ce que le nouveau problème ajoute.</p></li>
      <li><b>Explique les raisons.</b><p>À chaque étape importante, sois capable de répondre à « pourquoi ce choix ? » et « pourquoi cette conclusion est-elle vraie ? ».</p></li>
      <li><b>Prépare le tableau.</b><p>Écris assez grand, définis les notations avant de les employer et décide ce qui doit rester visible pendant toute la preuve.</p><a href="https://ocw.mit.edu/courses/18-821-project-laboratory-in-mathematics-spring-2013/365d304816fa8693cc6f80d5af887818_MIT18_821S13_presentchklst.pdf" target="_blank" rel="noreferrer">Liste de contrôle du MIT ↗</a></li>
      <li><b>Répète une fois.</b><p>Présente la preuve à voix haute et chronomètre-toi. Coupe les détails qui cachent l’idée centrale, mais conserve toutes les justifications nécessaires.</p></li>
    </ol>
    <section className="later-review"><p className="eyebrow">À revoir plus tard, si tu le souhaites</p><p>{problem.laterQuestion}</p></section>
  </div>;
}

function ShortStatement({ problem }: { problem: Problem }) {
  return <article className="explore-card"><span>{problem.number}</span><div><b>{problem.title}</b><small>{problem.field}</small><p>{problem.bridgeTo}</p></div></article>;
}

function ExploreView({ activeProblem }: { activeProblem: Problem }) {
  return <div className="stage-view explore-view">
    <div className="section-heading"><div><p className="eyebrow">Avant les exposés</p><h2>Les neuf autres problèmes</h2></div><span>10 min par problème</span></div>
    <p className="recap-instruction">Pour chaque problème, lis l’énoncé dans son onglet sans révéler les indices. Note seulement ce qu’il demande, une première piste et l’obstacle principal. Reviens ensuite à cette liste et passe au suivant.</p>
    <div className="explore-grid">{problems.filter((problem) => problem.id !== activeProblem.id).map((problem) => <ShortStatement key={problem.id} problem={problem} />)}</div>
  </div>;
}

function WorkflowSection({ stage, open, onToggle, children }: { stage: Stage; open: boolean; onToggle: () => void; children: ReactNode }) {
  const index = stageLabels.findIndex((item) => item.id === stage);
  const meta = stageLabels[index];
  const contentId = `contenu-jour2-${stage}`;
  return <section id={`etape-jour2-${stage}`} className={open ? "workflow-section open" : "workflow-section"}>
    <div className="workflow-header">
      <button className="workflow-toggle" aria-expanded={open} aria-controls={contentId} onClick={onToggle}><span className="workflow-number">{String(index + 1).padStart(2, "0")}</span><span className="workflow-name"><b>{meta.label}</b><small>{meta.duration} min</small></span><span className="workflow-symbol" aria-hidden="true">{open ? "−" : "+"}</span></button>
      <SectionTimer label={meta.label} duration={meta.duration} />
    </div>
    {open && <div id={contentId} className="workflow-content">{children}</div>}
  </section>;
}

export default function DayTwo() {
  const [activeProblemIndex, setActiveProblemIndex] = useState(0);
  const [openStages, setOpenStages] = useState<Stage[]>([]);
  const [activeExplanation, setActiveExplanation] = useState<string | null>(null);
  const problem = problems[activeProblemIndex];
  const openExplanation = (id: string) => setActiveExplanation((active) => active === id ? null : id);
  const switchProblem = (index: number) => { setActiveProblemIndex(index); setOpenStages([]); setActiveExplanation(null); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const toggleStage = (next: Stage) => {
    const isOpen = openStages.includes(next);
    setOpenStages((open) => isOpen ? open.filter((item) => item !== next) : [...open, next]);
    setActiveExplanation(null);
  };

  return <main id="top" className="day-two">
    <header className="site-header">
      <a className="wordmark" href="#top"><span className="mark">VSO</span><span><b>VSO Proof Lab · Jour 2</b><small>Un projet de CMath Burkina</small></span></a>
      <nav className="notebook-actions" aria-label="Navigation du cahier">
        <a className="day-link" href="/blog/vso-proof-lab/">Jour 1</a>
        <a className="day-link" href="/blog/vso-proof-lab/jour-3/">Jour 3</a>
        <a className="notebook-back" href="/#blog">← Interactive Notebooks</a>
      </nav>
    </header>

    <nav className="problem-tabs day-two-tabs" aria-label="Problèmes du jour 2">
      {problems.map((item, index) => <button key={item.id} aria-current={index === activeProblemIndex ? "page" : undefined} onClick={() => switchProblem(index)}><span>{item.number}</span><b>{item.tab}</b><small>{item.contest} {item.year.split(" · ")[0]}</small></button>)}
    </nav>

    <section className="problem-masthead">
      <div><p className="eyebrow">{problem.field} · {problem.contest} {problem.year}</p><h2>{problem.title}</h2><p className="concept-bridge"><a className="bridge-link" href={`/blog/vso-proof-lab/?probleme=${problem.dayOneProblem}`}>Jour 1 · {problem.bridgeFrom}</a><b aria-hidden="true">→</b><span>Jour 2 · {problem.bridgeTo}</span></p></div>
      <div className="problem-count"><span>{problem.number}</span><small>sur 10</small></div>
    </section>

    <div className={activeExplanation ? "reader-shell explanation-open" : "reader-shell"}>
      <section className="main-paper">
        <div className="workflow-list">
          <WorkflowSection key={`${problem.id}-attempt`} stage="attempt" open={openStages.includes("attempt")} onToggle={() => toggleStage("attempt")}><AttemptView key={problem.id} problem={problem} /></WorkflowSection>
          <WorkflowSection key={`${problem.id}-discover`} stage="discover" open={openStages.includes("discover")} onToggle={() => toggleStage("discover")}><LearnArticle problem={problem} activeExplanation={activeExplanation} onOpen={openExplanation} /><RecapView problem={problem} /></WorkflowSection>
          <WorkflowSection key={`${problem.id}-teach`} stage="teach" open={openStages.includes("teach")} onToggle={() => toggleStage("teach")}><TeachView problem={problem} /></WorkflowSection>
          <WorkflowSection key={`${problem.id}-explore`} stage="explore" open={openStages.includes("explore")} onToggle={() => toggleStage("explore")}><ExploreView activeProblem={problem} /></WorkflowSection>
        </div>
      </section>
      {activeExplanation && <ExplanationRail id={activeExplanation} onClose={() => setActiveExplanation(null)} />}
    </div>

    <footer><b>Un projet de CMath Burkina</b></footer>
  </main>;
}
