"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import "./vso-proof-lab.css";

type Stage = "attempt" | "discover" | "teach";

type Problem = {
  id: string;
  tab: string;
  number: string;
  title: string;
  contest: string;
  year: string;
  field: string;
  source: string;
  hints: ReactNode[];
  recapQuestions: string[];
  laterQuestion: string;
};

const problems: Problem[] = [
  {
    id: "subsets",
    tab: "Sommes de sous-ensembles",
    number: "01",
    title: "Sommes de sous-ensembles et principe des tiroirs",
    contest: "OIM",
    year: "1972 · Problème 1",
    field: "Dénombrement",
    source: "https://www.imo-official.org/problems/1972/eng.pdf",
    hints: [
      <>Ne cherche pas directement les deux sous-ensembles. Dénombre <em>tous</em> les sous-ensembles non vides de l’ensemble donné.</>,
      <>À chaque sous-ensemble, associe un entier : la somme de ses éléments.</>,
      <>La somme des dix entiers choisis est au plus <Tex>{String.raw`90+91+\cdots+99=945`}</Tex>.</>,
      <>Lorsque deux sous-ensembles ont la même somme, soustrais aux deux membres la somme des éléments de leur intersection.</>,
    ],
    recapQuestions: [
      "Énonce le principe des tiroirs avec tes propres mots.",
      "Quels sont les objets et quels sont les tiroirs dans cette démonstration ?",
      "Pourquoi un ensemble de dix éléments possède-t-il 2¹⁰−1 sous-ensembles non vides ?",
      "Pourquoi la somme des éléments d’un sous-ensemble ne peut-elle pas dépasser 945 ? Où utilise-t-on le fait que les dix entiers sont distincts et compris entre 10 et 99 ?",
      "Le principe des tiroirs donne deux sous-ensembles de même somme. Pourquoi ne sont-ils pas nécessairement disjoints ?",
      "Pourquoi A∖B et B∖A sont-ils disjoints, non vides et de même somme ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu retrouver seul les deux dénombrements et justifier le retrait de l’intersection sans relire la solution ?",
  },
  {
    id: "function",
    tab: "Équation fonctionnelle",
    number: "02",
    title: "Équation fonctionnelle sur les entiers",
    contest: "OPAM",
    year: "2018 · Problème 1",
    field: "Algèbre",
    source: "https://artofproblemsolving.com/downloads/printable_post_collections/678876.pdf",
    hints: [
      <>Commence par <Tex>{String.raw`(x,y)=(0,0)`}</Tex>. On obtient une équation qui ne contient que <Tex>{String.raw`f(0)`}</Tex>.</>,
      <>Prends ensuite <Tex>{String.raw`y=-x`}</Tex> : le membre de gauche contient <Tex>{String.raw`f(0)`}</Tex> et le membre de droite contient des arguments carrés.</>,
      <>Prends enfin <Tex>{String.raw`y=0`}</Tex> pour relier une valeur quelconque <Tex>{String.raw`f(x)`}</Tex> à la valeur déjà connue <Tex>{String.raw`f(x^2)`}</Tex>.</>,
      <>À la fin, remplace les fonctions proposées dans l’équation initiale. La mise au carré peut masquer les signes.</>,
    ],
    recapQuestions: [
      "Qu’est-ce qu’une équation fonctionnelle, et quelles sont les deux parties d’une détermination complète des solutions ?",
      "Quel est le but précis de chacune des substitutions P(0,0), P(x,−x) et P(x,0) ?",
      "Pourquoi P(0,0) conduit-il exactement aux deux cas f(0)=0 et f(0)=2 ?",
      "Comment l’information sur f(0) détermine-t-elle d’abord f sur les carrés parfaits, puis |f(x)| pour tout entier x ?",
      "Dans le cas f(0)=2, quelles valeurs sont imposées et quels signes restent libres ?",
      "Pourquoi faut-il encore vérifier les fonctions obtenues dans l’équation initiale ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu reconstruire les trois substitutions dans le bon ordre et expliquer le rôle de chacune sans relire la solution ?",
  },
  {
    id: "modulus",
    tab: "Carrés modulo n",
    number: "03",
    title: "Carrés parfaits et congruences",
    contest: "OIM",
    year: "1986 · Problème 1",
    field: "Arithmétique",
    source: "https://www.imo-official.org/problems/1986/eng.pdf",
    hints: [
      <>Raisonne par l’absurde : suppose que <Tex>{String.raw`2d-1,\ 5d-1,\ 13d-1`}</Tex> sont tous des carrés parfaits.</>,
      <>Modulo <Tex>{String.raw`4`}</Tex>, un carré a pour reste <Tex>{String.raw`0`}</Tex> ou <Tex>{String.raw`1`}</Tex>. Déduis-en d’abord <Tex>{String.raw`d\equiv1\ [4]`}</Tex>.</>,
      <>Écris <Tex>{String.raw`d=4k+1`}</Tex>. Les deux derniers carrés supposés sont divisibles par 4 ; leurs racines carrées sont donc paires.</>,
      <>Divise les deux égalités par 4, soustrais-les, puis raisonne encore modulo 4.</>,
    ],
    recapQuestions: [
      "Quelle est la négation exacte de l’énoncé à démontrer ?",
      "Pourquoi les trois paires formées uniquement avec 2, 5 et 13 ne conviennent-elles pas ?",
      "Quels sont les restes possibles d’un carré modulo 4, et comment les obtient-on ?",
      "Comment les conditions sur 2d−1 et 5d−1 imposent-elles d≡1 [4] ?",
      "Pourquoi 5d−1=u² et 13d−1=v² entraînent-ils que u et v sont pairs ?",
      "Après division par 4, pourquoi la différence des deux nouveaux carrés conduit-elle à une contradiction ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu retrouver pourquoi le premier passage modulo 4 ne suffit pas et pourquoi il faut diviser avant de réutiliser le même filtre ?",
  },
  {
    id: "geometry",
    tab: "Deux cercles",
    number: "04",
    title: "Deux cercles et axe radical",
    contest: "OIM",
    year: "1995 · Problème 1",
    field: "Géométrie",
    source: "https://www.imo-official.org/problems/1995/eng.pdf",
    hints: [
      <>Ignore d’abord <Tex>{String.raw`M,N,P`}</Tex>. Puisque <Tex>{String.raw`Z\in(XY)`}</Tex>, compare les puissances de <Tex>{String.raw`Z`}</Tex> par rapport aux deux cercles.</>,
      <>Pose <Tex>{String.raw`Q=(DN)\cap(XY)`}</Tex> et <Tex>{String.raw`Q'=(AM)\cap(XY)`}</Tex>. Il suffit de prouver <Tex>{String.raw`Q=Q'`}</Tex>.</>,
      <>Les cercles de diamètres <Tex>{String.raw`[AC]`}</Tex> et <Tex>{String.raw`[BD]`}</Tex> donnent des angles droits. Montre que <Tex>{String.raw`\triangle QDZ`}</Tex> et <Tex>{String.raw`\triangle BPZ`}</Tex> sont semblables.</>,
      <>Exprime <Tex>{String.raw`QZ`}</Tex> et <Tex>{String.raw`Q'Z`}</Tex> comme un produit de puissance divisé par <Tex>{String.raw`PZ`}</Tex>.</>,
    ],
    recapQuestions: [
      "Pourquoi la droite (XY) est-elle l’axe radical des deux cercles ?",
      "Comment obtient-on ZA·ZC=ZX·ZY=ZB·ZD à partir de la puissance de Z ?",
      "Quels angles droits proviennent des deux diamètres, et pourquoi (XY)⊥(AD) ?",
      "Pourquoi les triangles QDZ et BPZ sont-ils semblables ? Indique précisément les côtés correspondants.",
      "Comment la similitude donne-t-elle ZQ=ZB·ZD/ZP ?",
      "Pourquoi utilise-t-on des mesures algébriques, et comment l’égalité ZQ=ZQ′ prouve-t-elle la concourance ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu redessiner la figure minimale et retrouver seul la chaîne axe radical → triangles semblables → point commun ?",
  },
  {
    id: "inequality",
    tab: "Inégalité",
    number: "05",
    title: "Inégalité sous la contrainte abc = 1",
    contest: "OIM",
    year: "1995 · Problème 2",
    field: "Inégalités",
    source: "https://www.imo-official.org/problems/1995/eng.pdf",
    hints: [
      <>Pose <Tex>{String.raw`x=1/a,\ y=1/b,\ z=1/c`}</Tex>. Transforme d’abord un seul terme.</>,
      <>Utilise <Tex>{String.raw`yz=1/x`}</Tex> pour montrer que <Tex>{String.raw`b+c=x(y+z)`}</Tex>.</>,
      <>L’expression devient <Tex>{String.raw`\sum x^2/(y+z)`}</Tex> : une somme de quotients à numérateurs carrés et dénominateurs strictement positifs.</>,
      <>Cauchy–Schwarz fractionnaire donne une borne en fonction de <Tex>{String.raw`x+y+z`}</Tex> ; l’inégalité arithmético-géométrique utilise ensuite <Tex>{String.raw`xyz=1`}</Tex>.</>,
    ],
    recapQuestions: [
      "Pourquoi la condition abc=1 suggère-t-elle de poser x=1/a, y=1/b et z=1/c ?",
      "Transforme entièrement le terme 1/[a³(b+c)] et justifie chaque égalité.",
      "Énonce la forme fractionnaire de Cauchy–Schwarz et identifie les numérateurs et dénominateurs utilisés ici.",
      "Pourquoi la somme des trois dénominateurs vaut-elle 2(x+y+z) ?",
      "Comment l’inégalité arithmético-géométrique exploite-t-elle la condition xyz=1 ?",
      "Quelles sont les conditions d’égalité dans les deux inégalités, et pourquoi conduisent-elles à a=b=c=1 ?",
    ],
    laterQuestion: "Dans une semaine, peux-tu retrouver le changement de variables et les deux inégalités dans le bon ordre sans regarder la solution ?",
  },
];

const stageLabels: { id: Stage; label: string; duration: number }[] = [
  { id: "attempt", label: "Énoncé", duration: 20 },
  { id: "discover", label: "Solution et récapitulatif", duration: 40 },
  { id: "teach", label: "Présentation", duration: 30 },
];

function SectionTimer({ label, duration }: { label: string; duration: number }) {
  const totalSeconds = duration * 60;
  const [seconds, setSeconds] = useState(totalSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || seconds <= 0) return;
    const timer = window.setInterval(
      () => setSeconds((value) => Math.max(0, value - 1)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [running, seconds]);

  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  const hasStarted = seconds < totalSeconds;

  return (
    <div className={seconds === 0 ? "section-timer time-up" : "section-timer"} aria-label={`Chronomètre : ${label}`}>
      <div className="section-timer-readout" aria-label={`${minutes} minutes et ${secs} secondes`}>{minutes}:{secs}</div>
      <div className="section-timer-controls">
        <button className="timer-primary" onClick={() => setRunning((value) => !value)} disabled={seconds === 0}>
          {seconds === 0 ? "Terminé" : running ? "Pause" : hasStarted ? "Reprendre" : "Démarrer"}
        </button>
        <button onClick={() => { setRunning(false); setSeconds(totalSeconds); }} disabled={!hasStarted}>Arrêter</button>
      </div>
      <span className="section-timer-progress" style={{ width: `${(seconds / totalSeconds) * 100}%` }} />
    </div>
  );
}

const explanationMeta: Record<string, { title: string }> = {
  subset: { title: "Sous-ensemble" },
  pigeonhole: { title: "Le principe des tiroirs" },
  cancellation: { title: "Pourquoi retirer l’intersection ?" },
  exponential: { title: "Pourquoi y a-t-il 2ⁿ sous-ensembles ?" },
  functional: { title: "Qu’est-ce qu’une équation fonctionnelle ?" },
  substitutions: { title: "Chaque substitution doit avoir un but" },
  signblind: { title: "Ce que la mise au carré ne voit pas" },
  converse: { title: "Pourquoi vérifier les solutions ?" },
  modulus: { title: "Congruence modulo n" },
  residues: { title: "Les restes possibles d’un carré" },
  divide: { title: "Pourquoi diviser par quatre ?" },
  contradiction: { title: "Le raisonnement par l’absurde" },
  diameter: { title: "Un cercle de diamètre donné" },
  power: { title: "Puissance d’un point" },
  radical: { title: "L’axe radical" },
  similarity: { title: "Les deux similitudes" },
  directed: { title: "Mesures algébriques sur une droite" },
  reciprocal: { title: "Pourquoi passer aux inverses ?" },
  engel: { title: "Cauchy–Schwarz sous forme fractionnaire" },
  amgm: { title: "Inégalité arithmético-géométrique" },
  equality: { title: "Suivre les cas d’égalité" },
};

function Tex({ children, display = false }: { children: string; display?: boolean }) {
  const html = katex.renderToString(children, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
    output: "htmlAndMathml",
  });
  return (
    <span
      className={display ? "tex tex-display" : "tex"}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function decimalFr(value: number, digits: number) {
  return value.toFixed(digits).replace(".", ",");
}

function Hotspot({
  id,
  active,
  onOpen,
  children,
}: {
  id: string;
  active: boolean;
  onOpen: (id: string) => void;
  children: ReactNode;
}) {
  return (
    <button
      className="hotspot"
      aria-pressed={active}
      aria-expanded={active}
      aria-controls="explanation-panel"
      onClick={() => onOpen(id)}
    >
      {children}
    </button>
  );
}

function Drill(props: { children: ReactNode; to: string; onOpen: (id: string) => void }) {
  void props;
  return null;
}

function ExplanationBody({ id, onOpen }: { id: string; onOpen: (id: string) => void }) {
  switch (id) {
    case "subset":
      return <div className="explain-copy"><p>Un <strong>sous-ensemble</strong> d’un ensemble <Tex>{String.raw`E`}</Tex> est un ensemble <Tex>{String.raw`A`}</Tex> dont tous les éléments appartiennent à <Tex>{String.raw`E`}</Tex>. On écrit alors <Tex>{String.raw`A\subseteq E`}</Tex>.</p><p>Si <Tex>{String.raw`E=\{a,b,c\}`}</Tex>, ses huit sous-ensembles sont :</p><Tex display>{String.raw`\begin{gathered}\varnothing,\{a\},\{b\},\{c\},\\\{a,b\},\{a,c\},\{b,c\},\{a,b,c\}.\end{gathered}`}</Tex><p>L’ensemble de tous les sous-ensembles de <Tex>{String.raw`E`}</Tex> se note <Tex>{String.raw`\mathcal P(E)`}</Tex>. L’ensemble vide est un sous-ensemble de <Tex>{String.raw`E`}</Tex> ; un sous-ensemble non vide contient au moins un élément.</p><div className="why"><b>Rôle ici</b> À chaque sous-ensemble non vide, on associera la somme de ses éléments.</div><Drill to="exponential" onOpen={onOpen}>Pourquoi <Tex>{String.raw`\operatorname{card}\mathcal P(E)=2^n`}</Tex> ?</Drill></div>;
    case "exponential":
      return <div className="explain-copy"><p>Pour chacun des <Tex>{String.raw`n`}</Tex> éléments, il y a deux choix indépendants : l’élément appartient au sous-ensemble, ou il n’y appartient pas. Le principe multiplicatif donne donc <Tex>{String.raw`2\times2\times\cdots\times2=2^n`}</Tex> sous-ensembles.</p><p>Ici, il y a <Tex>{String.raw`2^{10}-1=1023`}</Tex> sous-ensembles non vides. La somme des éléments d’un sous-ensemble est un entier compris entre <Tex>{String.raw`1`}</Tex> et <Tex>{String.raw`945`}</Tex> : elle ne peut donc prendre qu’au plus <Tex>{String.raw`945`}</Tex> valeurs.</p><Drill to="pigeonhole" onOpen={onOpen}>Transformer ce déséquilibre en répétition</Drill></div>;
    case "pigeonhole":
      return <div className="explain-copy"><p>Le <strong>principe des tiroirs de Dirichlet</strong> affirme que si l’on range plus d’objets que de tiroirs, au moins un tiroir contient deux objets. En langage des applications : si <Tex>{String.raw`A`}</Tex> et <Tex>{String.raw`B`}</Tex> sont finis et <Tex>{String.raw`\operatorname{card}(A)>\operatorname{card}(B)`}</Tex>, aucune application de <Tex>{String.raw`A`}</Tex> vers <Tex>{String.raw`B`}</Tex> n’est injective.</p><div className="mini-example"><b>Petit exemple</b> Associons à chacun des entiers <Tex>{String.raw`1,2,3,4,5`}</Tex> sa parité, paire ou impaire. Cinq objets sont répartis entre deux tiroirs ; au moins deux ont donc la même parité.</div><p>Ici, les objets sont les sous-ensembles non vides et le tiroir d’un sous-ensemble est la somme de ses éléments. Deux sous-ensembles placés dans le même tiroir ont la même somme.</p><Drill to="cancellation" onOpen={onOpen}>Les rendre disjoints</Drill></div>;
    case "cancellation":
      return <div className="explain-copy"><p>Supposons que les sous-ensembles distincts <Tex>{String.raw`A`}</Tex> et <Tex>{String.raw`B`}</Tex> aient la même somme. Leurs éléments communs forment <Tex>{String.raw`A\cap B`}</Tex>. Soustrayons des deux membres la somme de ces éléments :</p><Tex display>{String.raw`\sum_{a\in A\setminus B}a=\sum_{b\in B\setminus A}b.`}</Tex><p>Par définition, <Tex>{String.raw`A\setminus B`}</Tex> et <Tex>{String.raw`B\setminus A`}</Tex> sont disjoints. Aucun ne peut être vide. Par exemple, si <Tex>{String.raw`A\setminus B=\varnothing`}</Tex>, alors <Tex>{String.raw`A\subseteq B`}</Tex> ; comme <Tex>{String.raw`A\ne B`}</Tex> et que tous les entiers sont strictement positifs, la somme des éléments de <Tex>{String.raw`A`}</Tex> serait strictement inférieure à celle des éléments de <Tex>{String.raw`B`}</Tex>, ce qui est impossible.</p><div className="why"><b>Rôle ici</b> Le principe des tiroirs fournit l’égalité ; la soustraction des éléments communs fournit la disjonction demandée.</div></div>;
    case "functional":
      return <div className="explain-copy"><p>Une équation fonctionnelle demande de déterminer toutes les fonctions dont les valeurs vérifient une identité pour toutes les entrées autorisées. L’inconnue est donc la fonction tout entière, et non un nombre isolé.</p><p>La notation <Tex>{String.raw`P(x,y)`}</Tex> signifie : « l’équation de l’énoncé après avoir remplacé les variables par le couple <Tex>{String.raw`(x,y)`}</Tex> ». Elle permet de suivre clairement la suite des substitutions.</p><div className="mini-example"><b>Deux obligations</b> Il faut d’abord montrer que toute solution a l’une des formes annoncées, puis vérifier que chaque fonction de ces formes satisfait réellement l’équation.</div><Drill to="substitutions" onOpen={onOpen}>Choisir des entrées utiles</Drill></div>;
    case "substitutions":
      return <div className="explain-copy"><p>Une bonne substitution diminue le nombre de valeurs inconnues. Dans une équation à deux variables, on cherche souvent à annuler un argument, à rendre deux arguments égaux ou à faire apparaître une forme déjà connue.</p><ol className="side-steps"><li><b><Tex>{String.raw`P(0,0)`}</Tex></b> isole la valeur particulière <Tex>{String.raw`f(0)`}</Tex>.</li><li><b><Tex>{String.raw`P(x,-x)`}</Tex></b> annule <Tex>{String.raw`x+y`}</Tex> et fait apparaître les arguments carrés.</li><li><b><Tex>{String.raw`P(x,0)`}</Tex></b> laisse <Tex>{String.raw`x`}</Tex> quelconque et lui transmet l’information obtenue sur <Tex>{String.raw`x^2`}</Tex>.</li></ol><div className="why"><b>Réflexe de recherche</b> Avant chaque remplacement, annoncer la valeur que l’on cherche à isoler ou la relation que l’on veut créer.</div><Drill to="signblind" onOpen={onOpen}>Voir l’information perdue au carré</Drill></div>;
    case "signblind":
      return <div className="explain-copy"><p>De <Tex>{String.raw`t^2=4`}</Tex>, on peut seulement conclure <Tex>{String.raw`t=2`}</Tex> ou <Tex>{String.raw`t=-2`}</Tex>. La mise au carré conserve la valeur absolue, mais perd le signe.</p><p>Dans le cas <Tex>{String.raw`f(0)=2`}</Tex>, les relations imposent <Tex>{String.raw`f(x)^2=4`}</Tex> pour tout entier <Tex>{String.raw`x`}</Tex>. Elles n’imposent pas le même signe partout. Seuls les arguments qui sont des carrés parfaits sont séparément forcés à prendre la valeur <Tex>{String.raw`2`}</Tex>.</p><Drill to="converse" onOpen={onOpen}>Vérifier que les signes libres conviennent</Drill></div>;
    case "converse":
      return <div className="explain-copy"><p>Les substitutions ont montré : « toute solution doit avoir cette forme ». Elles n’ont pas encore montré que toute fonction de cette forme est solution.</p><p>Dans la famille non nulle, <Tex>{String.raw`f(x+y)=\pm2`}</Tex> ; le membre de gauche vaut donc toujours <Tex>{String.raw`4`}</Tex>. Or <Tex>{String.raw`x^2`}</Tex> et <Tex>{String.raw`y^2`}</Tex> sont des carrés parfaits, donc le membre de droite vaut <Tex>{String.raw`2+2=4`}</Tex>. Tout choix autorisé des signes convient.</p><div className="why"><b>Leçon générale</b> Une détermination complète exige une condition nécessaire et une condition suffisante.</div></div>;
    case "modulus":
      return <div className="explain-copy"><p>Pour des entiers <Tex>{String.raw`a,b`}</Tex> et un entier <Tex>{String.raw`m>0`}</Tex>, la congruence <Tex>{String.raw`a\equiv b\ [m]`}</Tex> signifie que <Tex>{String.raw`m`}</Tex> divise <Tex>{String.raw`a-b`}</Tex>. C’est équivalent à dire que <Tex>{String.raw`a`}</Tex> et <Tex>{String.raw`b`}</Tex> ont le même reste dans la division euclidienne par <Tex>{String.raw`m`}</Tex>.</p><p>On écrira ici <Tex>{String.raw`a\equiv b\ [m]`}</Tex> ; on rencontre aussi la notation <Tex>{String.raw`a\equiv b\pmod m`}</Tex>. Les congruences sont compatibles avec l’addition et la multiplication.</p><Drill to="residues" onOpen={onOpen}>Lister les restes des carrés</Drill></div>;
    case "residues":
      return <div className="explain-copy"><p>Pour connaître les restes possibles d’un carré modulo <Tex>{String.raw`m`}</Tex>, il suffit de calculer <Tex>{String.raw`r^2`}</Tex> pour <Tex>{String.raw`r=0,1,\ldots,m-1`}</Tex>. Modulo quatre :</p><Tex display>{String.raw`0^2\equiv0,\quad1^2\equiv1,\quad2^2\equiv0,\quad3^2\equiv1\ [4].`}</Tex><p>Un entier congru à <Tex>{String.raw`2`}</Tex> ou <Tex>{String.raw`3`}</Tex> modulo quatre ne peut donc pas être un carré parfait. Le laboratoire montre comment ce filtre élimine trois classes possibles pour <Tex>{String.raw`d`}</Tex>.</p><Drill to="divide" onOpen={onOpen}>Éliminer la classe restante</Drill></div>;
    case "divide":
      return <div className="explain-copy"><p>Après le premier filtre, <Tex>{String.raw`d=4k+1`}</Tex>. Alors <Tex>{String.raw`5d-1=20k+4`}</Tex> et <Tex>{String.raw`13d-1=52k+12`}</Tex> sont divisibles par quatre.</p><p>Si <Tex>{String.raw`u^2`}</Tex> est divisible par quatre, alors <Tex>{String.raw`u`}</Tex> est pair : on peut écrire <Tex>{String.raw`u=2r`}</Tex>. Après division par quatre, <Tex>{String.raw`u^2/4=r^2`}</Tex> est encore un carré. On peut donc appliquer le même filtre à une échelle plus fine.</p><Tex display>{String.raw`(v/2)^2-(u/2)^2=8k+2\equiv2\ [4],`}</Tex><p>mais la différence de deux restes pris dans <Tex>{String.raw`\{0,1\}`}</Tex> n’est jamais congrue à <Tex>{String.raw`2`}</Tex> modulo quatre.</p></div>;
    case "contradiction":
      return <div className="explain-copy"><p>Parmi <Tex>{String.raw`2,5,13`}</Tex>, les trois produits diminués de <Tex>{String.raw`1`}</Tex> sont déjà des carrés :</p><Tex display>{String.raw`\begin{aligned}2\cdot5-1&=9,\\2\cdot13-1&=25,\\5\cdot13-1&=64.\end{aligned}`}</Tex><p>La seule manière d’éviter la paire demandée serait donc que <Tex>{String.raw`2d-1,5d-1,13d-1`}</Tex> soient eux aussi tous des carrés parfaits. Cette négation fournit trois conditions simultanées que l’on va montrer incompatibles.</p><p>Le raisonnement par l’absurde suit ici quatre étapes :</p><ol className="side-steps"><li>Supposer qu’aucune paire convenable n’existe.</li><li>Traduire cette hypothèse en trois conditions de carré parfait.</li><li>Montrer que leurs congruences sont incompatibles.</li><li>Conclure que l’hypothèse de départ est fausse.</li></ol><Drill to="residues" onOpen={onOpen}>Revoir le filtre modulo quatre</Drill></div>;
    case "diameter":
      return <div className="explain-copy"><p>Tout angle inscrit qui intercepte un diamètre est droit. Ainsi, si <Tex>{String.raw`M`}</Tex> appartient au cercle de diamètre <Tex>{String.raw`[AC]`}</Tex>, alors <Tex>{String.raw`\widehat{AMC}=90^\circ`}</Tex>. Cette propriété ne doit pas être confondue avec le théorème de Thalès sur les droites parallèles.</p><p>Ici, on obtient <Tex>{String.raw`(AM)\perp(CM)`}</Tex> et <Tex>{String.raw`(DN)\perp(BN)`}</Tex>. Comme <Tex>{String.raw`C,M,P`}</Tex> sont alignés, ainsi que <Tex>{String.raw`B,N,P`}</Tex>, ces perpendicularités relient les droites mobiles passant par <Tex>{String.raw`P`}</Tex>.</p><Drill to="similarity" onOpen={onOpen}>Transformer les angles droits en rapports</Drill></div>;
    case "power":
      return <div className="explain-copy"><p>Si une droite passant par <Tex>{String.raw`T`}</Tex> coupe un cercle en <Tex>{String.raw`U,V`}</Tex>, le produit des mesures algébriques <Tex>{String.raw`\overline{TU}\cdot\overline{TV}`}</Tex> ne dépend pas de la sécante choisie. Ce nombre est la <strong>puissance de T par rapport au cercle</strong>.</p><div className="mini-example"><b>Un point, deux sécantes</b> Si une autre sécante coupe le même cercle en <Tex>{String.raw`R,S`}</Tex>, alors <Tex>{String.raw`\overline{TU}\cdot\overline{TV}=\overline{TR}\cdot\overline{TS}`}</Tex>.</div><p>Pour le cercle de diamètre <Tex>{String.raw`[AC]`}</Tex>, les sécantes <Tex>{String.raw`(AD)`}</Tex> et <Tex>{String.raw`(XY)`}</Tex> donnent <Tex>{String.raw`\overline{ZA}\cdot\overline{ZC}=\overline{ZX}\cdot\overline{ZY}`}</Tex>. Pour le cercle de diamètre <Tex>{String.raw`[BD]`}</Tex>, elles donnent <Tex>{String.raw`\overline{ZB}\cdot\overline{ZD}=\overline{ZX}\cdot\overline{ZY}`}</Tex>.</p><Drill to="radical" onOpen={onOpen}>Pourquoi les puissances sont-elles égales sur (XY) ?</Drill></div>;
    case "radical":
      return <div className="explain-copy"><p>L’axe radical de deux cercles est l’ensemble des points qui ont la même puissance par rapport aux deux cercles. C’est une droite.</p><p>Lorsque les deux cercles se coupent en <Tex>{String.raw`X,Y`}</Tex>, chacun de ces points a une puissance nulle par rapport aux deux cercles. La droite de leur corde commune, <Tex>{String.raw`(XY)`}</Tex>, est donc l’axe radical. Puisque <Tex>{String.raw`Z\in(XY)`}</Tex>, ses deux puissances sont égales.</p><div className="why"><b>Rôle ici</b> L’axe radical fournit l’unique produit invariant qui relie le cercle de gauche au cercle de droite.</div><Drill to="power" onOpen={onOpen}>Revoir la relation des sécantes</Drill></div>;
    case "similarity":
      return <div className="explain-copy"><p>Posons <Tex>{String.raw`Q=(DN)\cap(XY)`}</Tex>. Le cercle de diamètre <Tex>{String.raw`[BD]`}</Tex> donne <Tex>{String.raw`(DN)\perp(BP)`}</Tex>, et la corde commune donne <Tex>{String.raw`(XY)\perp(AD)`}</Tex>. En faisant tourner de <Tex>{String.raw`90^\circ`}</Tex> les deux côtés du premier angle, on obtient <Tex>{String.raw`\widehat{QDZ}=\widehat{BPZ}`}</Tex>. De plus, <Tex>{String.raw`\widehat{QZD}=\widehat{BZP}=90^\circ`}</Tex>. Les triangles sont donc semblables :</p><Tex display>{String.raw`\triangle QDZ\sim\triangle BPZ.`}</Tex><p>Les côtés correspondants donnent <Tex>{String.raw`QZ/BZ=ZD/PZ`}</Tex>, donc <Tex>{String.raw`QZ=ZB\cdot ZD/PZ`}</Tex>. Le cercle de diamètre <Tex>{String.raw`[AC]`}</Tex> fournit de la même manière la formule pour <Tex>{String.raw`Q'`}</Tex>.</p><div className="why"><b>Rôle ici</b> La similitude transforme un produit invariant en position précise d’un point sur <Tex>{String.raw`(XY)`}</Tex>.</div></div>;
    case "directed":
      return <div className="explain-copy"><p>Une distance ordinaire est toujours positive ou nulle. Sur une droite orientée, une mesure algébrique est positive dans le sens choisi et négative dans l’autre sens.</p><p>Les mesures algébriques permettent d’utiliser les produits de sécantes et les rapports sans distinguer plusieurs positions possibles de <Tex>{String.raw`P,Q,Q'`}</Tex> par rapport à <Tex>{String.raw`Z`}</Tex>. L’égalité des mesures algébriques <Tex>{String.raw`\overline{ZQ}=\overline{ZQ'}`}</Tex> identifie alors le même point, et pas seulement deux points à égale distance de <Tex>{String.raw`Z`}</Tex>.</p></div>;
    case "reciprocal":
      return <div className="explain-copy"><p>La condition <Tex>{String.raw`abc=1`}</Tex> rend les inverses particulièrement simples : si <Tex>{String.raw`x=1/a,y=1/b,z=1/c`}</Tex>, alors <Tex>{String.raw`xyz=1`}</Tex> et <Tex>{String.raw`yz=1/x`}</Tex>.</p><p>Pour un seul terme :</p><Tex display>{String.raw`b+c=\frac1y+\frac1z=\frac{y+z}{yz}=x(y+z),`}</Tex><Tex display>{String.raw`\frac1{a^3(b+c)}=\frac{x^2}{y+z}.`}</Tex><p>Ce changement de variables transforme les puissances inverses en numérateurs carrés, qui sont précisément la forme attendue par Cauchy–Schwarz sous forme fractionnaire.</p><Drill to="engel" onOpen={onOpen}>Voir l’inégalité ainsi révélée</Drill></div>;
    case "engel":
      return <div className="explain-copy"><p>Pour des réels <Tex>{String.raw`u_i`}</Tex> et des réels strictement positifs <Tex>{String.raw`v_i`}</Tex>, Cauchy–Schwarz s’écrit sous la forme fractionnaire :</p><Tex display>{String.raw`\sum_i\frac{u_i^2}{v_i}\ge\frac{(\sum_i u_i)^2}{\sum_i v_i}.`}</Tex><p>On la déduit de la forme usuelle en l’appliquant aux nombres <Tex>{String.raw`u_i/\sqrt{v_i}`}</Tex> et <Tex>{String.raw`\sqrt{v_i}`}</Tex>. Elle est utile lorsque les numérateurs sont des carrés et que la somme des dénominateurs se simplifie.</p><p>Ici, <Tex>{String.raw`(y+z)+(z+x)+(x+y)=2(x+y+z)`}</Tex> : les trois quotients se regroupent donc en une seule expression simple.</p><Drill to="amgm" onOpen={onOpen}>Utiliser maintenant la condition de produit</Drill></div>;
    case "amgm":
      return <div className="explain-copy"><p>Pour des réels strictement positifs, la moyenne arithmétique est supérieure ou égale à la moyenne géométrique :</p><Tex display>{String.raw`\frac{x+y+z}{3}\ge\sqrt[3]{xyz}.`}</Tex><p>Comme <Tex>{String.raw`xyz=1`}</Tex>, on obtient <Tex>{String.raw`x+y+z\ge3`}</Tex>. Il y a égalité si et seulement si <Tex>{String.raw`x=y=z`}</Tex>.</p><div className="why"><b>Rôle ici</b> Cauchy–Schwarz réduit le problème à minorer une somme ; l’inégalité arithmético-géométrique convertit la condition sur le produit en cette minoration.</div><Drill to="equality" onOpen={onOpen}>Vérifier que la borne est atteinte</Drill></div>;
    case "equality":
      return <div className="explain-copy"><p>Chaque inégalité possède sa propre condition d’égalité. La constante finale n’est atteinte que lorsque toutes ces conditions sont satisfaites simultanément.</p><p>Dans la forme fractionnaire de Cauchy–Schwarz, l’égalité a lieu lorsque les rapports <Tex>{String.raw`u_i/v_i`}</Tex> sont tous égaux. Le point symétrique <Tex>{String.raw`x=y=z`}</Tex> convient. L’inégalité arithmético-géométrique exige elle aussi <Tex>{String.raw`x=y=z`}</Tex>. Avec <Tex>{String.raw`xyz=1`}</Tex>, on obtient uniquement <Tex>{String.raw`x=y=z=1`}</Tex>.</p><p>En revenant aux variables initiales, <Tex>{String.raw`a=b=c=1`}</Tex>, et le membre de gauche vaut bien <Tex>{String.raw`3/2`}</Tex>.</p></div>;
    default:
      return <p>Cette explication est en cours de préparation.</p>;
  }
}

function ExplanationRail({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) {
  const meta = explanationMeta[id];
  return (
    <>
      <button className="rail-backdrop" aria-label="Fermer l’explication" onClick={onClose} />
      <aside id="explanation-panel" className="explanation-rail" aria-live="polite">
      <div className="rail-tools">
        <span>Explication</span>
        <button onClick={onClose}>Fermer ×</button>
      </div>
      <div className="rail-body">
        <h2>{meta.title}</h2>
        <ExplanationBody id={id} onOpen={() => undefined} />
      </div>
      </aside>
    </>
  );
}

function ProblemStatement({ id }: { id: string }) {
  switch (id) {
    case "subsets":
      return <p>On donne un ensemble de dix entiers distincts, tous compris entre <Tex>{String.raw`10`}</Tex> et <Tex>{String.raw`99`}</Tex>. Démontrer que l’on peut choisir deux sous-ensembles disjoints et non vides dont les éléments ont la même somme.</p>;
    case "function":
      return <div><p>Déterminer toutes les fonctions <Tex>{String.raw`f:\mathbb Z\to\mathbb Z`}</Tex> telles que, pour tous entiers <Tex>{String.raw`x,y`}</Tex>,</p><Tex display>{String.raw`\bigl(f(x+y)\bigr)^2=f(x^2)+f(y^2).`}</Tex></div>;
    case "modulus":
      return <p>Soit <Tex>{String.raw`d`}</Tex> un entier strictement positif, distinct de <Tex>{String.raw`2,5,13`}</Tex>. Démontrer qu’il existe deux éléments distincts <Tex>{String.raw`a,b\in\{2,5,13,d\}`}</Tex> tels que <Tex>{String.raw`ab-1`}</Tex> ne soit pas un carré parfait.</p>;
    case "geometry":
      return <p>Les points distincts <Tex>{String.raw`A,B,C,D`}</Tex> appartiennent à une même droite, dans cet ordre. Les cercles de diamètres <Tex>{String.raw`[AC]`}</Tex> et <Tex>{String.raw`[BD]`}</Tex> se coupent en <Tex>{String.raw`X,Y`}</Tex>. La droite <Tex>{String.raw`(XY)`}</Tex> coupe <Tex>{String.raw`(BC)`}</Tex> en <Tex>{String.raw`Z`}</Tex>. Soit <Tex>{String.raw`P\in(XY)`}</Tex>, avec <Tex>{String.raw`P\ne Z`}</Tex>. La droite <Tex>{String.raw`(CP)`}</Tex> recoupe le premier cercle en <Tex>{String.raw`M`}</Tex>, et <Tex>{String.raw`(BP)`}</Tex> recoupe le second en <Tex>{String.raw`N`}</Tex>. Démontrer que <Tex>{String.raw`(AM),(DN),(XY)`}</Tex> sont concourantes.</p>;
    case "inequality":
      return <div><p>Soient <Tex>{String.raw`a,b,c`}</Tex> des réels strictement positifs tels que <Tex>{String.raw`abc=1`}</Tex>. Démontrer que</p><Tex display>{String.raw`\begin{aligned}\frac1{a^3(b+c)}+\frac1{b^3(c+a)}\\{}+\frac1{c^3(a+b)}\ge\frac32.\end{aligned}`}</Tex></div>;
    default:
      return null;
  }
}

function AttemptView({ problem }: { problem: Problem }) {
  const [hintsShown, setHintsShown] = useState(0);

  return (
    <div className="stage-view attempt-view">
      <section className="problem-card">
        <div className="card-label">Énoncé</div>
        <ProblemStatement id={problem.id} />
        <div className="problem-actions">
          <a href={problem.source} target="_blank" rel="noreferrer">Source de l’énoncé original ↗</a>
        </div>
      </section>

      <section className="hint-ladder">
        <div className="section-heading"><h2>Indices</h2><span>{hintsShown}/{problem.hints.length} révélés</span></div>
        <ol>
          {problem.hints.slice(0, hintsShown).map((hint, index) => <li key={index}><span>{index + 1}</span><div>{hint}</div></li>)}
        </ol>
        {hintsShown < problem.hints.length && <button className="reveal-button" onClick={() => setHintsShown((value) => value + 1)}>Révéler l’indice {hintsShown + 1} →</button>}
      </section>
    </div>
  );
}

function PigeonholeFigure() {
  const drawers = ["1", "2", "3", "…", "s", "…", "945"];
  return (
    <figure className="pigeonhole-figure">
      <figcaption>
        <p className="eyebrow">Principe des tiroirs</p>
        <h3>Plus d’objets que de tiroirs</h3>
      </figcaption>
      <div className="pigeonhole-map">
        <div className="figure-group figure-objects">
          <span>Objets</span>
          <strong>1 023 sous-ensembles</strong>
          <div>{["A₁", "A₂", "A₃", "…", "Aᵢ", "Aⱼ", "…", "A₁₀₂₃"].map((item, index) => <b key={`${item}-${index}`}>{item}</b>)}</div>
        </div>
        <div className="figure-arrow"><span>associer la somme</span><b aria-hidden="true">→</b></div>
        <div className="figure-group figure-drawers">
          <span>Tiroirs</span>
          <strong>945 sommes au plus</strong>
          <div>{drawers.map((drawer, index) => <div className={drawer === "s" ? "drawer collision" : "drawer"} key={`${drawer}-${index}`}><small>somme {drawer}</small>{drawer === "s" && <p><b>Aᵢ</b><b>Aⱼ</b></p>}</div>)}</div>
        </div>
      </div>
      <p className="figure-conclusion"><b>Aᵢ et Aⱼ arrivent dans le même tiroir.</b> Ces deux sous-ensembles ont donc la même somme.</p>
    </figure>
  );
}

function FunctionLab() {
  const [choice, setChoice] = useState(0);
  const items = [
    { input: String.raw`P(0,0)`, job: "Isoler f(0)", result: String.raw`\begin{aligned}f(0)^2&=2f(0),\\f(0)&\in\{0,2\}.\end{aligned}` },
    { input: String.raw`P(x,-x)`, job: "Annuler x+y", result: String.raw`f(0)^2=2f(x^2)` },
    { input: String.raw`P(x,0)`, job: "Atteindre tout x", result: String.raw`f(x)^2=f(x^2)+f(0)` },
  ];
  return <div className="lab function-lab"><div className="lab-heading"><div><p className="eyebrow">Laboratoire des substitutions</p><h3>Chaque choix d’entrées a un but</h3></div><span>chaîne de dépendance</span></div><div className="substitution-tabs">{items.map((item, index) => <button key={item.job} aria-pressed={choice === index} onClick={() => setChoice(index)}><Tex>{item.input}</Tex><span>{item.job}</span></button>)}</div><div className="equation-output"><p>Conséquence</p><Tex display>{items[choice].result}</Tex></div><div className="branch-map"><div><span>cas A</span><b><Tex>{String.raw`f(0)=0`}</Tex></b><p><Tex>{String.raw`f\equiv0`}</Tex></p></div><i>ou</i><div><span>cas B</span><b><Tex>{String.raw`f(0)=2`}</Tex></b><p><Tex>{String.raw`f(n)=\pm2`}</Tex> ; les carrés ont pour image <Tex>{String.raw`2`}</Tex></p></div></div></div>;
}

function ModulusLab() {
  const [modulus, setModulus] = useState(4);
  const squareResidues = useMemo(() => [...new Set(Array.from({ length: modulus }, (_, n) => (n * n) % modulus))].sort((a, b) => a - b), [modulus]);
  const rows = Array.from({ length: modulus }, (_, d) => ({ d, values: [2, 5, 13].map((a) => ((a * d - 1) % modulus + modulus) % modulus) }));
  const possible = (n: number) => squareResidues.includes(n);
  return <div className="lab modulus-lab"><div className="lab-heading"><div><p className="eyebrow">Laboratoire des congruences</p><h3>À quel point le modulo élimine-t-il les cas ?</h3></div><div className="mod-buttons">{[4, 8, 16].map((m) => <button key={m} aria-pressed={m === modulus} onClick={() => setModulus(m)}>mod {m}</button>)}</div></div><p className="residue-note">Restes possibles d’un carré : <b>{squareResidues.join(", ")}</b></p><div className="residue-table"><div className="residue-row head"><span>d</span><span>2d−1</span><span>5d−1</span><span>13d−1</span><span>état</span></div>{rows.map((row) => { const alive = row.values.every(possible); return <div className="residue-row" key={row.d}><span>{row.d}</span>{row.values.map((value, i) => <span key={i} className={possible(value) ? "possible" : "blocked"}>{value}</span>)}<span>{alive ? "reste possible" : "éliminé"}</span></div>; })}</div><p className="lab-caption">Modulo 4, il ne reste que <Tex>{String.raw`d\equiv1\ [4]`}</Tex>. La preuve divise alors les deux égalités restantes par quatre, puis applique le même filtre aux nouveaux carrés.</p></div>;
}

function GeometryLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pHeight, setPHeight] = useState(1.5);
  const z = 33 / 7;
  const geometry = useMemo(() => {
    const dxM = z - 7;
    const tM = -7 * dxM / (dxM * dxM + pHeight * pHeight);
    const M = { x: 7 + tM * dxM, y: tM * pHeight };
    const dxN = z - 3;
    const tN = 8 * dxN / (dxN * dxN + pHeight * pHeight);
    const N = { x: 3 + tN * dxN, y: tN * pHeight };
    const qLeft = M.y * z / M.x;
    const qRight = N.y * (z - 11) / (N.x - 11);
    return { M, N, qLeft, qRight, Q: { x: z, y: (qLeft + qRight) / 2 } };
  }, [pHeight, z]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(ratio, ratio);
      const w = rect.width, h = rect.height;
      const sx = (w - 56) / 11;
      const sy = (h - 62) / 11;
      const X = (x: number) => 28 + x * sx;
      const Y = (y: number) => h - 32 - (y + 3.1) * sy;
      const point = (x: number, y: number, label: string, color = "#173638") => {
        ctx.fillStyle = color; ctx.beginPath(); ctx.arc(X(x), Y(y), 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.font = "12px Arial"; ctx.fillText(label, X(x) + 7, Y(y) - 7);
      };
      const line = (a: {x:number;y:number}, b: {x:number;y:number}, color: string, width = 1.2) => {
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(X(a.x), Y(a.y)); ctx.lineTo(X(b.x), Y(b.y)); ctx.stroke();
      };
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#f8f8f2"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#7ca59d"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(X(3.5), Y(0), 3.5 * sx, 3.5 * sy, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#9caaa7";
      ctx.beginPath(); ctx.ellipse(X(7), Y(0), 4 * sx, 4 * sy, 0, 0, Math.PI * 2); ctx.stroke();
      line({x:0,y:0},{x:11,y:0},"#1c292b",1.6);
      line({x:z,y:-3.3},{x:z,y:Math.min(8.2, geometry.Q.y + .5)},"#d5a72e",2.1);
      line({x:7,y:0},{x:z,y:pHeight},"#6c817e");
      line({x:3,y:0},{x:z,y:pHeight},"#6c817e");
      line({x:0,y:0},geometry.Q,"#174f4b",1.6);
      line({x:11,y:0},geometry.Q,"#174f4b",1.6);
      [0,3,7,11].forEach((x, i) => point(x,0,["A","B","C","D"][i]));
      point(z,0,"Z","#b47e00"); point(z,pHeight,"P","#b47e00");
      point(geometry.M.x,geometry.M.y,"M"); point(geometry.N.x,geometry.N.y,"N");
      point(geometry.Q.x,geometry.Q.y,"Q","#b47e00");
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [geometry, pHeight, z]);

  const powerLeft = z * (7 - z);
  const powerRight = (z - 3) * (11 - z);
  return <div className="lab geometry-lab"><div className="lab-heading"><div><p className="eyebrow">Laboratoire de géométrie</p><h3>Déplacer P et observer l’invariant</h3></div><span>construction dynamique</span></div><canvas ref={canvasRef} aria-label="Figure dynamique des deux cercles et du point P"/><label className="slider-label"><span>Position de P sur (XY)</span><input type="range" min="0.9" max="3" step="0.05" value={pHeight} onChange={(event) => setPHeight(Number(event.target.value))}/><b>{decimalFr(pHeight, 2)}</b></label><div className="meter-grid"><div><span>puissance à gauche</span><b>{decimalFr(powerLeft, 3)}</b><small>ZA · ZC</small></div><div><span>puissance à droite</span><b>{decimalFr(powerRight, 3)}</b><small>ZB · ZD</small></div><div><span>Q obtenu par (AM)</span><b>{decimalFr(geometry.qLeft, 3)}</b><small>mesure algébrique</small></div><div><span>Q obtenu par (DN)</span><b>{decimalFr(geometry.qRight, 3)}</b><small>mesure algébrique</small></div></div></div>;
}

function InequalityLab() {
  const [u, setU] = useState(0.65);
  const [v, setV] = useState(-0.25);
  const x = Math.exp(u), y = Math.exp(v), z = Math.exp(-u - v);
  const s = x*x/(y+z) + y*y/(z+x) + z*z/(x+y);
  return <div className="lab inequality-lab"><div className="lab-heading"><div><p className="eyebrow">Laboratoire d’inégalité</p><h3>Explorer la contrainte xyz = 1</h3></div><span>paramétrage par exponentielles</span></div><div className="slider-pair"><label><span>u</span><input type="range" min="-1.2" max="1.2" step="0.02" value={u} onChange={(event) => setU(Number(event.target.value))}/><b>{decimalFr(u, 2)}</b></label><label><span>v</span><input type="range" min="-1.2" max="1.2" step="0.02" value={v} onChange={(event) => setV(Number(event.target.value))}/><b>{decimalFr(v, 2)}</b></label></div><p className="coordinate-line"><Tex>{String.raw`x=e^u,\ y=e^v,\ z=e^{-u-v}`}</Tex> &nbsp; entraîne automatiquement &nbsp; <Tex>{String.raw`xyz=1`}</Tex></p><div className="value-grid"><div><span>x</span><b>{decimalFr(x, 3)}</b></div><div><span>y</span><b>{decimalFr(y, 3)}</b></div><div><span>z</span><b>{decimalFr(z, 3)}</b></div></div><div className="inequality-meter"><span style={{ width: `${Math.min(100, (1.5 / s) * 100)}%` }} /><b>Σ x²/(y+z) = {decimalFr(s, 4)}</b><small>borne inférieure : 1,5000</small></div><button className="lab-action" onClick={() => { setU(0); setV(0); }}>Aller au cas d’égalité →</button></div>;
}

function ProblemLab({ id }: { id: string }) {
  if (id === "subsets") return <PigeonholeFigure />;
  if (id === "function") return <FunctionLab />;
  if (id === "modulus") return <ModulusLab />;
  if (id === "geometry") return <GeometryLab />;
  return <InequalityLab />;
}

function LearnArticle({ problem, activeExplanation, onOpen }: { problem: Problem; activeExplanation: string | null; onOpen: (id: string) => void }) {
  const highlight = (id: string, children: ReactNode) => <Hotspot id={id} active={activeExplanation === id} onOpen={onOpen}>{children}</Hotspot>;
  let article: ReactNode;
  if (problem.id === "subsets") article = <>
    <p>Considérons tous les {highlight("subset", "sous-ensembles non vides")} de l’ensemble donné. Un ensemble de dix éléments possède {highlight("exponential", "1 024 sous-ensembles")} ; en excluant l’ensemble vide, il en reste <Tex>{String.raw`2^{10}-1=1023`}</Tex>.</p>
    <p>À chaque sous-ensemble, associons la somme de ses éléments. Les dix plus grands entiers distincts à deux chiffres sont <Tex>{String.raw`90,91,\ldots,99`}</Tex> ; la somme de tous les entiers choisis est donc au plus</p><Tex display>{String.raw`90+91+\cdots+99=945.`}</Tex>
    <p>La somme des éléments d’un sous-ensemble non vide appartient donc à <Tex>{String.raw`\{1,2,\ldots,945\}`}</Tex>. Ainsi, <Tex>{String.raw`1023`}</Tex> sous-ensembles sont répartis entre au plus <Tex>{String.raw`945`}</Tex> sommes possibles. Le {highlight("pigeonhole", "principe des tiroirs")} donne deux sous-ensembles distincts <Tex>{String.raw`A`}</Tex> et <Tex>{String.raw`B`}</Tex> de même somme.</p>
    <p>Ces deux sous-ensembles ne sont pas nécessairement disjoints. Soustrayons aux deux membres la somme des éléments de <Tex>{String.raw`A\cap B`}</Tex> : c’est {highlight("cancellation", "retirer leur intersection")}. Les sous-ensembles <Tex>{String.raw`A\setminus B`}</Tex> et <Tex>{String.raw`B\setminus A`}</Tex> sont alors disjoints, non vides et de même somme.</p>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Comparer le nombre d’objets au nombre de valeurs possibles d’une quantité entière : s’il y a plus d’objets, deux d’entre eux donnent la même valeur.</span></div>
  </>;
  else if (problem.id === "function") article = <>
    <p>Dans cette {highlight("functional", "équation fonctionnelle")}, l’inconnue est la fonction <Tex>{String.raw`f`}</Tex> tout entière. Notons <Tex>{String.raw`P(x,y)`}</Tex> l’équation obtenue pour les entiers <Tex>{String.raw`x`}</Tex> et <Tex>{String.raw`y`}</Tex>.</p>
    <p>D’abord, <Tex>{String.raw`P(0,0)`}</Tex> donne <Tex>{String.raw`f(0)^2=2f(0)`}</Tex>, donc <Tex>{String.raw`f(0)\in\{0,2\}`}</Tex>. Choisissons ensuite <Tex>{String.raw`y=-x`}</Tex> pour {highlight("substitutions", "annuler la somme")} :</p><Tex display>{String.raw`f(0)^2=2f(x^2).`}</Tex>
    <p>Enfin, <Tex>{String.raw`P(x,0)`}</Tex> relie une entrée quelconque à l’entrée carrée déjà maîtrisée :</p><Tex display>{String.raw`f(x)^2=f(x^2)+f(0).`}</Tex>
    <p>Si <Tex>{String.raw`f(0)=0`}</Tex>, ces relations donnent <Tex>{String.raw`f\equiv0`}</Tex>. Si <Tex>{String.raw`f(0)=2`}</Tex>, tout carré parfait a pour image <Tex>{String.raw`2`}</Tex> et <Tex>{String.raw`|f(x)|=2`}</Tex> pour tout entier <Tex>{String.raw`x`}</Tex>. Dans <Tex>{String.raw`f(x+y)^2`}</Tex>, {highlight("signblind", "le signe est perdu")}.</p>
    <p>Une {highlight("converse", "vérification finale")} confirme que tous ces choix de signes conviennent : les deux membres de l’équation valent toujours <Tex>{String.raw`4`}</Tex>.</p>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Passer d’une valeur particulière à une famille structurée d’entrées, puis à une entrée entièrement quelconque.</span></div>
  </>;
  else if (problem.id === "modulus") article = <>
    <p>Pour les trois paires déjà contenues dans <Tex>{String.raw`\{2,5,13\}`}</Tex>, on a <Tex>{String.raw`2\cdot5-1=9`}</Tex>, <Tex>{String.raw`2\cdot13-1=25`}</Tex> et <Tex>{String.raw`5\cdot13-1=64`}</Tex> : ce sont des carrés parfaits. Supposons que la paire demandée n’existe pas. Alors <Tex>{String.raw`2d-1`}</Tex>, <Tex>{String.raw`5d-1`}</Tex> et <Tex>{String.raw`13d-1`}</Tex> sont eux aussi des carrés parfaits. C’est le point de départ du {highlight("contradiction", "raisonnement par l’absurde")}.</p>
    <p>Les {highlight("residues", "restes des carrés")} modulo quatre sont seulement <Tex>{String.raw`0,1`}</Tex>. Si <Tex>{String.raw`d`}</Tex> est pair, alors <Tex>{String.raw`2d-1\equiv3\ [4]`}</Tex>, impossible. Si <Tex>{String.raw`d\equiv3\ [4]`}</Tex>, alors <Tex>{String.raw`5d-1\equiv2\ [4]`}</Tex>, encore impossible. Donc <Tex>{String.raw`d=4k+1`}</Tex>.</p>
    <p>Écrivons <Tex>{String.raw`5d-1=u^2`}</Tex> et <Tex>{String.raw`13d-1=v^2`}</Tex>. Les deux membres de droite sont divisibles par quatre ; <Tex>{String.raw`u,v`}</Tex> sont donc pairs. Il reste à {highlight("divide", "diviser par quatre")} :</p><Tex display>{String.raw`\begin{aligned}(u/2)^2&=5k+1,\\(v/2)^2&=13k+3.\end{aligned}`}</Tex>
    <p>En soustrayant, <Tex>{String.raw`(v/2)^2-(u/2)^2=8k+2\equiv2\ [4]`}</Tex>. Or la différence de deux restes pris dans <Tex>{String.raw`\{0,1\}`}</Tex> ne peut jamais être congrue à <Tex>{String.raw`2`}</Tex> modulo quatre. Contradiction.</p>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Pour des carrés parfaits, choisir un modulo où peu de restes sont possibles ; si une classe subsiste, exploiter la divisibilité forcée puis recommencer.</span></div>
  </>;
  else if (problem.id === "geometry") article = <>
    <p>Les deux cercles se coupent en <Tex>{String.raw`X`}</Tex> et <Tex>{String.raw`Y`}</Tex> ; leur corde commune <Tex>{String.raw`(XY)`}</Tex> est donc leur {highlight("radical", "axe radical")}. Comme <Tex>{String.raw`Z\in(XY)`}</Tex>, les puissances de <Tex>{String.raw`Z`}</Tex> par rapport aux deux cercles sont égales :</p><Tex display>{String.raw`\begin{aligned}\overline{ZA}\cdot\overline{ZC}&=\overline{ZX}\cdot\overline{ZY}\\&=\overline{ZB}\cdot\overline{ZD}.\end{aligned}`}</Tex>
    <p>Posons <Tex>{String.raw`Q=(DN)\cap(XY)`}</Tex> et <Tex>{String.raw`Q'=(AM)\cap(XY)`}</Tex>. Il suffit de montrer <Tex>{String.raw`Q=Q'`}</Tex>. Les {highlight("diameter", "cercles de diamètres")} donnent <Tex>{String.raw`(DN)\perp(BP)`}</Tex> et <Tex>{String.raw`(AM)\perp(CP)`}</Tex>. Par ailleurs, la droite des centres est <Tex>{String.raw`(AD)`}</Tex>, donc <Tex>{String.raw`(XY)\perp(AD)`}</Tex>.</p>
    <p>Ces perpendicularités produisent des {highlight("similarity", "triangles rectangles semblables")} :</p><Tex display>{String.raw`\begin{aligned}\triangle QDZ&\sim\triangle BPZ,\\\triangle Q'AZ&\sim\triangle CPZ.\end{aligned}`}</Tex>
    <p>En utilisant des mesures algébriques pour que les relations restent valables quelle que soit la position de <Tex>{String.raw`P`}</Tex> sur <Tex>{String.raw`(XY)`}</Tex>, on obtient</p><Tex display>{String.raw`\begin{aligned}\overline{ZQ}&=\frac{\overline{ZB}\cdot\overline{ZD}}{\overline{ZP}},\\\overline{ZQ'}&=\frac{\overline{ZA}\cdot\overline{ZC}}{\overline{ZP}}.\end{aligned}`}</Tex>
    <p>L’égalité des puissances rend identiques ces {highlight("directed", "mesures algébriques")}. Ainsi <Tex>{String.raw`Q=Q'`}</Tex> et les droites <Tex>{String.raw`(AM),(DN),(XY)`}</Tex> sont concourantes.</p>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Deux cercles sécants suggèrent l’égalité des puissances ; des triangles semblables peuvent convertir ce produit en position d’un point d’intersection.</span></div>
  </>;
  else article = <>
    <p>La condition <Tex>{String.raw`abc=1`}</Tex> et les puissances au dénominateur suggèrent de {highlight("reciprocal", "passer aux inverses")} : <Tex>{String.raw`x=1/a,y=1/b,z=1/c`}</Tex>. Alors <Tex>{String.raw`xyz=1`}</Tex>, et un terme devient</p><Tex display>{String.raw`\frac1{a^3(b+c)}=\frac{x^2}{y+z}.`}</Tex>
    <p>Tout le membre de gauche se transforme en</p><Tex display>{String.raw`\begin{aligned}S={}&\frac{x^2}{y+z}+\frac{y^2}{z+x}\\&+\frac{z^2}{x+y}.\end{aligned}`}</Tex>
    <p>Les numérateurs carrés font apparaître {highlight("engel", "Cauchy–Schwarz fractionnaire")} :</p><Tex display>{String.raw`\begin{aligned}S&\ge\frac{(x+y+z)^2}{(y+z)+(z+x)+(x+y)}\\&=\frac{x+y+z}{2}.\end{aligned}`}</Tex>
    <p>Comme <Tex>{String.raw`xyz=1`}</Tex>, l’{highlight("amgm", "inégalité arithmético-géométrique")} donne <Tex>{String.raw`x+y+z\ge3`}</Tex>. Donc <Tex>{String.raw`S\ge3/2`}</Tex>. Les {highlight("equality", "cas d’égalité")} imposent <Tex>{String.raw`x=y=z=1`}</Tex>, soit <Tex>{String.raw`a=b=c=1`}</Tex>.</p>
    <div className="proof-close"><b>Réflexe à transférer</b><span>Un changement de variables est utile lorsqu’il fait apparaître l’outil suivant ; ici, les inverses fabriquent les numérateurs carrés attendus par Cauchy–Schwarz.</span></div>
  </>;

  return <div className="discover-layout"><article className="proof-article"><p className="eyebrow">Solution complète</p><h2>{problem.title}</h2><p className="highlight-help">Touchez un passage surligné <span aria-hidden="true">+</span> pour ouvrir son explication.</p>{article}</article><ProblemLab id={problem.id}/></div>;
}

function RecapView({ problem }: { problem: Problem }) {
  return (
    <section className="recap-view">
      <div className="section-heading">
        <div><p className="eyebrow">Récapitulatif</p><h2>Questions de compréhension</h2></div>
      </div>
      <p className="recap-instruction">Réponds oralement ou par écrit, sans recopier la solution. Si une réponse reste floue, reviens seulement au passage concerné.</p>
      <ol className="recap-list">{problem.recapQuestions.map((question) => <li key={question}>{question}</li>)}</ol>
      <p className="research-note">Se rappeler activement une idée et la reconstruire produit de meilleurs apprentissages conceptuels qu’une simple relecture. <a href="https://pubmed.ncbi.nlm.nih.gov/21252317/" target="_blank" rel="noreferrer">Karpicke et Blunt, <i>Science</i>, 2011 ↗</a></p>
    </section>
  );
}

function TeachView({ problem }: { problem: Problem }) {
  return (
    <div className="stage-view teach-view">
      <div className="section-heading"><div><p className="eyebrow">Préparation</p><h2>Conseils pour ton exposé</h2></div></div>
      <p className="teaching-evidence">Expliquer clairement n’est pas une preuve absolue que tout est compris. En revanche, préparer puis expliquer une notion à quelqu’un d’autre aide à organiser les idées et améliore la compréhension différée. <a href="https://doi.org/10.1016/j.cedpsych.2014.01.001" target="_blank" rel="noreferrer">Fiorella et Mayer, 2014 ↗</a></p>
      <ol className="presentation-tips">
        <li><b>Choisis l’idée principale.</b><p>Décide ce que tes camarades doivent absolument comprendre à la fin. Supprime ce qui ne sert pas cette idée.</p></li>
        <li><b>Pense à ton auditoire.</b><p>Pars de l’énoncé, définis les notations avant de les employer et prépare un exemple ou une figure avant une étape abstraite.</p><a href="https://ocw.mit.edu/courses/18-821-project-laboratory-in-mathematics-spring-2013/365d304816fa8693cc6f80d5af887818_MIT18_821S13_presentchklst.pdf" target="_blank" rel="noreferrer">Liste de contrôle du MIT pour un exposé de mathématiques ↗</a></li>
        <li><b>Explique les raisons.</b><p>À chaque étape importante, sois capable de répondre à « pourquoi ce choix ? » et « pourquoi cette conclusion est-elle vraie ? ».</p></li>
        <li><b>Prépare le tableau.</b><p>Écris assez grand, réserve une zone aux notations importantes et décide à l’avance ce qui doit rester visible.</p><a href="https://ocw.mit.edu/courses/18-821-project-laboratory-in-mathematics-spring-2013/365d304816fa8693cc6f80d5af887818_MIT18_821S13_presentchklst.pdf" target="_blank" rel="noreferrer">Conseils du MIT sur l’usage du tableau ↗</a></li>
        <li><b>Répète une fois à voix haute.</b><p>Chronomètre-toi devant une personne si possible. Coupe ce qui te fait dépasser le temps et demande quelle étape était la moins claire.</p><a href="https://ocw.mit.edu/courses/18-904-seminar-in-topology-spring-2011/pages/instructor-insights/present-mathematics/" target="_blank" rel="noreferrer">MIT : apprendre à présenter les mathématiques par la pratique ↗</a></li>
      </ol>
      <section className="later-review"><p className="eyebrow">À revoir plus tard, si tu le souhaites</p><p>{problem.laterQuestion}</p></section>
    </div>
  );
}

function WorkflowSection({
  stage,
  open,
  onToggle,
  children,
}: {
  stage: Stage;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  const index = stageLabels.findIndex((item) => item.id === stage);
  const meta = stageLabels[index];
  const contentId = `contenu-${stage}`;

  return (
    <section id={`etape-${stage}`} className={open ? "workflow-section open" : "workflow-section"}>
      <div className="workflow-header">
        <button className="workflow-toggle" aria-expanded={open} aria-controls={contentId} onClick={onToggle}>
          <span className="workflow-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="workflow-name"><b>{meta.label}</b><small>{meta.duration} min</small></span>
          <span className="workflow-symbol" aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <SectionTimer label={meta.label} duration={meta.duration} />
      </div>
      {open && <div id={contentId} className="workflow-content">{children}</div>}
    </section>
  );
}

export default function Home() {
  const [activeProblemIndex, setActiveProblemIndex] = useState(0);
  const [openStages, setOpenStages] = useState<Stage[]>([]);
  const [activeExplanation, setActiveExplanation] = useState<string | null>(null);
  const problem = problems[activeProblemIndex];

  useEffect(() => {
    const requestedProblem = new URLSearchParams(window.location.search).get("probleme");
    const requestedIndex = problems.findIndex((item) => item.id === requestedProblem);
    if (requestedIndex < 0) return;
    const frame = window.requestAnimationFrame(() => setActiveProblemIndex(requestedIndex));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const openExplanation = (id: string) => setActiveExplanation((active) => active === id ? null : id);
  const switchProblem = (index: number) => {
    setActiveProblemIndex(index);
    setOpenStages([]);
    setActiveExplanation(null);
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("probleme", problems[index].id);
    window.history.replaceState(null, "", `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const toggleStage = (next: Stage) => {
    const isOpen = openStages.includes(next);
    setOpenStages((open) => isOpen ? open.filter((item) => item !== next) : [...open, next]);
    setActiveExplanation(null);
  };

  return <main id="top">
    <header className="site-header">
      <a className="wordmark" href="#top"><span className="mark">VSO</span><span><b>VSO Proof Lab</b><small>Un projet de CMath Burkina</small></span></a>
      <nav className="notebook-actions" aria-label="Navigation du cahier">
        <a className="day-link" href="/blog/vso-proof-lab/jour-2/">Jour 2</a>
        <a className="day-link" href="/blog/vso-proof-lab/jour-3/">Jour 3</a>
        <a className="notebook-back" href="/#blog">← Interactive Notebooks</a>
      </nav>
    </header>

    <nav className="problem-tabs" aria-label="Problèmes">
      {problems.map((item, index) => <button key={item.id} aria-current={index === activeProblemIndex ? "page" : undefined} onClick={() => switchProblem(index)}><span>{item.number}</span><b>{item.tab}</b><small>{item.contest} {item.year.split(" · ")[0]}</small></button>)}
    </nav>

    <section className="problem-masthead">
      <div><p className="eyebrow">{problem.field} · {problem.contest} {problem.year}</p><h2>{problem.title}</h2></div>
      <div className="problem-count"><span>{problem.number}</span><small>sur 05</small></div>
    </section>

    <div className={activeExplanation ? "reader-shell explanation-open" : "reader-shell"}>
      <section className="main-paper">
        <div className="workflow-list">
          <WorkflowSection key={`${problem.id}-attempt`} stage="attempt" open={openStages.includes("attempt")} onToggle={() => toggleStage("attempt")}>
            <AttemptView key={problem.id} problem={problem}/>
          </WorkflowSection>
          <WorkflowSection key={`${problem.id}-discover`} stage="discover" open={openStages.includes("discover")} onToggle={() => toggleStage("discover")}>
            <LearnArticle problem={problem} activeExplanation={activeExplanation} onOpen={openExplanation}/>
            <RecapView problem={problem}/>
          </WorkflowSection>
          <WorkflowSection key={`${problem.id}-teach`} stage="teach" open={openStages.includes("teach")} onToggle={() => toggleStage("teach")}>
            <TeachView problem={problem}/>
          </WorkflowSection>
        </div>
      </section>
      {activeExplanation && <ExplanationRail id={activeExplanation} onClose={() => setActiveExplanation(null)}/>}
    </div>

    <footer><b>Un projet de CMath Burkina</b></footer>
  </main>;
}
