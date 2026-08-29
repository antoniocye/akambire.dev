"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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
  bridgeHref: string;
  bridgeFrom: string;
  bridgeTo: string;
  hints: ReactNode[];
  recapQuestions: string[];
  laterQuestion: string;
};

const problems: Problem[] = [
  {
    id: "double-counting",
    tab: "Double dénombrement",
    number: "01",
    title: "Des problèmes résolus en commun",
    contest: "IMO",
    year: "2001 · Problème 3",
    field: "Combinatoire",
    source: "https://www.imo-official.org/assets/documents/problems/2001/2001_eng.pdf",
    solutionSource: "https://prase.cz/kalva/imo/isoln/isoln013.html",
    bridgeHref: "/blog/vso-proof-lab/jour-2/",
    bridgeFrom: "Jour 2 · principe des tiroirs",
    bridgeTo: "tableau à double entrée et double dénombrement",
    hints: [
      <>Construis un tableau de <Tex>{String.raw`21\times21`}</Tex> cases : une ligne par fille et une colonne par garçon.</>,
      <>Dans chaque case, inscris le numéro d’un problème résolu par les deux élèves correspondants.</>,
      <>Suppose qu’aucun numéro n’apparaisse dans au moins trois lignes et au moins trois colonnes. Classe chaque case selon que son numéro apparaît dans au moins trois lignes ou dans au plus deux lignes.</>,
      <>Montre qu’il y a au plus <Tex>{String.raw`210`}</Tex> cases de la première classe et, par symétrie, au plus <Tex>{String.raw`210`}</Tex> de la seconde. Compare avec <Tex>{String.raw`21^2`}</Tex>.</>,
    ],
    recapQuestions: [
      "Que représentent les lignes, les colonnes et le numéro inscrit dans une case ?",
      "Pourquoi peut-on toujours remplir les 441 cases ?",
      "Sous l’hypothèse contraire, pourquoi un numéro présent dans au moins trois lignes apparaît-il dans au plus deux colonnes ?",
      "Pourquoi une ligne utilise-t-elle au plus cinq numéros de cette première classe ?",
      "Comment obtient-on la borne de 210 cases pour chaque classe ?",
      "Où intervient le principe des tiroirs, et où intervient le double dénombrement ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu reconstruire le coloriage des 441 cases et expliquer pourquoi les deux bornes 210 sont incompatibles ?",
  },
  {
    id: "functional-consistency",
    tab: "Cohérence globale",
    number: "02",
    title: "Une équation fonctionnelle à deux branches",
    contest: "IMO",
    year: "2008 · Problème 4",
    field: "Algèbre · Équations fonctionnelles",
    source: "https://www.imo-official.org/assets/documents/problems/2008/2008_eng.pdf",
    solutionSource: "https://www.imo-official.org/problems/IMO2008SL.pdf",
    bridgeHref: "/blog/vso-proof-lab/jour-2/",
    bridgeFrom: "Jour 2 · comparer deux évaluations",
    bridgeTo: "passer de choix locaux à une fonction cohérente",
    hints: [
      <>Prends <Tex>{String.raw`w=x=y=z=1`}</Tex>.</>,
      <>Choisis <Tex>{String.raw`w=t,\ x=1,\ y=z=\sqrt t`}</Tex>. Factorise l’équation obtenue.</>,
      <>Tu trouveras que, pour chaque <Tex>{String.raw`t>0`}</Tex>, soit <Tex>{String.raw`f(t)=t`}</Tex>, soit <Tex>{String.raw`f(t)=1/t`}</Tex>. Cela ne décrit pas encore toutes les fonctions.</>,
      <>Suppose que les deux choix se produisent en deux nombres <Tex>{String.raw`a,b\ne1`}</Tex>. Utilise <Tex>{String.raw`w=a,\ x=b,\ y=z=\sqrt{ab}`}</Tex>, puis vérifie les deux fonctions finales dans l’équation initiale.</>,
    ],
    recapQuestions: [
      "Comment obtient-on f(1)=1 ?",
      "Pourquoi le choix (t,1,√t,√t) respecte-t-il la condition wx=yz ?",
      "Comment la factorisation donne-t-elle exactement deux valeurs possibles pour f(t) ?",
      "Pourquoi ne peut-on pas choisir librement l’une de ces deux valeurs pour chaque t ?",
      "Comment la substitution avec a et b élimine-t-elle une fonction qui mélange les deux branches ?",
      "Pourquoi la vérification finale est-elle indispensable dans ce problème ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu expliquer la différence entre une contrainte point par point et la cohérence exigée sur tout le domaine ?",
  },
  {
    id: "integer-squares",
    tab: "Racines entières",
    number: "03",
    title: "Deux expressions qui doivent être des carrés",
    contest: "APMO",
    year: "1999 · Problème 4",
    field: "Arithmétique",
    source: "https://www.apmo-official.org/static/problems/apmo1999_prb.pdf",
    solutionSource: "https://www.apmo-official.org/static/solutions/apmo1999_sol.pdf",
    bridgeHref: "/blog/vso-proof-lab/jour-2/",
    bridgeFrom: "Jour 2 · différence de deux carrés",
    bridgeTo: "transformer un carré en racines entières",
    hints: [
      <>Par symétrie, suppose <Tex>{String.raw`|b|\le |a|`}</Tex>. Traite d’abord le cas <Tex>{String.raw`b=0`}</Tex>.</>,
      <>Si <Tex>{String.raw`a^2+4b`}</Tex> est un carré, le trinôme <Tex>{String.raw`t^2+at-b`}</Tex> possède deux racines entières non nulles <Tex>{String.raw`r,s`}</Tex>.</>,
      <>Utilise <Tex>{String.raw`r+s=-a`}</Tex> et <Tex>{String.raw`rs=-b`}</Tex> pour montrer que l’une des deux racines vérifie <Tex>{String.raw`|r|\le2`}</Tex>.</>,
      <>Examine alors <Tex>{String.raw`r=-2,-1,1,2`}</Tex> dans <Tex>{String.raw`b=r^2+ar`}</Tex>, sans oublier de rétablir la symétrie entre <Tex>{String.raw`a`}</Tex> et <Tex>{String.raw`b`}</Tex>.</>,
    ],
    recapQuestions: [
      "Pourquoi le problème est-il symétrique en a et b ?",
      "Pourquoi les racines de t²+at−b sont-elles des entiers ?",
      "Comment les relations de Viète relient-elles r, s, a et b ?",
      "Comment l’hypothèse |b|≤|a| force-t-elle une petite racine ?",
      "Pourquoi l’étude de quatre valeurs de r suffit-elle ?",
      "Comment vérifie-t-on que la liste finale ne contient ni oubli ni fausse solution ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu retrouver le trinôme auxiliaire et la raison précise pour laquelle une de ses racines appartient à {−2,−1,1,2} ?",
  },
  {
    id: "varignon",
    tab: "Varignon",
    number: "04",
    title: "Quatre triangles équilatéraux",
    contest: "IMO Shortlist",
    year: "1992 · Problème 5",
    field: "Géométrie",
    source: "https://prase.cz/kalva/short/soln/sh925.html",
    solutionSource: "https://prase.cz/kalva/short/soln/sh925.html",
    bridgeHref: "/blog/vso-proof-lab/jour-2/",
    bridgeFrom: "Jour 2 · parallélogramme de Varignon",
    bridgeTo: "combiner Varignon avec une rotation de 90°",
    hints: [
      <>Note <Tex>{String.raw`K,L,M,N`}</Tex> les milieux de <Tex>{String.raw`[AB],[BC],[CD],[DA]`}</Tex>.</>,
      <>Le quadrilatère <Tex>{String.raw`KLMN`}</Tex> est un parallélogramme. Que devient-il lorsque <Tex>{String.raw`AC=BD`}</Tex> ?</>,
      <>Le centre d’un triangle équilatéral construit sur un segment est obtenu en partant du milieu du segment puis en avançant perpendiculairement d’une distance proportionnelle à ce segment.</>,
      <>Avec <Tex>{String.raw`J`}</Tex> la rotation vectorielle de <Tex>{String.raw`90^\circ`}</Tex>, exprime <Tex>{String.raw`\overrightarrow{O_1O_3}`}</Tex> à l’aide de <Tex>{String.raw`\overrightarrow{KM}`}</Tex> et <Tex>{String.raw`J(\overrightarrow{LN})`}</Tex>.</>,
    ],
    recapQuestions: [
      "Énonce le théorème de Varignon et applique-le à ABCD.",
      "Pourquoi AC=BD transforme-t-il KLMN en losange ?",
      "Pourquoi les diagonales KM et LN de ce losange sont-elles perpendiculaires ?",
      "D’où vient le coefficient √3/6 dans la position du centre d’un triangle équilatéral ?",
      "Pourquoi J(LN) est-il parallèle à KM ?",
      "Comment conclut-on que O₁O₃ et O₂O₄ sont perpendiculaires ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu redessiner KLMN et expliquer pourquoi Varignon fournit exactement les deux directions utiles ?",
  },
  {
    id: "inequality-substitution",
    tab: "Changement de variables",
    number: "05",
    title: "Une inégalité et ses cas d’égalité rationnels",
    contest: "IMO",
    year: "2008 · Problème 2",
    field: "Inégalités · Algèbre",
    source: "https://www.imo-official.org/assets/documents/problems/2008/2008_eng.pdf",
    solutionSource: "https://www.imo-official.org/problems/IMO2008SL.pdf",
    bridgeHref: "/blog/vso-proof-lab/jour-2/",
    bridgeFrom: "Jour 2 · optimiser sous contrainte",
    bridgeTo: "choisir des variables adaptées aux fractions",
    hints: [
      <>Pose <Tex>{String.raw`a=\frac{x}{x-1}`}</Tex>, et définis <Tex>{String.raw`b,c`}</Tex> de la même façon.</>,
      <>Réécris <Tex>{String.raw`xyz=1`}</Tex> avec <Tex>{String.raw`x=\frac a{a-1}`}</Tex>. Tu obtiendras une relation entre <Tex>{String.raw`ab+bc+ca`}</Tex> et <Tex>{String.raw`a+b+c`}</Tex>.</>,
      <>Transforme <Tex>{String.raw`a^2+b^2+c^2-1`}</Tex> en un carré parfait.</>,
      <>Pour l’égalité, impose <Tex>{String.raw`a+b+c=1`}</Tex> et <Tex>{String.raw`ab+bc+ca=0`}</Tex>, puis construis une famille rationnelle dépendant d’un entier <Tex>{String.raw`k>1`}</Tex>.</>,
    ],
    recapQuestions: [
      "Pourquoi le changement de variables est-il autorisé lorsque x, y, z sont différents de 1 ?",
      "Comment xyz=1 devient-il ab+bc+ca=a+b+c−1 ?",
      "Comment fait-on apparaître le carré (a+b+c−1)² ?",
      "Quelle condition caractérise exactement l’égalité ?",
      "Comment la famille rationnelle a-t-elle été construite ?",
      "Pourquoi des valeurs distinctes de k donnent-elles une infinité de triplets ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu retrouver le changement de variables à partir des dénominateurs x−1, y−1, z−1 ?",
  },
  {
    id: "windmill",
    tab: "Invariant",
    number: "06",
    title: "La girouette",
    contest: "IMO",
    year: "2011 · Problème 2",
    field: "Combinatoire · Géométrie",
    source: "https://www.imo-official.org/problems/2011/eng.pdf",
    solutionSource: "https://www.imo-official.org/problems/IMO2011SL.pdf",
    bridgeHref: "/blog/vso-proof-lab/jour-2/",
    bridgeFrom: "Jour 2 · chercher une propriété conservée",
    bridgeTo: "construire un invariant qui pilote tout le mouvement",
    hints: [
      <>Oriente la droite et compte les points de <Tex>{String.raw`S`}</Tex> situés de chacun de ses côtés.</>,
      <>Quand le pivot passe de <Tex>{String.raw`T`}</Tex> à <Tex>{String.raw`U`}</Tex>, observe de quel côté se place l’ancien pivot <Tex>{String.raw`T`}</Tex>.</>,
      <>Si <Tex>{String.raw`|S|=2n+1`}</Tex>, cherche une droite ayant exactement <Tex>{String.raw`n`}</Tex> points de chaque côté. Si <Tex>{String.raw`|S|=2n`}</Tex>, cherche les nombres <Tex>{String.raw`n-1`}</Tex> et <Tex>{String.raw`n`}</Tex>.</>,
      <>Pour un point fixé <Tex>{String.raw`T`}</Tex>, fais tourner une droite autour de <Tex>{String.raw`T`}</Tex> et utilise la continuité discrète du nombre de points de chaque côté.</>,
    ],
    recapQuestions: [
      "Pourquoi l’hypothèse « aucun trois points alignés » est-elle importante ?",
      "Quelle quantité reste inchangée lorsque le pivot change ?",
      "Comment choisit-on une position initiale équilibrée lorsque le nombre de points est impair ?",
      "Pourquoi une droite équilibrée existe-t-elle par chaque point pour une certaine direction ?",
      "Pourquoi la droite de la girouette doit-elle coïncider avec cette droite lorsqu’elle atteint la même direction ?",
      "Quelle modification faut-il faire lorsque le nombre de points est pair ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu prouver que le comptage des points de chaque côté est invariant au moment exact où le pivot change ?",
  },
  {
    id: "catalan-paths",
    tab: "Chemins de Catalan",
    number: "07",
    title: "Chemins sous la diagonale avec un nombre fixé de sommets",
    contest: "IMO Shortlist",
    year: "1999 · C1",
    field: "Dénombrement",
    source: "https://prase.cz/kalva/short/soln/sh99c1.html",
    solutionSource: "https://prase.cz/kalva/short/soln/sh99c1.html",
    bridgeHref: "/blog/vso-proof-lab/jour-2/",
    bridgeFrom: "Jour 2 · récurrence sur les chemins",
    bridgeTo: "compter par insertion et double dénombrement",
    hints: [
      <>Code un déplacement vers la droite par <Tex>{String.raw`D`}</Tex> et un déplacement vers le haut par <Tex>{String.raw`H`}</Tex>. Le nombre demandé est le nombre de motifs consécutifs <Tex>{String.raw`DH`}</Tex>.</>,
      <>Note <Tex>{String.raw`F(n,k)`}</Tex> le nombre de chemins. Insère un motif <Tex>{String.raw`DH`}</Tex> dans un chemin de taille <Tex>{String.raw`n`}</Tex>.</>,
      <>Une insertion hors d’un motif <Tex>{String.raw`DH`}</Tex> augmente le nombre de motifs ; une insertion à l’intérieur d’un motif existant ne le change pas.</>,
      <>Compte les mêmes chemins obtenus en distinguant le motif <Tex>{String.raw`DH`}</Tex> que l’on supprimera. Tu obtiendras une récurrence satisfaite par la formule proposée.</>,
    ],
    recapQuestions: [
      "Pourquoi la condition y≤x est-elle préservée lorsqu’on insère le motif DH ?",
      "Pourquoi un chemin ayant k motifs DH possède-t-il 2n+1−k positions d’insertion qui créent un nouveau motif ?",
      "Pourquoi une insertion dans l’un des k+1 motifs existants ne change-t-elle pas leur nombre ?",
      "Pourquoi chaque chemin final est-il compté exactement k+1 fois ?",
      "Quelle récurrence obtient-on ?",
      "Comment les conditions initiales et la récurrence prouvent-elles la formule ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu reconstruire les deux types d’insertion et expliquer le facteur k+1 du double dénombrement ?",
  },
  {
    id: "extremal-triangle",
    tab: "Principe extrémal",
    number: "08",
    title: "Enfermer des points dans un triangle",
    contest: "Olympiade australienne",
    year: "1991",
    field: "Géométrie · Principe extrémal",
    source: "https://www.math.hkust.edu.hk/~makyli/2731/2017-2018Fa/Math%20Problem%20Book%20I_20170925.pdf",
    solutionSource: "https://www.math.hkust.edu.hk/~makyli/2731/2017-2018Fa/Math%20Problem%20Book%20I_20170925.pdf",
    bridgeHref: "/blog/vso-proof-lab/jour-2/",
    bridgeFrom: "Jour 2 · étudier une configuration maximale",
    bridgeTo: "choisir un objet extrémal qui contrôle tous les autres",
    hints: [
      <>Parmi tous les triangles dont les sommets appartiennent à l’ensemble, choisis-en un, <Tex>{String.raw`ABC`}</Tex>, d’aire maximale.</>,
      <>Par chaque sommet de <Tex>{String.raw`ABC`}</Tex>, trace la parallèle au côté opposé.</>,
      <>Ces trois droites forment un grand triangle dont <Tex>{String.raw`A,B,C`}</Tex> sont les milieux des côtés. Calcule son aire.</>,
      <>Si un point de l’ensemble était à l’extérieur, compare l’aire de l’un des triangles <Tex>{String.raw`PBC,PCA,PAB`}</Tex> avec celle de <Tex>{String.raw`ABC`}</Tex>.</>,
    ],
    recapQuestions: [
      "Pourquoi un triangle d’aire maximale existe-t-il dans un ensemble fini ?",
      "Que forment les trois parallèles aux côtés opposés ?",
      "Pourquoi ABC est-il le triangle des milieux du grand triangle ?",
      "Pourquoi l’aire du grand triangle vaut-elle quatre fois celle de ABC ?",
      "Comment un point extérieur contredirait-il la maximalité de ABC ?",
      "Pourquoi cette preuve illustre-t-elle mieux le principe extrémal qu’une simple recherche de borne ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu retrouver seul le triangle maximal puis les trois parallèles qui construisent l’enveloppe d’aire quatre fois plus grande ?",
  },
  {
    id: "tangency",
    tab: "Tangentes",
    number: "09",
    title: "Deux cercles et deux tangences",
    contest: "APMO",
    year: "1999 · Problème 3",
    field: "Géométrie",
    source: "https://www.apmo-official.org/static/problems/apmo1999_prb.pdf",
    solutionSource: "https://www.apmo-official.org/static/solutions/apmo1999_sol.pdf",
    bridgeHref: "/blog/vso-proof-lab/jour-2/",
    bridgeFrom: "Jour 2 · traduire la figure en angles",
    bridgeTo: "enchaîner angle tangente-corde et quadrilatère cyclique",
    hints: [
      <>Pose <Tex>{String.raw`\alpha=\widehat{PAB}`}</Tex>, <Tex>{String.raw`\beta=\widehat{ABP}`}</Tex> et <Tex>{String.raw`\gamma=\widehat{QAP}`}</Tex>.</>,
      <>Le théorème de l’angle tangente-corde donne <Tex>{String.raw`\widehat{QPC}=\gamma`}</Tex>. Compare cet angle à <Tex>{String.raw`\widehat{QBC}`}</Tex>.</>,
      <>Déduis que <Tex>{String.raw`A,B,R,Q`}</Tex> sont sur un même cercle, puis calcule <Tex>{String.raw`\widehat{BQR}`}</Tex>.</>,
      <>Montre que <Tex>{String.raw`\widehat{PQR}=\widehat{BPR}=\widehat{BRP}`}</Tex>, puis applique deux fois la réciproque du théorème de l’angle tangente-corde.</>,
    ],
    recapQuestions: [
      "Énonce le théorème de l’angle tangente-corde.",
      "Pourquoi ∠QPC=∠QBC entraîne-t-il que A, B, R, Q sont cocycliques ?",
      "Comment la tangence de AB aux deux cercles donne-t-elle ∠AQP=α et ∠PQB=β ?",
      "Pourquoi ∠PQR=α+β ?",
      "Pourquoi les deux angles extérieurs ∠BPR et ∠BRP valent-ils aussi α+β ?",
      "Quel critère prouve chacune des deux tangences finales ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu refaire la chasse aux angles sans mesurer la figure et nommer le théorème utilisé à chaque égalité ?",
  },
  {
    id: "vieta-jumping",
    tab: "Saut de Viète",
    number: "10",
    title: "Un quotient diophantien qui doit être un carré",
    contest: "IMO",
    year: "1988 · Problème 6",
    field: "Arithmétique · Équations diophantiennes",
    source: "https://www.imo-official.org/problems/1988/eng.pdf",
    solutionSource: "https://mathinpython.wglab.org/IMO1988_problem_6_and_Vieta_jumping.html",
    bridgeHref: "/blog/vso-proof-lab/jour-2/",
    bridgeFrom: "Jour 2 · produit constant et racines entières",
    bridgeTo: "utiliser la seconde racine pour une descente infinie",
    hints: [
      <>Écris <Tex>{String.raw`a^2+b^2=k(ab+1)`}</Tex>, où <Tex>{String.raw`k`}</Tex> est un entier positif.</>,
      <>Suppose qu’un contre-exemple existe et choisis-en un <Tex>{String.raw`(A,B)`}</Tex> pour lequel <Tex>{String.raw`A+B`}</Tex> est minimal. Suppose <Tex>{String.raw`A\ge B`}</Tex>.</>,
      <>Considère l’équation du second degré <Tex>{String.raw`x^2-kBx+(B^2-k)=0`}</Tex>. Une racine est <Tex>{String.raw`A`}</Tex> ; trouve l’autre grâce aux relations de Viète.</>,
      <>Montre que l’autre racine <Tex>{String.raw`A'=kB-A=(B^2-k)/A`}</Tex> est un entier strictement positif et vérifie <Tex>{String.raw`A'<A`}</Tex>.</>,
    ],
    recapQuestions: [
      "Pourquoi le quotient k est-il un entier positif ?",
      "Pourquoi choisit-on un contre-exemple de somme minimale ?",
      "Comment l’équation devient-elle un trinôme en a lorsque b est fixé ?",
      "Comment les relations de Viète produisent-elles la seconde racine A′ ?",
      "Pourquoi A′ ne peut-il être ni nul ni négatif ?",
      "Comment A′<A donne-t-il la contradiction finale ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu expliquer le saut de Viète comme une vraie descente : même équation, entiers positifs, mesure strictement plus petite ?",
  },
];

const stageLabels: { id: Stage; label: string; duration: number }[] = [
  { id: "attempt", label: "Énoncé", duration: 60 },
  { id: "discover", label: "Solution et récapitulatif", duration: 120 },
  { id: "teach", label: "Préparation de l’exposé", duration: 45 },
  { id: "explore", label: "Exploration des autres problèmes", duration: 90 },
];

function Tex({ children, display = false }: { children: string; display?: boolean }) {
  const html = katex.renderToString(children, { displayMode: display, throwOnError: false, strict: "ignore", output: "htmlAndMathml" });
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
    <div className="section-timer-controls"><button className="timer-primary" onClick={() => setRunning((value) => !value)} disabled={seconds === 0}>{seconds === 0 ? "Terminé" : running ? "Pause" : hasStarted ? "Reprendre" : "Démarrer"}</button><button onClick={() => { setRunning(false); setSeconds(totalSeconds); }} disabled={!hasStarted}>Arrêter</button></div>
    <span className="section-timer-progress" style={{ width: `${(seconds / totalSeconds) * 100}%` }} />
  </div>;
}

function Hotspot({ id, active, onOpen, children }: { id: string; active: boolean; onOpen: (id: string) => void; children: ReactNode }) {
  return <button className="hotspot" aria-pressed={active} aria-expanded={active} aria-controls="explanation-panel" onClick={() => onOpen(id)}>{children}</button>;
}

const explanationTitles: Record<string, string> = {
  "table-model": "Construire le tableau", "rare-symbol": "Pourquoi cinq numéros ?", "double-count": "Le double dénombrement",
  "local-choice": "Deux choix locaux", "mixed-branches": "Pourquoi le mélange échoue", "final-check": "Vérifier les candidates",
  discriminant: "Du carré aux racines", "small-root": "Forcer une petite racine", enumeration: "Examiner quatre cas",
  "varignon-rhombus": "Varignon donne un losange", "equilateral-center": "Le centre équilatéral", "quarter-turn": "Rotation vectorielle",
  substitution: "Le bon changement", "square-identity": "Faire apparaître un carré", "rational-family": "Construire l’égalité",
  "side-invariant": "L’invariant des deux côtés", balanced: "La droite équilibrée", uniqueness: "Pourquoi les droites coïncident",
  "low-path": "Chemin sous la diagonale", insertion: "Insérer le motif DH", recurrence: "La récurrence déterminante",
  "maximal-triangle": "Choisir le maximum", "parallel-barrier": "Les trois barrières", "area-four": "Pourquoi le facteur quatre",
  "tangent-chord": "Angle tangente-corde", cyclic: "Un quadrilatère cyclique", "tangent-test": "La réciproque de tangence",
  "integer-quotient": "Le quotient entier", "second-root": "La seconde racine", descent: "La descente infinie",
};

function ExplanationBody({ id }: { id: string }) {
  switch (id) {
    case "table-model": return <div className="explain-copy"><p>Une ligne représente une fille et une colonne un garçon. Leur case contient le numéro d’un problème qu’ils ont tous les deux résolu.</p><p>L’hypothèse garantit au moins un tel problème pour chaque paire. Les <Tex>{String.raw`21\times21=441`}</Tex> cases peuvent donc toutes être remplies.</p><div className="why"><b>Intérêt</b> Une information sur des paires d’élèves devient une information que l’on peut compter par lignes et par colonnes.</div></div>;
    case "rare-symbol": return <div className="explain-copy"><p>Sous l’hypothèse contraire, un numéro apparaissant dans au moins trois lignes ne peut apparaître que dans une ou deux colonnes.</p><p>Dans une ligne, chaque tel numéro occupe donc au plus deux cases. De plus, cette ligne contient au plus six numéros au total. L’un d’eux apparaît au moins <Tex>{String.raw`\lceil21/6\rceil=4`}</Tex> fois ; il appartient donc à au moins quatre colonnes et n’est pas de la première classe.</p><p>Il reste au plus cinq numéros de la première classe, chacun dans au plus deux cases : au plus <Tex>{String.raw`5\times2=10`}</Tex> cases.</p></div>;
    case "double-count": return <div className="explain-copy"><p>Comptées ligne par ligne, les cases dont le numéro apparaît dans au moins trois lignes sont au plus <Tex>{String.raw`21\times10=210`}</Tex>.</p><p>En échangeant lignes et colonnes, les autres cases sont aussi au plus <Tex>{String.raw`210`}</Tex>. Pourtant le tableau possède <Tex>{String.raw`441`}</Tex> cases.</p><Tex display>{String.raw`441>210+210.`}</Tex><div className="why"><b>Contradiction</b> Le classement couvre toutes les cases, mais ses deux classes seraient trop petites.</div></div>;
    case "local-choice": return <div className="explain-copy"><p>La substitution spéciale donne</p><Tex display>{String.raw`\frac{f(t)^2+1}{2f(t)}=\frac{t^2+1}{2t}.`}</Tex><p>Après multiplication et factorisation :</p><Tex display>{String.raw`(tf(t)-1)(f(t)-t)=0.`}</Tex><p>Ainsi, pour chaque valeur de <Tex>{String.raw`t`}</Tex>, on a <Tex>{String.raw`f(t)=t`}</Tex> ou <Tex>{String.raw`f(t)=1/t`}</Tex>. C’est seulement une liste de choix possibles point par point.</p></div>;
    case "mixed-branches": return <div className="explain-copy"><p>Supposons <Tex>{String.raw`f(a)=1/a`}</Tex> et <Tex>{String.raw`f(b)=b`}</Tex> avec <Tex>{String.raw`a,b\ne1`}</Tex>. La substitution <Tex>{String.raw`(w,x,y,z)=(a,b,\sqrt{ab},\sqrt{ab})`}</Tex> impose</p><Tex display>{String.raw`f(ab)=ab\,\frac{a^{-2}+b^2}{a^2+b^2}.`}</Tex><p>Or <Tex>{String.raw`f(ab)`}</Tex> vaut soit <Tex>{String.raw`ab`}</Tex>, ce qui force <Tex>{String.raw`a=1`}</Tex>, soit <Tex>{String.raw`1/(ab)`}</Tex>, ce qui force <Tex>{String.raw`b=1`}</Tex>. Les deux cas contredisent le choix de <Tex>{String.raw`a,b`}</Tex>.</p></div>;
    case "final-check": return <div className="explain-copy"><p>Les étapes précédentes prouvent que toute solution est soit <Tex>{String.raw`f(t)=t`}</Tex> partout, soit <Tex>{String.raw`f(t)=1/t`}</Tex> partout. Elles ne prouvent pas encore que ces fonctions conviennent.</p><p>En les remplaçant dans l’équation initiale, on obtient respectivement l’égalité évidente et la même égalité après utilisation de <Tex>{String.raw`wx=yz`}</Tex>.</p><div className="why"><b>Leçon</b> Une liste de candidates obtenue par des conditions nécessaires peut encore contenir de fausses solutions.</div></div>;
    case "discriminant": return <div className="explain-copy"><p>Écrivons <Tex>{String.raw`a^2+4b=u^2`}</Tex>. Les racines de <Tex>{String.raw`t^2+at-b`}</Tex> sont <Tex>{String.raw`(-a\pm u)/2`}</Tex>.</p><p>Comme <Tex>{String.raw`u`}</Tex> et <Tex>{String.raw`a`}</Tex> ont la même parité, ces deux racines sont entières. Si on les note <Tex>{String.raw`r,s`}</Tex>, les relations de Viète donnent</p><Tex display>{String.raw`r+s=-a,\qquad rs=-b.`}</Tex></div>;
    case "small-root": return <div className="explain-copy"><p>Lorsque <Tex>{String.raw`b\ne0`}</Tex>, les racines <Tex>{String.raw`r,s`}</Tex> sont non nulles. Alors</p><Tex display>{String.raw`\frac1{|r|}+\frac1{|s|}\ge\left|\frac1r+\frac1s\right|=\left|\frac{-a}{-b}\right|=\frac{|a|}{|b|}\ge1.`}</Tex><p>Si les deux valeurs absolues étaient au moins <Tex>{String.raw`3`}</Tex>, le membre de gauche serait au plus <Tex>{String.raw`2/3`}</Tex>. L’une des racines vérifie donc <Tex>{String.raw`|r|\le2`}</Tex>.</p></div>;
    case "enumeration": return <div className="explain-copy"><p>De <Tex>{String.raw`s=-a-r`}</Tex> et <Tex>{String.raw`rs=-b`}</Tex>, on tire <Tex>{String.raw`b=r^2+ar`}</Tex>. On remplace cette expression dans la condition « <Tex>{String.raw`b^2+4a`}</Tex> est un carré ».</p><ul className="side-steps"><li><b><Tex>{String.raw`r=-2`}</Tex></b>On obtient <Tex>{String.raw`(y-(2a-3))(y+(2a-3))=7`}</Tex>.</li><li><b><Tex>{String.raw`r=-1`}</Tex></b>On obtient toute la famille <Tex>{String.raw`b=1-a`}</Tex>.</li><li><b><Tex>{String.raw`r=1`}</Tex></b>On obtient <Tex>{String.raw`(a+3-y)(a+3+y)=8`}</Tex>.</li><li><b><Tex>{String.raw`r=2`}</Tex></b>On obtient <Tex>{String.raw`(2a+5-y)(2a+5+y)=9`}</Tex>.</li></ul><p>L’énumération des diviseurs, puis la symétrie, donne exactement la liste annoncée dans la solution principale.</p></div>;
    case "varignon-rhombus": return <div className="explain-copy"><p>Le théorème de Varignon affirme que les milieux des côtés d’un quadrilatère forment un parallélogramme. Ici,</p><Tex display>{String.raw`KL=MN=\frac{BD}{2},\qquad LM=NK=\frac{AC}{2}.`}</Tex><p>Comme <Tex>{String.raw`AC=BD`}</Tex>, les quatre côtés sont égaux : <Tex>{String.raw`KLMN`}</Tex> est un losange. Ses diagonales <Tex>{String.raw`KM`}</Tex> et <Tex>{String.raw`LN`}</Tex> sont donc perpendiculaires.</p></div>;
    case "equilateral-center": return <div className="explain-copy"><p>Dans un triangle équilatéral de côté <Tex>{String.raw`s`}</Tex>, la hauteur vaut <Tex>{String.raw`s\sqrt3/2`}</Tex>. Le centre est situé au tiers de cette hauteur à partir de la base.</p><Tex display>{String.raw`\frac13\cdot\frac{s\sqrt3}{2}=\frac{s\sqrt3}{6}.`}</Tex><p>Le centre se trouve donc sur la perpendiculaire au côté, à cette distance de son milieu. Le signe indique le côté extérieur du quadrilatère.</p></div>;
    case "quarter-turn": return <div className="explain-copy"><p>Notons <Tex>{String.raw`J`}</Tex> la rotation vectorielle de <Tex>{String.raw`90^\circ`}</Tex> et <Tex>{String.raw`\alpha=\sqrt3/3`}</Tex>. Avec <Tex>{String.raw`x=\overrightarrow{KM}`}</Tex> et <Tex>{String.raw`y=\overrightarrow{LN}`}</Tex>, le calcul des quatre centres donne</p><Tex display>{String.raw`\overrightarrow{O_1O_3}=x-\alpha J(y),\qquad \overrightarrow{O_2O_4}=y+\alpha J(x).`}</Tex><p>Comme <Tex>{String.raw`x\perp y`}</Tex>, <Tex>{String.raw`J(y)`}</Tex> est parallèle à <Tex>{String.raw`x`}</Tex> et <Tex>{String.raw`J(x)`}</Tex> est parallèle à <Tex>{String.raw`y`}</Tex>. Les deux vecteurs affichés ont donc les directions perpendiculaires <Tex>{String.raw`KM`}</Tex> et <Tex>{String.raw`LN`}</Tex>.</p></div>;
    case "substitution": return <div className="explain-copy"><p>Le terme <Tex>{String.raw`x^2/(x-1)^2`}</Tex> devient simplement <Tex>{String.raw`a^2`}</Tex> si <Tex>{String.raw`a=x/(x-1)`}</Tex>. L’inverse est <Tex>{String.raw`x=a/(a-1)`}</Tex>.</p><p>La contrainte <Tex>{String.raw`xyz=1`}</Tex> devient</p><Tex display>{String.raw`abc=(a-1)(b-1)(c-1),`}</Tex><p>c’est-à-dire <Tex>{String.raw`ab+bc+ca=a+b+c-1`}</Tex>.</p></div>;
    case "square-identity": return <div className="explain-copy"><p>Posons <Tex>{String.raw`s=a+b+c`}</Tex>. À l’aide de la relation précédente,</p><Tex display>{String.raw`s^2=a^2+b^2+c^2+2(ab+bc+ca)=a^2+b^2+c^2+2s-2.`}</Tex><p>On réorganise :</p><Tex display>{String.raw`a^2+b^2+c^2-1=(s-1)^2\ge0.`}</Tex><p>L’égalité a lieu exactement lorsque <Tex>{String.raw`a+b+c=1`}</Tex>.</p></div>;
    case "rational-family": return <div className="explain-copy"><p>Avec <Tex>{String.raw`m=k^2-k+1`}</Tex>, posons</p><Tex display>{String.raw`a=\frac{k}{m},\quad b=\frac{m-1}{m},\quad c=\frac{1-k}{m}.`}</Tex><p>On vérifie <Tex>{String.raw`a+b+c=1`}</Tex> et <Tex>{String.raw`ab+bc+ca=0`}</Tex>. En revenant aux variables initiales :</p><Tex display>{String.raw`(x,y,z)=\left(-\frac{k}{(k-1)^2},\ k-k^2,\ \frac{k-1}{k^2}\right).`}</Tex><p>Pour chaque entier <Tex>{String.raw`k>1`}</Tex>, ce triplet est rationnel, admissible, de produit <Tex>{String.raw`1`}</Tex> et réalise l’égalité.</p></div>;
    case "side-invariant": return <div className="explain-copy"><p>On oriente la droite afin de distinguer un côté gauche et un côté droit. Au changement de pivot de <Tex>{String.raw`T`}</Tex> vers <Tex>{String.raw`U`}</Tex>, le point <Tex>{String.raw`U`}</Tex> quitte un côté pour arriver sur la droite.</p><p>Au même instant, l’ancien pivot <Tex>{String.raw`T`}</Tex> quitte la droite et entre dans le côté que <Tex>{String.raw`U`}</Tex> vient de quitter. Le nombre de points de chaque côté ne change donc pas.</p></div>;
    case "balanced": return <div className="explain-copy"><p>Si <Tex>{String.raw`|S|=2n+1`}</Tex>, on choisit une droite avec un pivot et exactement <Tex>{String.raw`n`}</Tex> points de chaque côté. L’invariant maintient cet équilibre pour toujours.</p><p>Si <Tex>{String.raw`|S|=2n`}</Tex>, on choisit une orientation avec <Tex>{String.raw`n-1`}</Tex> points d’un côté et <Tex>{String.raw`n`}</Tex> de l’autre. Ce couple de nombres reste lui aussi invariant.</p></div>;
    case "uniqueness": return <div className="explain-copy"><p>Fixons une direction qui n’est parallèle à aucune droite joignant deux points. Parmi toutes les parallèles de cette direction, une seule passe par le point médian de l’ordre obtenu par projection : c’est l’unique droite ayant le nombre équilibré de points de chaque côté.</p><p>Pour tout point <Tex>{String.raw`T`}</Tex>, une rotation d’une droite autour de <Tex>{String.raw`T`}</Tex> fait passer ce comptage d’une valeur à sa valeur complémentaire, un point à la fois. Une direction équilibrée existe donc. Lorsque la girouette atteint cette direction, l’unicité force sa droite à passer par <Tex>{String.raw`T`}</Tex>.</p></div>;
    case "low-path": return <div className="explain-copy"><p>Un mot de <Tex>{String.raw`n`}</Tex> lettres <Tex>{String.raw`D`}</Tex> et <Tex>{String.raw`n`}</Tex> lettres <Tex>{String.raw`H`}</Tex> code un chemin de <Tex>{String.raw`(0,0)`}</Tex> à <Tex>{String.raw`(n,n)`}</Tex>.</p><p>La condition <Tex>{String.raw`y\le x`}</Tex> signifie que, dans chaque début du mot, le nombre de lettres <Tex>{String.raw`H`}</Tex> ne dépasse pas le nombre de lettres <Tex>{String.raw`D`}</Tex>. Un motif <Tex>{String.raw`DH`}</Tex> est un déplacement à droite immédiatement suivi d’un déplacement vers le haut.</p></div>;
    case "insertion": return <div className="explain-copy"><p>Un mot de longueur <Tex>{String.raw`2n`}</Tex> possède <Tex>{String.raw`2n+1`}</Tex> espaces d’insertion, y compris avant et après le mot.</p><p>S’il contient <Tex>{String.raw`k`}</Tex> motifs <Tex>{String.raw`DH`}</Tex>, insérer <Tex>{String.raw`DH`}</Tex> dans l’un des <Tex>{String.raw`2n+1-k`}</Tex> autres espaces crée un nouveau motif. Insérer à l’intérieur d’un motif existant transforme <Tex>{String.raw`DH`}</Tex> en <Tex>{String.raw`DDHH`}</Tex> et conserve le nombre de motifs.</p></div>;
    case "recurrence": return <div className="explain-copy"><p>Le double dénombrement des chemins de taille <Tex>{String.raw`n+1`}</Tex> ayant <Tex>{String.raw`k+1`}</Tex> motifs donne</p><Tex display>{String.raw`(k+1)F(n+1,k+1)=(2n+1-k)F(n,k)+(k+1)F(n,k+1).`}</Tex><p>Le membre de gauche distingue l’un des <Tex>{String.raw`k+1`}</Tex> motifs que l’on peut supprimer. Le membre de droite distingue les deux types d’insertion.</p><p>Pour <Tex>{String.raw`G(n,k)=\frac1k\binom{n-1}{k-1}\binom n{k-1}`}</Tex>, les identités usuelles sur les coefficients binomiaux donnent</p><Tex display>{String.raw`\begin{aligned}G(n,k)&=\frac{k}{n(n-k+1)}\binom nk^2,\\(k+1)G(n,k+1)&=\frac{n-k}{n}\binom nk^2,\\(k+1)G(n+1,k+1)&=\frac{n+1}{n-k+1}\binom nk^2.\end{aligned}`}</Tex><p>Or</p><Tex display>{String.raw`\frac{k(2n+1-k)+(n-k)(n-k+1)}{n(n-k+1)}=\frac{n+1}{n-k+1}.`}</Tex><p>La même récurrence est donc satisfaite. Avec <Tex>{String.raw`G(1,1)=1`}</Tex> et les valeurs nulles hors de <Tex>{String.raw`1\le k\le n`}</Tex>, la récurrence sur <Tex>{String.raw`n`}</Tex> prouve <Tex>{String.raw`F=G`}</Tex>.</p></div>;
    case "maximal-triangle": return <div className="explain-copy"><p>L’ensemble de points est fini, donc il n’existe qu’un nombre fini de triangles ayant trois de ces points comme sommets. L’un d’eux possède une aire maximale.</p><p>Ce choix est puissant : toute construction d’un triangle de sommets dans l’ensemble et d’aire strictement supérieure donnera immédiatement une contradiction.</p></div>;
    case "parallel-barrier": return <div className="explain-copy"><p>Traçons par <Tex>{String.raw`A`}</Tex> la parallèle à <Tex>{String.raw`BC`}</Tex>, et de même aux deux autres sommets. Les trois droites délimitent un grand triangle.</p><p>Si un point <Tex>{String.raw`P`}</Tex> se trouve au-delà de la parallèle menée par <Tex>{String.raw`A`}</Tex>, sa distance à la droite <Tex>{String.raw`BC`}</Tex> est supérieure à celle de <Tex>{String.raw`A`}</Tex>. Avec la même base <Tex>{String.raw`BC`}</Tex>, on aurait <Tex>{String.raw`[PBC]>[ABC]`}</Tex>, contradiction.</p></div>;
    case "area-four": return <div className="explain-copy"><p>Dans le grand triangle, <Tex>{String.raw`A,B,C`}</Tex> sont les milieux des trois côtés : <Tex>{String.raw`ABC`}</Tex> est son triangle des milieux.</p><p>Chaque côté du grand triangle est donc deux fois le côté parallèle correspondant de <Tex>{String.raw`ABC`}</Tex>. Les triangles sont semblables de rapport <Tex>{String.raw`2`}</Tex>, donc leurs aires sont dans le rapport <Tex>{String.raw`2^2=4`}</Tex>.</p></div>;
    case "tangent-chord": return <div className="explain-copy"><p>Le théorème de l’angle tangente-corde affirme que l’angle entre une tangente et une corde est égal à l’angle inscrit qui intercepte la même corde.</p><p>Par exemple, puisque <Tex>{String.raw`PC`}</Tex> est tangente au premier cercle en <Tex>{String.raw`P`}</Tex>, l’angle entre <Tex>{String.raw`PQ`}</Tex> et <Tex>{String.raw`PC`}</Tex> est égal à <Tex>{String.raw`\widehat{QAP}=\gamma`}</Tex>.</p></div>;
    case "cyclic": return <div className="explain-copy"><p>Les points <Tex>{String.raw`B,Q,P,C`}</Tex> sont sur le second cercle, donc <Tex>{String.raw`\widehat{QBC}=\widehat{QPC}=\gamma`}</Tex>. Comme <Tex>{String.raw`R`}</Tex> appartient à <Tex>{String.raw`BC`}</Tex> et <Tex>{String.raw`A,R,P`}</Tex> sont alignés, on a <Tex>{String.raw`\widehat{QBR}=\widehat{QAR}`}</Tex>.</p><p>Deux points <Tex>{String.raw`A,B`}</Tex> voient donc le segment <Tex>{String.raw`QR`}</Tex> sous le même angle : <Tex>{String.raw`A,B,Q,R`}</Tex> sont sur un même cercle.</p></div>;
    case "tangent-test": return <div className="explain-copy"><p>La réciproque du théorème de l’angle tangente-corde dit : si l’angle formé par une droite et une corde d’un cercle égale un angle inscrit interceptant cette corde, alors la droite est tangente au cercle.</p><p>Ici <Tex>{String.raw`\widehat{BPR}=\widehat{PQR}`}</Tex>, donc <Tex>{String.raw`BP`}</Tex> est tangente au cercle <Tex>{String.raw`PQR`}</Tex> en <Tex>{String.raw`P`}</Tex>. De même <Tex>{String.raw`\widehat{BRP}=\widehat{PQR}`}</Tex>, donc <Tex>{String.raw`BR`}</Tex> lui est tangente en <Tex>{String.raw`R`}</Tex>.</p></div>;
    case "integer-quotient": return <div className="explain-copy"><p>L’hypothèse de divisibilité signifie qu’il existe un entier <Tex>{String.raw`k`}</Tex> tel que</p><Tex display>{String.raw`a^2+b^2=k(ab+1).`}</Tex><p>Les deux membres sont strictement positifs, donc <Tex>{String.raw`k>0`}</Tex>. Le but est de prouver que cet entier est un carré parfait.</p></div>;
    case "second-root": return <div className="explain-copy"><p>À <Tex>{String.raw`B`}</Tex> fixé, l’égalité est</p><Tex display>{String.raw`x^2-kBx+(B^2-k)=0.`}</Tex><p>Une racine est <Tex>{String.raw`A`}</Tex>. Les relations de Viète montrent que l’autre est</p><Tex display>{String.raw`A'=kB-A=\frac{B^2-k}{A}.`}</Tex><p>Ces deux expressions prouvent à la fois que <Tex>{String.raw`A'`}</Tex> est entier et que le couple <Tex>{String.raw`(A',B)`}</Tex> satisfait la même équation.</p></div>;
    case "descent": return <div className="explain-copy"><p>Si <Tex>{String.raw`A'=0`}</Tex>, alors <Tex>{String.raw`B^2=k`}</Tex>, contrairement à l’hypothèse que <Tex>{String.raw`k`}</Tex> n’est pas un carré. Si <Tex>{String.raw`A'<0`}</Tex>, l’égalité <Tex>{String.raw`A'^2+B^2=k(A'B+1)`}</Tex> aurait un membre gauche positif et un membre droit non positif. Donc <Tex>{String.raw`A'>0`}</Tex>.</p><p>Enfin, puisque <Tex>{String.raw`A\ge B`}</Tex>,</p><Tex display>{String.raw`A'=\frac{B^2-k}{A}<\frac{B^2}{A}\le B\le A.`}</Tex><p>Le couple positif <Tex>{String.raw`(A',B)`}</Tex> est un contre-exemple de somme plus petite, contradiction.</p></div>;
    default: return null;
  }
}

function ExplanationRail({ id, onClose }: { id: string; onClose: () => void }) {
  return <><button className="rail-backdrop" aria-label="Fermer l’explication" onClick={onClose} /><aside id="explanation-panel" className="explanation-rail" aria-live="polite"><div className="rail-tools"><span>Explication</span><button onClick={onClose}>Fermer ×</button></div><div className="rail-body"><h2>{explanationTitles[id]}</h2><ExplanationBody id={id} /></div></aside></>;
}

function useCanvas(draw: (ctx: CanvasRenderingContext2D, width: number, height: number) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const render = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(box.width * ratio));
      canvas.height = Math.max(1, Math.round(box.height * ratio));
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, box.width, box.height);
      draw(ctx, box.width, box.height);
    };
    render();
    const observer = new ResizeObserver(render);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [draw]);
  return ref;
}

function VarignonFigure() {
  const ref = useCanvas((ctx, w, h) => {
    const scale=Math.min(w*.7,h*.72), cx=w/2, cy=h/2;
    const p = (x: number, y: number) => [cx+x*scale,cy+y*scale] as const;
    const A=p(-.46,.30), B=p(-.31,-.34), C=p(.36,-.27), D=p(.45,.32);
    const pts=[A,B,C,D];
    ctx.lineWidth=2; ctx.strokeStyle="#234c48"; ctx.beginPath(); ctx.moveTo(...A); pts.slice(1).forEach(q=>ctx.lineTo(...q)); ctx.closePath(); ctx.stroke();
    const mids=pts.map((q,i)=>[(q[0]+pts[(i+1)%4][0])/2,(q[1]+pts[(i+1)%4][1])/2] as const);
    const centroid=[pts.reduce((sum,q)=>sum+q[0],0)/4,pts.reduce((sum,q)=>sum+q[1],0)/4] as const;
    const centers=mids.map((mid,i)=>{const q=pts[i], r=pts[(i+1)%4], ex=r[0]-q[0], ey=r[1]-q[1], len=Math.hypot(ex,ey);let nx=-ey/len,ny=ex/len;if((mid[0]+nx-centroid[0])**2+(mid[1]+ny-centroid[1])**2<(mid[0]-nx-centroid[0])**2+(mid[1]-ny-centroid[1])**2){nx=-nx;ny=-ny;}const apex=[mid[0]+nx*len*Math.sqrt(3)/2,mid[1]+ny*len*Math.sqrt(3)/2] as const;ctx.strokeStyle="#8ca39c";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(...q);ctx.lineTo(...apex);ctx.lineTo(...r);ctx.stroke();return [mid[0]+nx*len*Math.sqrt(3)/6,mid[1]+ny*len*Math.sqrt(3)/6] as const;});
    ctx.strokeStyle="#c29a25"; ctx.beginPath(); ctx.moveTo(...mids[0]); mids.slice(1).forEach(q=>ctx.lineTo(...q)); ctx.closePath(); ctx.stroke();
    ctx.setLineDash([5,5]); ctx.strokeStyle="#76948c"; ctx.beginPath(); ctx.moveTo(...mids[0]); ctx.lineTo(...mids[2]); ctx.moveTo(...mids[1]); ctx.lineTo(...mids[3]); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle="#b17f10";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(...centers[0]);ctx.lineTo(...centers[2]);ctx.moveTo(...centers[1]);ctx.lineTo(...centers[3]);ctx.stroke();
    const labels=["A","B","C","D"]; ctx.fillStyle="#183b38"; ctx.font="700 13px Arial"; pts.forEach((q,i)=>ctx.fillText(labels[i],q[0]+6,q[1]-6));
    ctx.fillStyle="#8b6d18"; mids.forEach((q,i)=>ctx.fillText(["K","L","M","N"][i],q[0]+5,q[1]-5));
    centers.forEach((q,i)=>{ctx.beginPath();ctx.arc(q[0],q[1],4,0,Math.PI*2);ctx.fill();ctx.fillText(`O${i+1}`,q[0]+6,q[1]-5);});
  });
  return <canvas ref={ref} className="day-three-diagram" role="img" aria-label="Quadrilatère ABCD, triangles équilatéraux extérieurs, leurs centres et parallélogramme de Varignon" />;
}

function WindmillFigure() {
  const ref = useCanvas((ctx,w,h) => {
    const points=[[.14,.32],[.23,.72],[.34,.46],[.43,.18],[.53,.64],[.64,.36],[.74,.76],[.84,.25]];
    const px=w*.49, py=h*.46, angle=-.22, dx=Math.cos(angle)*w, dy=Math.sin(angle)*w;
    ctx.strokeStyle="#c29a25"; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(px-dx,py-dy); ctx.lineTo(px+dx,py+dy); ctx.stroke();
    points.forEach(([x,y],i)=>{ctx.beginPath();ctx.fillStyle=i===4?"#c29a25":"#234c48";ctx.arc(x*w,y*h,i===4?7:5,0,Math.PI*2);ctx.fill();});
    ctx.fillStyle="#345c56"; ctx.font="700 11px Arial"; ctx.fillText("pivot",w*.53+10,h*.64-8); ctx.fillText("rotation",w*.69,h*.48);
  });
  return <canvas ref={ref} className="day-three-diagram" role="img" aria-label="Droite de la girouette tournant autour d’un point pivot" />;
}

function TangencyFigure() {
  const ref = useCanvas((ctx,w,h) => {
    const s=Math.min(w,h), cy=h*.57, d=.18*s, radius=.34*s, c1x=w/2-d, c2x=w/2+d;
    const vertical=Math.sqrt(radius*radius-d*d), P=[w/2,cy-vertical] as const, Q=[w/2,cy+vertical] as const;
    const A=[c1x,cy-radius] as const, B=[c2x,cy-radius] as const;
    const vx=vertical/radius, vy=d/radius, t=2*(vx*(c2x-P[0])+vy*(cy-P[1])), C=[P[0]+t*vx,P[1]+t*vy] as const;
    const det=(P[0]-A[0])*(B[1]-C[1])-(P[1]-A[1])*(B[0]-C[0]);
    const lineT=((B[0]-A[0])*(B[1]-C[1])-(B[1]-A[1])*(B[0]-C[0]))/det;
    const R=[A[0]+lineT*(P[0]-A[0]),A[1]+lineT*(P[1]-A[1])] as const;
    ctx.strokeStyle="#315d57"; ctx.lineWidth=2; [[c1x,cy,radius],[c2x,cy,radius]].forEach(([x,y,r])=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();});
    ctx.strokeStyle="#c29a25"; ctx.lineWidth=3; ctx.beginPath();ctx.moveTo(A[0]-s*.15,A[1]);ctx.lineTo(B[0]+s*.15,B[1]);ctx.stroke();
    ctx.strokeStyle="#77928b";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(P[0]-vx*s*.08,P[1]-vy*s*.08);ctx.lineTo(C[0]+vx*s*.06,C[1]+vy*s*.06);ctx.moveTo(A[0],A[1]);ctx.lineTo(R[0]+(R[0]-A[0])*.15,R[1]+(R[1]-A[1])*.15);ctx.moveTo(B[0],B[1]);ctx.lineTo(C[0],C[1]);ctx.stroke();
    const dots=[[A[0],A[1],"A"],[B[0],B[1],"B"],[P[0],P[1],"P"],[Q[0],Q[1],"Q"],[C[0],C[1],"C"],[R[0],R[1],"R"]] as const;
    ctx.fillStyle="#193c39"; ctx.font="700 12px Arial"; dots.forEach(([x,y,l])=>{ctx.beginPath();ctx.arc(x,y,4.5,0,Math.PI*2);ctx.fill();ctx.fillText(l,x+7,y-7);});
  });
  return <canvas ref={ref} className="day-three-diagram" role="img" aria-label="Configuration complète des deux cercles, des tangentes et des points P, Q, A, B, C et R" />;
}

function ProblemStatement({ id }: { id: string }) {
  if (id === "double-counting") return <><p>Lors d’un concours de mathématiques, <Tex>{String.raw`21`}</Tex> filles et <Tex>{String.raw`21`}</Tex> garçons ont participé. Chaque élève a résolu au plus six problèmes.</p><p>Pour chaque paire formée d’une fille et d’un garçon, il existe au moins un problème qu’ils ont tous les deux résolu. Montrer qu’il existe un problème résolu par au moins trois filles et au moins trois garçons.</p></>;
  if (id === "functional-consistency") return <><p>Déterminer toutes les fonctions <Tex>{String.raw`f:(0,+\infty)\to(0,+\infty)`}</Tex> telles que, pour tous réels positifs <Tex>{String.raw`w,x,y,z`}</Tex> vérifiant <Tex>{String.raw`wx=yz`}</Tex>,</p><Tex display>{String.raw`\frac{f(w)^2+f(x)^2}{f(y^2)+f(z^2)}=\frac{w^2+x^2}{y^2+z^2}.`}</Tex></>;
  if (id === "integer-squares") return <><p>Déterminer tous les couples d’entiers <Tex>{String.raw`(a,b)`}</Tex> tels que les deux nombres</p><Tex display>{String.raw`a^2+4b\qquad\text{et}\qquad b^2+4a`}</Tex><p>soient des carrés parfaits.</p></>;
  if (id === "varignon") return <><p>Soit <Tex>{String.raw`ABCD`}</Tex> un quadrilatère convexe dont les diagonales ont la même longueur : <Tex>{String.raw`AC=BD`}</Tex>.</p><p>On construit, à l’extérieur du quadrilatère, des triangles équilatéraux sur <Tex>{String.raw`[AB],[BC],[CD],[DA]`}</Tex>. Leurs centres sont respectivement <Tex>{String.raw`O_1,O_2,O_3,O_4`}</Tex>. Montrer que</p><Tex display>{String.raw`O_1O_3\perp O_2O_4.`}</Tex><VarignonFigure /></>;
  if (id === "inequality-substitution") return <><p>Soient <Tex>{String.raw`x,y,z`}</Tex> des réels différents de <Tex>{String.raw`1`}</Tex> tels que <Tex>{String.raw`xyz=1`}</Tex>. Montrer que</p><Tex display>{String.raw`\frac{x^2}{(x-1)^2}+\frac{y^2}{(y-1)^2}+\frac{z^2}{(z-1)^2}\ge1.`}</Tex><p>Montrer aussi qu’il existe une infinité de triplets rationnels <Tex>{String.raw`(x,y,z)`}</Tex> pour lesquels l’égalité a lieu.</p></>;
  if (id === "windmill") return <><p>Soit <Tex>{String.raw`S`}</Tex> un ensemble fini d’au moins deux points du plan, dont trois quelconques ne sont jamais alignés. Une droite passe par un point <Tex>{String.raw`P\in S`}</Tex> et tourne dans le sens des aiguilles d’une montre autour de <Tex>{String.raw`P`}</Tex> jusqu’à rencontrer pour la première fois un autre point <Tex>{String.raw`Q\in S`}</Tex>. Elle tourne ensuite autour de <Tex>{String.raw`Q`}</Tex>, et le procédé continue indéfiniment.</p><p>Montrer que l’on peut choisir le point et la droite de départ de sorte que chaque point de <Tex>{String.raw`S`}</Tex> serve de pivot une infinité de fois.</p><WindmillFigure /></>;
  if (id === "catalan-paths") return <><p>Un chemin va de <Tex>{String.raw`(0,0)`}</Tex> à <Tex>{String.raw`(n,n)`}</Tex> par des déplacements d’une unité vers la droite ou vers le haut, sans jamais passer au-dessus de la droite <Tex>{String.raw`y=x`}</Tex>.</p><p>Un motif <Tex>{String.raw`DH`}</Tex> est un déplacement vers la droite immédiatement suivi d’un déplacement vers le haut. Montrer que le nombre de ces chemins ayant exactement <Tex>{String.raw`k`}</Tex> motifs <Tex>{String.raw`DH`}</Tex> est</p><Tex display>{String.raw`\frac1k\binom{n-1}{k-1}\binom n{k-1}.`}</Tex></>;
  if (id === "extremal-triangle") return <><p>Un ensemble fini de points du plan a la propriété que tout triangle formé par trois de ces points a une aire inférieure ou égale à <Tex>{String.raw`1`}</Tex>.</p><p>Montrer que tous les points de l’ensemble peuvent être contenus dans un triangle d’aire inférieure ou égale à <Tex>{String.raw`4`}</Tex>.</p></>;
  if (id === "tangency") return <><p>Deux cercles <Tex>{String.raw`\Gamma_1`}</Tex> et <Tex>{String.raw`\Gamma_2`}</Tex> se coupent en <Tex>{String.raw`P`}</Tex> et <Tex>{String.raw`Q`}</Tex>. Leur tangente commune la plus proche de <Tex>{String.raw`P`}</Tex> touche <Tex>{String.raw`\Gamma_1`}</Tex> en <Tex>{String.raw`A`}</Tex> et <Tex>{String.raw`\Gamma_2`}</Tex> en <Tex>{String.raw`B`}</Tex>.</p><p>La tangente à <Tex>{String.raw`\Gamma_1`}</Tex> en <Tex>{String.raw`P`}</Tex> recoupe <Tex>{String.raw`\Gamma_2`}</Tex> en <Tex>{String.raw`C`}</Tex>. La droite <Tex>{String.raw`AP`}</Tex> recoupe <Tex>{String.raw`BC`}</Tex> en <Tex>{String.raw`R`}</Tex>. Montrer que le cercle circonscrit à <Tex>{String.raw`PQR`}</Tex> est tangent aux droites <Tex>{String.raw`BP`}</Tex> et <Tex>{String.raw`BR`}</Tex>.</p><TangencyFigure /></>;
  return <><p>Soient <Tex>{String.raw`a,b`}</Tex> des entiers strictement positifs tels que <Tex>{String.raw`ab+1`}</Tex> divise <Tex>{String.raw`a^2+b^2`}</Tex>.</p><p>Montrer que le quotient</p><Tex display>{String.raw`\frac{a^2+b^2}{ab+1}`}</Tex><p>est un carré parfait.</p></>;
}

function AttemptView({ problem }: { problem: Problem }) {
  const [shownHints, setShownHints] = useState(0);
  return <div className="stage-view attempt-view"><section className="problem-card"><div className="card-label">Énoncé</div><ProblemStatement id={problem.id} /><div className="problem-actions"><a href={problem.source} target="_blank" rel="noreferrer">Énoncé original ↗</a><a href={problem.solutionSource} target="_blank" rel="noreferrer">Solution de référence ↗</a></div></section><section className="hint-ladder"><div className="section-heading"><h2>Indices</h2><span>{shownHints}/{problem.hints.length} révélés</span></div><ol>{problem.hints.slice(0, shownHints).map((hint,index)=><li key={index}><span>{index+1}</span><div>{hint}</div></li>)}</ol>{shownHints<problem.hints.length&&<button className="reveal-button" onClick={()=>setShownHints((value)=>value+1)}>Révéler l’indice {shownHints+1} →</button>}</section></div>;
}

function LearnArticle({ problem, activeExplanation, onOpen }: { problem: Problem; activeExplanation: string | null; onOpen: (id: string) => void }) {
  const highlight = (id: string, text: string) => <Hotspot id={id} active={activeExplanation === id} onOpen={onOpen}>{text}</Hotspot>;
  let article: ReactNode;
  if (problem.id === "double-counting") article = <><p>Formons un {highlight("table-model", "tableau 21 × 21")} : les lignes représentent les filles et les colonnes les garçons. Dans chaque case, écrivons le numéro d’un problème résolu par les deux élèves correspondants.</p><p>Supposons, pour obtenir une contradiction, qu’aucun problème n’ait été résolu par au moins trois filles et trois garçons. Colorions une case en clair si son numéro apparaît dans au moins trois lignes, et en foncé sinon.</p><p>Dans une ligne donnée, au moins un des six numéros possibles apparaît au moins quatre fois. Ce numéro occupe au moins quatre colonnes ; sous notre hypothèse, il ne peut donc pas apparaître dans trois lignes. Pour les autres numéros clairs, l’argument du {highlight("rare-symbol", "numéro rare")} montre qu’il y a au plus <Tex>{String.raw`5\times2=10`}</Tex> cases claires dans la ligne.</p><p>Il y a donc au plus <Tex>{String.raw`21\times10=210`}</Tex> cases claires. En échangeant les rôles des lignes et des colonnes, il y a au plus <Tex>{String.raw`210`}</Tex> cases foncées. Ce {highlight("double-count", "double dénombrement")} donnerait au plus <Tex>{String.raw`420`}</Tex> cases, alors que le tableau en contient <Tex>{String.raw`441`}</Tex>. Contradiction.</p><p>Il existe donc un numéro présent dans au moins trois lignes et trois colonnes, c’est-à-dire un problème résolu par au moins trois filles et trois garçons.</p></>;
  else if (problem.id === "functional-consistency") article = <><p>Avec <Tex>{String.raw`w=x=y=z=1`}</Tex>, l’équation donne <Tex>{String.raw`f(1)=1`}</Tex>. Fixons maintenant <Tex>{String.raw`t>0`}</Tex> et prenons <Tex>{String.raw`(w,x,y,z)=(t,1,\sqrt t,\sqrt t)`}</Tex>. La condition <Tex>{String.raw`wx=yz`}</Tex> est satisfaite et l’on obtient</p><Tex display>{String.raw`(tf(t)-1)(f(t)-t)=0.`}</Tex><p>Ainsi, pour chaque <Tex>{String.raw`t`}</Tex>, le {highlight("local-choice", "choix local")} est <Tex>{String.raw`f(t)=t`}</Tex> ou <Tex>{String.raw`f(t)=1/t`}</Tex>.</p><p>Il reste à montrer que ces choix ne peuvent pas se mélanger. Supposons qu’il existe <Tex>{String.raw`a,b\ne1`}</Tex> tels que <Tex>{String.raw`f(a)=1/a`}</Tex> et <Tex>{String.raw`f(b)=b`}</Tex>. En prenant <Tex>{String.raw`(w,x,y,z)=(a,b,\sqrt{ab},\sqrt{ab})`}</Tex>, on obtient une contradiction dans les deux valeurs possibles de <Tex>{String.raw`f(ab)`}</Tex>. Le {highlight("mixed-branches", "mélange des branches")} est impossible.</p><p>La fonction est donc partout l’identité ou partout l’inverse. Une {highlight("final-check", "vérification finale")} dans l’équation initiale montre que</p><Tex display>{String.raw`\boxed{f(x)=x}\qquad\text{ou}\qquad\boxed{f(x)=\frac1x}`}</Tex><p>sont bien les deux solutions.</p></>;
  else if (problem.id === "integer-squares") article = <><p>Le problème est symétrique ; supposons <Tex>{String.raw`|b|\le|a|`}</Tex>. Si <Tex>{String.raw`b=0`}</Tex>, la seconde condition impose que <Tex>{String.raw`a`}</Tex> soit un carré parfait.</p><p>Supposons <Tex>{String.raw`b\ne0`}</Tex>. Dire que <Tex>{String.raw`a^2+4b`}</Tex> est un carré permet, grâce au {highlight("discriminant", "trinôme auxiliaire")}, d’introduire deux racines entières non nulles <Tex>{String.raw`r,s`}</Tex> telles que <Tex>{String.raw`r+s=-a`}</Tex> et <Tex>{String.raw`rs=-b`}</Tex>.</p><p>L’inégalité</p><Tex display>{String.raw`\frac1{|r|}+\frac1{|s|}\ge\frac{|a|}{|b|}\ge1`}</Tex><p>force une {highlight("small-root", "petite racine")} : après échange éventuel, <Tex>{String.raw`r\in\{-2,-1,1,2\}`}</Tex>. Comme <Tex>{String.raw`b=r^2+ar`}</Tex>, chaque valeur conduit à une différence de deux carrés à facteurs constants.</p><p>L’{highlight("enumeration", "étude des quatre cas")}, puis le rétablissement de la symétrie, donne exactement</p><Tex display>{String.raw`\boxed{(a,b)=(k^2,0),(0,k^2),(k,1-k),(-6,-5),(-5,-6),(-4,-4)}`}</Tex><p>où <Tex>{String.raw`k`}</Tex> parcourt les entiers. Une substitution directe vérifie que tous ces couples conviennent.</p></>;
  else if (problem.id === "varignon") article = <><p>Soient <Tex>{String.raw`K,L,M,N`}</Tex> les milieux respectifs de <Tex>{String.raw`[AB],[BC],[CD],[DA]`}</Tex>. Le théorème de Varignon donne un parallélogramme. Comme <Tex>{String.raw`AC=BD`}</Tex>, le {highlight("varignon-rhombus", "parallélogramme de Varignon")} est un losange ; ainsi <Tex>{String.raw`KM\perp LN`}</Tex>.</p><p>Notons <Tex>{String.raw`J`}</Tex> la rotation vectorielle de <Tex>{String.raw`90^\circ`}</Tex>. Le {highlight("equilateral-center", "centre équilatéral")} construit sur un côté se trouve à la distance <Tex>{String.raw`\sqrt3/6`}</Tex> fois la longueur de ce côté, perpendiculairement à celui-ci.</p><p>Posons <Tex>{String.raw`x=\overrightarrow{KM}`}</Tex>, <Tex>{String.raw`y=\overrightarrow{LN}`}</Tex> et <Tex>{String.raw`\alpha=\sqrt3/3`}</Tex>. En écrivant les quatre centres à partir des quatre milieux, on obtient</p><Tex display>{String.raw`\overrightarrow{O_1O_3}=x-\alpha J(y),\qquad \overrightarrow{O_2O_4}=y+\alpha J(x).`}</Tex><p>Puisque <Tex>{String.raw`x\perp y`}</Tex>, la {highlight("quarter-turn", "rotation de 90°")} rend <Tex>{String.raw`J(y)`}</Tex> parallèle à <Tex>{String.raw`x`}</Tex> et <Tex>{String.raw`J(x)`}</Tex> parallèle à <Tex>{String.raw`y`}</Tex>. Donc <Tex>{String.raw`O_1O_3\parallel KM`}</Tex> et <Tex>{String.raw`O_2O_4\parallel LN`}</Tex>. Par conséquent, <Tex>{String.raw`O_1O_3\perp O_2O_4`}</Tex>.</p></>;
  else if (problem.id === "inequality-substitution") article = <><p>Posons</p><Tex display>{String.raw`a=\frac{x}{x-1},\qquad b=\frac{y}{y-1},\qquad c=\frac{z}{z-1}.`}</Tex><p>Ce {highlight("substitution", "changement de variables")} transforme directement le membre de gauche en <Tex>{String.raw`a^2+b^2+c^2`}</Tex>. La condition <Tex>{String.raw`xyz=1`}</Tex> devient</p><Tex display>{String.raw`ab+bc+ca=a+b+c-1.`}</Tex><p>En posant <Tex>{String.raw`s=a+b+c`}</Tex>, on obtient l’{highlight("square-identity", "identité carrée")}</p><Tex display>{String.raw`a^2+b^2+c^2-1=(s-1)^2\ge0.`}</Tex><p>Cela prouve l’inégalité. L’égalité exige <Tex>{String.raw`s=1`}</Tex>. Pour chaque entier <Tex>{String.raw`k>1`}</Tex>, une {highlight("rational-family", "famille rationnelle")} est</p><Tex display>{String.raw`\boxed{(x,y,z)=\left(-\frac{k}{(k-1)^2},\ k-k^2,\ \frac{k-1}{k^2}\right).}`}</Tex><p>Son produit vaut <Tex>{String.raw`1`}</Tex>, aucune composante ne vaut <Tex>{String.raw`1`}</Tex>, et le carré obtenu ci-dessus est nul. Il existe donc une infinité de triplets rationnels réalisant l’égalité.</p></>;
  else if (problem.id === "windmill") article = <><p>Orientons la droite afin de distinguer ses deux côtés. Lorsque le pivot passe de <Tex>{String.raw`T`}</Tex> à <Tex>{String.raw`U`}</Tex>, <Tex>{String.raw`U`}</Tex> quitte un côté tandis que <Tex>{String.raw`T`}</Tex> entre dans ce même côté. Le {highlight("side-invariant", "nombre de chaque côté")} reste donc inchangé.</p><p>Si <Tex>{String.raw`|S|=2n+1`}</Tex>, choisissons au départ une {highlight("balanced", "droite équilibrée")} ayant <Tex>{String.raw`n`}</Tex> points de chaque côté. Cet équilibre est conservé.</p><p>Fixons un point <Tex>{String.raw`T`}</Tex>. En faisant tourner une droite autour de <Tex>{String.raw`T`}</Tex> sur un demi-tour, le nombre de points d’un côté passe à sa valeur complémentaire et change d’une unité à chaque rencontre. Il existe donc une direction pour laquelle il y a <Tex>{String.raw`n`}</Tex> points de chaque côté.</p><p>Pour une direction générique donnée, la {highlight("uniqueness", "position équilibrée unique")} est la droite passant par le point médian des projections. Lorsque la girouette atteint la direction équilibrée associée à <Tex>{String.raw`T`}</Tex>, elle doit donc pivoter en <Tex>{String.raw`T`}</Tex>. Chaque point sert de pivot pendant chaque tour complet des directions, donc une infinité de fois.</p><p>Si <Tex>{String.raw`|S|=2n`}</Tex>, le même raisonnement utilise <Tex>{String.raw`n-1`}</Tex> points d’un côté et <Tex>{String.raw`n`}</Tex> de l’autre, avec une droite orientée. La conclusion est identique.</p></>;
  else if (problem.id === "catalan-paths") article = <><p>Notons <Tex>{String.raw`F(n,k)`}</Tex> le nombre cherché. Le {highlight("low-path", "chemin sous la diagonale")} est codé par un mot de <Tex>{String.raw`n`}</Tex> lettres <Tex>{String.raw`D`}</Tex> et <Tex>{String.raw`n`}</Tex> lettres <Tex>{String.raw`H`}</Tex>.</p><p>Insérons le motif <Tex>{String.raw`DH`}</Tex>. Dans un chemin ayant <Tex>{String.raw`k`}</Tex> motifs, il existe <Tex>{String.raw`2n+1-k`}</Tex> positions qui créent un nouveau motif. Dans un chemin en ayant déjà <Tex>{String.raw`k+1`}</Tex>, il existe <Tex>{String.raw`k+1`}</Tex> positions à l’intérieur d’un motif où l’{highlight("insertion", "insertion de DH")} conserve ce nombre.</p><p>Chaque chemin final de taille <Tex>{String.raw`n+1`}</Tex> ayant <Tex>{String.raw`k+1`}</Tex> motifs est obtenu <Tex>{String.raw`k+1`}</Tex> fois, selon le motif distingué que l’on supprime. Le {highlight("recurrence", "double dénombrement")} donne donc</p><Tex display>{String.raw`(k+1)F(n+1,k+1)=(2n+1-k)F(n,k)+(k+1)F(n,k+1).`}</Tex><p>La quantité</p><Tex display>{String.raw`G(n,k)=\frac1k\binom{n-1}{k-1}\binom n{k-1}`}</Tex><p>vérifie directement la même récurrence, ainsi que <Tex>{String.raw`G(1,1)=1`}</Tex> et les valeurs nulles hors de <Tex>{String.raw`1\le k\le n`}</Tex>. Une récurrence sur <Tex>{String.raw`n`}</Tex> donne <Tex>{String.raw`F(n,k)=G(n,k)`}</Tex>.</p></>;
  else if (problem.id === "extremal-triangle") article = <><p>Si tous les points sont alignés, on peut les enfermer dans un triangle d’aire aussi petite que l’on veut. Sinon, choisissons parmi les points un {highlight("maximal-triangle", "triangle d’aire maximale")} <Tex>{String.raw`ABC`}</Tex>. Son aire <Tex>{String.raw`\Delta`}</Tex> est au plus <Tex>{String.raw`1`}</Tex>.</p><p>Par chacun de ses sommets, traçons la parallèle au côté opposé. Ces {highlight("parallel-barrier", "trois parallèles")} forment un grand triangle dont <Tex>{String.raw`A,B,C`}</Tex> sont les milieux des côtés.</p><p>Aucun point de l’ensemble ne peut se trouver à l’extérieur. Par exemple, au-delà de la parallèle à <Tex>{String.raw`BC`}</Tex> menée par <Tex>{String.raw`A`}</Tex>, un point <Tex>{String.raw`P`}</Tex> donnerait <Tex>{String.raw`[PBC]>[ABC]`}</Tex>, contrairement au choix maximal de <Tex>{String.raw`ABC`}</Tex>. Les deux autres côtés se traitent de la même façon.</p><p>Le grand triangle est semblable à <Tex>{String.raw`ABC`}</Tex> avec un rapport de longueurs <Tex>{String.raw`2`}</Tex>. Le {highlight("area-four", "rapport des aires")} vaut donc <Tex>{String.raw`4`}</Tex>. Son aire est <Tex>{String.raw`4\Delta\le4`}</Tex>, et il contient tous les points.</p></>;
  else if (problem.id === "tangency") article = <><p>Posons <Tex>{String.raw`\alpha=\widehat{PAB}`}</Tex>, <Tex>{String.raw`\beta=\widehat{ABP}`}</Tex> et <Tex>{String.raw`\gamma=\widehat{QAP}`}</Tex>. Le théorème de l’{highlight("tangent-chord", "angle tangente-corde")} appliqué en <Tex>{String.raw`P`}</Tex> donne <Tex>{String.raw`\widehat{QPC}=\gamma`}</Tex>.</p><p>Comme <Tex>{String.raw`B,Q,P,C`}</Tex> sont sur le second cercle, <Tex>{String.raw`\widehat{QBC}=\gamma`}</Tex>. Avec les alignements <Tex>{String.raw`B,C,R`}</Tex> et <Tex>{String.raw`A,P,R`}</Tex>, on obtient <Tex>{String.raw`\widehat{QBR}=\widehat{QAR}`}</Tex>. Ainsi <Tex>{String.raw`A,B,R,Q`}</Tex> forment un {highlight("cyclic", "quadrilatère cyclique")}.</p><p>La tangence de <Tex>{String.raw`AB`}</Tex> aux deux cercles donne <Tex>{String.raw`\widehat{AQP}=\alpha`}</Tex> et <Tex>{String.raw`\widehat{PQB}=\beta`}</Tex>. Dans le quadrilatère cyclique, <Tex>{String.raw`\widehat{BQR}=\alpha`}</Tex> et <Tex>{String.raw`\widehat{ARB}=\widehat{AQB}=\alpha+\beta`}</Tex>. Donc <Tex>{String.raw`\widehat{PQR}=\alpha+\beta`}</Tex> et, puisque <Tex>{String.raw`A,P,R`}</Tex> sont alignés, <Tex>{String.raw`\widehat{PRB}=\alpha+\beta`}</Tex>.</p><p>L’angle extérieur du triangle <Tex>{String.raw`ABP`}</Tex> donne aussi <Tex>{String.raw`\widehat{BPR}=\alpha+\beta`}</Tex>. Par le {highlight("tangent-test", "critère de tangence")}, <Tex>{String.raw`BP`}</Tex> est tangente au cercle <Tex>{String.raw`PQR`}</Tex> en <Tex>{String.raw`P`}</Tex>, et <Tex>{String.raw`BR`}</Tex> lui est tangente en <Tex>{String.raw`R`}</Tex>.</p></>;
  else article = <><p>Posons</p><Tex display>{String.raw`k=\frac{a^2+b^2}{ab+1}.`}</Tex><p>L’hypothèse donne un {highlight("integer-quotient", "entier positif")} <Tex>{String.raw`k`}</Tex>. Supposons qu’il ne soit pas un carré. Parmi tous les couples positifs donnant ce même type de contre-exemple, choisissons <Tex>{String.raw`(A,B)`}</Tex> avec <Tex>{String.raw`A+B`}</Tex> minimal, et supposons <Tex>{String.raw`A\ge B`}</Tex>.</p><p>En considérant l’égalité comme une équation du second degré en la première variable,</p><Tex display>{String.raw`x^2-kBx+(B^2-k)=0,`}</Tex><p>on connaît la racine <Tex>{String.raw`A`}</Tex>. La {highlight("second-root", "seconde racine")} est</p><Tex display>{String.raw`A'=kB-A=\frac{B^2-k}{A}.`}</Tex><p>Elle est entière. Elle est strictement positive : <Tex>{String.raw`A'=0`}</Tex> rendrait <Tex>{String.raw`k=B^2`}</Tex> carré, et <Tex>{String.raw`A'<0`}</Tex> rendrait <Tex>{String.raw`k(A'B+1)`}</Tex> non positif alors que <Tex>{String.raw`A'^2+B^2>0`}</Tex>.</p><p>Enfin,</p><Tex display>{String.raw`0<A'=\frac{B^2-k}{A}<\frac{B^2}{A}\le B\le A.`}</Tex><p>Le couple <Tex>{String.raw`(A',B)`}</Tex> vérifie la même équation et a une somme plus petite. Cette {highlight("descent", "descente infinie")} contredit le choix minimal de <Tex>{String.raw`(A,B)`}</Tex>. Le quotient <Tex>{String.raw`k`}</Tex> est donc nécessairement un carré parfait.</p></>;
  return <div className="discover-layout"><article className="proof-article"><p className="eyebrow">Solution expliquée</p><h2>La démonstration</h2><p className="highlight-help">Touchez un court passage surligné <span aria-hidden="true">+</span> pour ouvrir son explication.</p>{article}<div className="proof-close"><b>Idée à retenir</b><span>{problem.bridgeTo}.</span></div><div className="solution-source"><a href={problem.solutionSource} target="_blank" rel="noreferrer">Consulter une solution de référence ↗</a></div></article></div>;
}

function RecapView({ problem }: { problem: Problem }) {
  return <section className="recap-view"><div className="section-heading"><div><p className="eyebrow">Récapitulatif</p><h2>Questions de compréhension</h2></div></div><p className="recap-instruction">Réponds oralement ou par écrit, sans recopier la solution. Si une réponse reste floue, reviens seulement au passage concerné.</p><ol className="recap-list">{problem.recapQuestions.map((question) => <li key={question}>{question}</li>)}</ol><p className="research-note">Reconstruire activement une idée produit de meilleurs apprentissages conceptuels qu’une simple relecture. <a href="https://pubmed.ncbi.nlm.nih.gov/21252317/" target="_blank" rel="noreferrer">Karpicke et Blunt, <i>Science</i>, 2011 ↗</a></p></section>;
}

function TeachView({ problem }: { problem: Problem }) {
  return <div className="stage-view teach-view"><div className="section-heading"><div><p className="eyebrow">Préparation</p><h2>Conseils pour ton exposé</h2></div></div><ol className="presentation-tips"><li><b>Isole l’idée centrale.</b><p>À la fin, tes camarades doivent comprendre : {problem.bridgeTo}.</p></li><li><b>Rappelle le lien antérieur.</b><p>Explique brièvement l’outil déjà rencontré : {problem.bridgeFrom.toLowerCase()}.</p></li><li><b>Justifie les choix.</b><p>Prépare une réponse claire à « pourquoi cette construction ? » et « pourquoi cette étape est-elle vraie ? ».</p></li><li><b>Prépare le tableau.</b><p>Définis les notations avant de les employer et conserve visibles les éléments utilisés plusieurs fois.</p></li><li><b>Répète à voix haute.</b><p>Chronomètre une répétition complète. Coupe les répétitions, mais conserve chaque justification indispensable.</p><a href="https://ocw.mit.edu/courses/18-821-project-laboratory-in-mathematics-spring-2013/365d304816fa8693cc6f80d5af887818_MIT18_821S13_presentchklst.pdf" target="_blank" rel="noreferrer">Liste de contrôle du MIT ↗</a></li></ol><section className="later-review"><p className="eyebrow">À revoir plus tard, si tu le souhaites</p><p>{problem.laterQuestion}</p></section></div>;
}

function ExploreView({ activeProblem }: { activeProblem: Problem }) {
  return <div className="stage-view explore-view"><div className="section-heading"><div><p className="eyebrow">Avant les exposés</p><h2>Les neuf autres problèmes</h2></div><span>10 min par problème</span></div><p className="recap-instruction">Pour chaque problème, ouvre son onglet, lis seulement l’énoncé et note une première piste. N’ouvre ni indice ni solution.</p><div className="explore-grid">{problems.filter((problem) => problem.id !== activeProblem.id).map((problem) => <article className="explore-card" key={problem.id}><span>{problem.number}</span><div><b>{problem.title}</b><small>{problem.field}</small><p>{problem.bridgeTo}</p></div></article>)}</div></div>;
}

function WorkflowSection({ day, stage, open, onToggle, children }: { day: string; stage: Stage; open: boolean; onToggle: () => void; children: ReactNode }) {
  const index = stageLabels.findIndex((item) => item.id === stage);
  const meta = stageLabels[index];
  const contentId = `contenu-${day}-${stage}`;
  return <section id={`etape-${day}-${stage}`} className={open ? "workflow-section open" : "workflow-section"}><div className="workflow-header"><button className="workflow-toggle" aria-expanded={open} aria-controls={contentId} onClick={onToggle}><span className="workflow-number">{String(index + 1).padStart(2, "0")}</span><span className="workflow-name"><b>{meta.label}</b><small>{meta.duration} min</small></span><span className="workflow-symbol" aria-hidden="true">{open ? "−" : "+"}</span></button><SectionTimer label={meta.label} duration={meta.duration} /></div>{open && <div id={contentId} className="workflow-content">{children}</div>}</section>;
}

export default function DayThree() {
  const [activeProblemIndex, setActiveProblemIndex] = useState(0);
  const [openStages, setOpenStages] = useState<Stage[]>([]);
  const [activeExplanation, setActiveExplanation] = useState<string | null>(null);
  const problem = problems[activeProblemIndex];
  const openExplanation = (id: string) => setActiveExplanation((active) => active === id ? null : id);
  const switchProblem = (index: number) => { setActiveProblemIndex(index); setOpenStages([]); setActiveExplanation(null); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const toggleStage = (stage: Stage) => { setOpenStages((open) => open.includes(stage) ? open.filter((item) => item !== stage) : [...open, stage]); setActiveExplanation(null); };
  return <main id="top" className="day-three"><header className="site-header"><a className="wordmark" href="#top"><span className="mark">VSO</span><span><b>VSO Proof Lab · Jour 3</b><small>Un projet de CMath Burkina</small></span></a><nav className="notebook-actions" aria-label="Navigation du cahier"><a className="day-link" href="/blog/vso-proof-lab/">Jour 1</a><a className="day-link" href="/blog/vso-proof-lab/jour-2/">Jour 2</a><a className="notebook-back" href="/#blog">← Interactive Notebooks</a></nav></header><nav className="problem-tabs day-three-tabs" aria-label="Problèmes du jour 3">{problems.map((item,index)=><button key={item.id} aria-current={index===activeProblemIndex?"page":undefined} onClick={()=>switchProblem(index)}><span>{item.number}</span><b>{item.tab}</b><small>{item.contest} {item.year.split(" · ")[0]}</small></button>)}</nav><section className="problem-masthead"><div><p className="eyebrow">{problem.field} · {problem.contest} {problem.year}</p><h2>{problem.title}</h2><p className="concept-bridge"><a className="bridge-link" href={problem.bridgeHref}>{problem.bridgeFrom}</a><b aria-hidden="true">→</b><span>Jour 3 · {problem.bridgeTo}</span></p></div><div className="problem-count"><span>{problem.number}</span><small>sur 10</small></div></section><div className={activeExplanation?"reader-shell explanation-open":"reader-shell"}><section className="main-paper"><div className="workflow-list"><WorkflowSection day="jour3" key={`${problem.id}-attempt`} stage="attempt" open={openStages.includes("attempt")} onToggle={()=>toggleStage("attempt")}><AttemptView key={problem.id} problem={problem}/></WorkflowSection><WorkflowSection day="jour3" key={`${problem.id}-discover`} stage="discover" open={openStages.includes("discover")} onToggle={()=>toggleStage("discover")}><LearnArticle problem={problem} activeExplanation={activeExplanation} onOpen={openExplanation}/><RecapView problem={problem}/></WorkflowSection><WorkflowSection day="jour3" key={`${problem.id}-teach`} stage="teach" open={openStages.includes("teach")} onToggle={()=>toggleStage("teach")}><TeachView problem={problem}/></WorkflowSection><WorkflowSection day="jour3" key={`${problem.id}-explore`} stage="explore" open={openStages.includes("explore")} onToggle={()=>toggleStage("explore")}><ExploreView activeProblem={problem}/></WorkflowSection></div></section>{activeExplanation&&<ExplanationRail id={activeExplanation} onClose={()=>setActiveExplanation(null)}/>}</div><footer><b>Un projet de CMath Burkina</b></footer></main>;
}

