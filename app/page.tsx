"use client";

import { useState } from "react";
import {
  Activity, ArrowDownToLine, ArrowRight, Check, CloudOff, Code2, ExternalLink,
  Gauge, Languages, Laptop, Network, PackageCheck, RefreshCw, ShieldCheck,
  Signal, Terminal, Wifi, WifiOff,
} from "lucide-react";

const COPY = {
  en: {
    nav: ["Workflows", "Why it matters", "Download"], language: "Français",
    eyebrow: "Private, local network analysis",
    hero: "See what your data bundle actually pays for.",
    heroText: "Separate useful traffic from protocol overhead, retransmissions, and outages—without inspecting or storing your content.",
    download: "Download NetMonitor", how: "See how it works",
    trust: "Free · Open source · Windows, Ubuntu & Fedora",
    workflowKicker: "One capture, four answers", workflowTitle: "Make every megabyte explain itself.",
    workflowText: "NetMonitor turns low-level traffic into answers that make sense to anyone using a scarce or unreliable data bundle.",
    cards: [
      ["Measure the real bundle cost", "See payload, protocol control, and retransmission bytes side by side."],
      ["Catch costly retransmissions", "Identify bytes sent again because the connection did not deliver them."],
      ["Separate ISP from internet latency", "Know whether the slow part is the local access network or the wider internet."],
      ["Mark every new bundle", "Create a clean checkpoint, then compare measured use with the operator balance."],
    ],
    useful: "Useful", control: "Control", retries: "Retries", traffic: "of traffic",
    gateway: "ISP gateway", internet: "Internet", stable: "Stable", degraded: "Degraded",
    bundleMarked: "New bundle marked", measured: "Measured use", left: "left",
    compareKicker: "Before / after", compareTitle: "From “my bundle disappeared” to a measurable answer.",
    compareText: "An operator balance tells you what is gone. NetMonitor shows where it went—and where bad connectivity made you pay twice.",
    benefits: ["No payload content is stored", "Capture stays on your computer", "Export clean CSV and JSON evidence"],
    before: "BEFORE", operator: "Operator balance", gone: "690 MB gone. No explanation.",
    withProduct: "WITH NETMONITOR", usefulData: "Useful data", controlTraffic: "Control traffic",
    retransmissions: "Retransmissions", measuredTotal: "Measured total", delta: "4.6 MB operator delta",
    free: "Free to use", startTitle: "Start measuring in two minutes.",
    startText: "No account, subscription, or cloud service. Download the installer for your system and keep every capture local.",
    windows: "Windows 10 / 11 · x64", ubuntu: "Ubuntu / Debian · amd64 · .deb", fedora: "Fedora · x86_64 · .rpm", drive: "Open installer folder",
    npcapTitle: "Windows prerequisite: install Npcap first",
    npcapText: "Packet capture requires the Npcap driver, which is not included in the fastNet installer. Install Npcap as administrator, leave WinPcap compatibility mode disabled, then install fastNet.",
    npcapAction: "Download Npcap from the official website",
    npcapOrder: ["Download and install Npcap", "Run the fastNet Windows installer", "Choose Wi-Fi or Ethernet and start capture"],
    linuxTitle: "Linux: prepare packet-capture permissions first",
    linuxText: "Install libpcap and the setcap utility before installing fastNet. This lets the package grant only the network-capture capabilities required by the application.",
    ubuntuTitle: "Ubuntu / Debian (.deb)",
    ubuntuSteps: ["Open a terminal in the folder containing the downloaded .deb file.", "Install the capture prerequisites.", "Install the local package and let APT resolve its dependencies.", "Verify the capture capabilities, then launch fastNet."],
    fedoraTitle: "Fedora (.rpm)",
    fedoraSteps: ["Open a terminal in the folder containing the downloaded .rpm file.", "Install the capture prerequisites.", "Install the local RPM package.", "Verify the capture capabilities, then launch fastNet."],
    capabilityNote: "If getcap returns no capabilities, run the repair command once, then launch fastNet again.",
    downloadAfter: "After completing the instructions above, open the installer folder:",
    gettingStarted: "GETTING STARTED", threeSteps: "Three steps. No account.",
    steps: [["Install NetMonitor", "Open the signed installer for your system."], ["Select an interface", "Choose Wi-Fi, Ethernet, or mobile tethering."], ["Mark your bundle", "Enter its size and start the local capture."]],
    promises: [["Always free", "No subscription or usage limit"], ["Private by design", "Headers and byte counts only"], ["Open evidence", "Export CSV and JSON"]],
    footer: "Understand the true cost of connectivity.", source: "Open source",
    live: "LIVE CAPTURE", remaining: "GB remaining", bundleUsage: "Bundle usage",
  },
  fr: {
    nav: ["Fonctions", "Pourquoi", "Télécharger"], language: "English",
    eyebrow: "Analyse réseau privée et locale",
    hero: "Découvrez ce que votre forfait data paie réellement.",
    heroText: "Séparez le trafic utile des surcoûts du protocole, des retransmissions et des coupures—sans inspecter ni stocker vos contenus.",
    download: "Télécharger NetMonitor", how: "Voir comment ça marche",
    trust: "Gratuit · Open source · Windows, Ubuntu & Fedora",
    workflowKicker: "Une capture, quatre réponses", workflowTitle: "Chaque mégaoctet devient explicable.",
    workflowText: "NetMonitor transforme le trafic réseau bas niveau en réponses claires pour toute personne utilisant un forfait limité ou une connexion instable.",
    cards: [
      ["Mesurez le coût réel du forfait", "Comparez les données utiles, les contrôles du protocole et les retransmissions."],
      ["Repérez les retransmissions coûteuses", "Identifiez les octets renvoyés parce que la connexion ne les a pas correctement livrés."],
      ["Séparez la latence FAI de la latence Internet", "Identifiez si le ralentissement vient du réseau d’accès local ou d’Internet."],
      ["Marquez chaque nouveau forfait", "Créez un point de départ clair puis comparez la mesure au solde de l’opérateur."],
    ],
    useful: "Utile", control: "Contrôle", retries: "Renvois", traffic: "du trafic",
    gateway: "Passerelle FAI", internet: "Internet", stable: "Stable", degraded: "Dégradé",
    bundleMarked: "Nouveau forfait marqué", measured: "Utilisation mesurée", left: "restants",
    compareKicker: "Avant / après", compareTitle: "De « mon forfait a disparu » à une réponse mesurable.",
    compareText: "Le solde opérateur indique ce qui a disparu. NetMonitor montre où les données sont parties—et quand une mauvaise connexion vous a fait payer deux fois.",
    benefits: ["Aucun contenu utile n’est stocké", "La capture reste sur votre ordinateur", "Exportez des preuves CSV et JSON propres"],
    before: "AVANT", operator: "Solde opérateur", gone: "690 Mo consommés. Aucune explication.",
    withProduct: "AVEC NETMONITOR", usefulData: "Données utiles", controlTraffic: "Trafic de contrôle",
    retransmissions: "Retransmissions", measuredTotal: "Total mesuré", delta: "Écart opérateur de 4,6 Mo",
    free: "Utilisation gratuite", startTitle: "Commencez à mesurer en deux minutes.",
    startText: "Sans compte, abonnement ni service cloud. Téléchargez l’installateur adapté et conservez chaque capture en local.",
    windows: "Windows 10 / 11 · x64", ubuntu: "Ubuntu / Debian · amd64 · .deb", fedora: "Fedora · x86_64 · .rpm", drive: "Ouvrir le dossier des installateurs",
    npcapTitle: "Prérequis Windows : installez d’abord Npcap",
    npcapText: "La capture des paquets nécessite le pilote Npcap, qui n’est pas inclus dans l’installateur fastNet. Installez Npcap en tant qu’administrateur, laissez le mode de compatibilité WinPcap désactivé, puis installez fastNet.",
    npcapAction: "Télécharger Npcap depuis le site officiel",
    npcapOrder: ["Téléchargez et installez Npcap", "Lancez l’installateur Windows fastNet", "Choisissez le Wi-Fi ou Ethernet et démarrez la capture"],
    linuxTitle: "Linux : préparez d’abord les permissions de capture",
    linuxText: "Installez libpcap et l’utilitaire setcap avant fastNet. Le paquet pourra ainsi accorder uniquement les capacités réseau nécessaires à la capture.",
    ubuntuTitle: "Ubuntu / Debian (.deb)",
    ubuntuSteps: ["Ouvrez un terminal dans le dossier contenant le fichier .deb téléchargé.", "Installez les prérequis de capture.", "Installez le paquet local et laissez APT résoudre ses dépendances.", "Vérifiez les capacités de capture, puis lancez fastNet."],
    fedoraTitle: "Fedora (.rpm)",
    fedoraSteps: ["Ouvrez un terminal dans le dossier contenant le fichier .rpm téléchargé.", "Installez les prérequis de capture.", "Installez le paquet RPM local.", "Vérifiez les capacités de capture, puis lancez fastNet."],
    capabilityNote: "Si getcap ne retourne aucune capacité, exécutez une fois la commande de réparation, puis relancez fastNet.",
    downloadAfter: "Après avoir suivi les instructions ci-dessus, ouvrez le dossier des installateurs :",
    gettingStarted: "PRISE EN MAIN", threeSteps: "Trois étapes. Aucun compte.",
    steps: [["Installez NetMonitor", "Ouvrez l’installateur signé adapté à votre système."], ["Choisissez une interface", "Sélectionnez le Wi-Fi, Ethernet ou le partage mobile."], ["Marquez votre forfait", "Saisissez sa taille puis démarrez la capture locale."]],
    promises: [["Toujours gratuit", "Sans abonnement ni limite d’utilisation"], ["Privé par conception", "Uniquement les en-têtes et volumes"], ["Preuves ouvertes", "Export CSV et JSON"]],
    footer: "Comprenez le véritable coût de la connectivité.", source: "Open source",
    live: "CAPTURE EN DIRECT", remaining: "Go restants", bundleUsage: "Utilisation du forfait",
  },
};

const DRIVE_URL = "https://drive.google.com/drive/folders/12yP6zjTBgz4nLGzTr0gDq_YHnRzjQw5D?usp=sharing";
const NPCAP_URL = "https://npcap.com/#download";
const downloads = [
  { name: "Windows", icon: Laptop, detail: "windows" as const },
  { name: "Ubuntu", icon: Terminal, detail: "ubuntu" as const },
  { name: "Fedora", icon: Terminal, detail: "fedora" as const },
];

export default function Home() {
  const [locale, setLocale] = useState<"en" | "fr">("en");
  const c = COPY[locale];
  return <main lang={locale}>
    <header className="site-header shell">
      <a className="brand" href="#top" aria-label="NetMonitor"><span className="brand-mark"><Wifi size={16}/></span>NetMonitor</a>
      <nav aria-label={locale === "fr" ? "Navigation principale" : "Main navigation"}>
        <a href="#workflows">{c.nav[0]}</a><a href="#compare">{c.nav[1]}</a>
        <a className="nav-download" href="#downloads">{c.nav[2]} <ArrowDownToLine size={14}/></a>
        <button className="language-switch" onClick={() => setLocale(locale === "en" ? "fr" : "en")} aria-label={`${locale === "en" ? "Afficher en français" : "Show in English"}`}><Languages size={15}/>{c.language}</button>
      </nav>
    </header>

    <section id="top" className="hero shell grid-12">
      <div className="hero-copy"><div className="eyebrow"><span/> {c.eyebrow}</div><h1>{c.hero}</h1><p>{c.heroText}</p><div className="hero-actions"><a className="button primary" href="#downloads">{c.download} <ArrowDownToLine size={17}/></a><a className="text-link" href="#workflows">{c.how} <ArrowRight size={15}/></a></div><div className="trust"><ShieldCheck size={15}/> {c.trust}</div></div>
      <DashboardPreview c={c}/>
    </section>

    <section id="workflows" className="section shell"><SectionHeading kicker={c.workflowKicker} title={c.workflowTitle} text={c.workflowText}/><div className="bento grid-12">
      <article className="bento-card usage-card"><CardTitle icon={<Gauge/>} label={c.cards[0][0]} text={c.cards[0][1]}/><div className="stacked-bar"><span style={{width:"74.3%"}}/><span style={{width:"11.9%"}}/><span style={{width:"1.8%"}}/></div><div className="legend"><span><i className="useful"/> {c.useful}<strong>743 MB</strong></span><span><i className="control"/> {c.control}<strong>119 MB</strong></span><span><i className="retry"/> {c.retries}<strong>18.4 MB</strong></span></div></article>
      <article className="bento-card retrans-card"><CardTitle icon={<RefreshCw/>} label={c.cards[1][0]} text={c.cards[1][1]}/><div className="metric-row"><strong>18.4 MB</strong><span className="metric-badge">2.1% {c.traffic}</span></div><div className="spark"><svg viewBox="0 0 360 70"><path d="M0 56L30 53 60 55 90 44 120 49 150 23 180 38 210 34 240 12 270 27 300 18 330 25 360 9"/></svg></div></article>
      <article className="bento-card latency-card"><CardTitle icon={<Signal/>} label={c.cards[2][0]} text={c.cards[2][1]}/><div className="latency-pair"><div><span>{c.gateway}</span><strong>18<small> ms</small></strong><em>{c.stable}</em></div><div><span>{c.internet}</span><strong>246<small> ms</small></strong><em className="warn">{c.degraded}</em></div></div></article>
      <article className="bento-card bundle-card"><CardTitle icon={<PackageCheck/>} label={c.cards[3][0]} text={c.cards[3][1]}/><div className="bundle-event"><span className="event-icon"><Check size={14}/></span><div><strong>{c.bundleMarked}</strong><small>{locale === "fr" ? "Aujourd’hui" : "Today"}, 08:42 · MTN Mobile</small></div><b>2.00 GB</b></div><div className="mini-progress"><span/></div><div className="progress-copy"><span>{c.measured} · 690 MB</span><strong>1.31 GB {c.left}</strong></div></article>
    </div></section>

    <section id="compare" className="compare-section"><div className="shell grid-12 compare-grid"><div className="compare-copy"><div className="section-kicker">{c.compareKicker}</div><h2>{c.compareTitle}</h2><p>{c.compareText}</p><ul>{c.benefits.map(item => <li key={item}><Check/> {item}</li>)}</ul></div><div className="compare-panels"><article className="before-panel"><div className="panel-tag"><WifiOff/> {c.before}</div><p>{c.operator}</p><strong>1.31 GB</strong><span>{c.gone}</span><div className="unknown-bar"/></article><div className="panel-arrow"><ArrowRight/></div><article className="after-panel"><div className="panel-tag"><Activity/> {c.withProduct}</div><CostLine label={c.usefulData} value="548 MB"/><CostLine label={c.controlTraffic} value="119 MB"/><CostLine label={c.retransmissions} value="18.4 MB"/><CostLine label={c.measuredTotal} value="685.4 MB" total/><small>{c.delta}</small></article></div></div></section>

    <section id="downloads" className="section shell downloads"><SectionHeading kicker={c.free} title={c.startTitle} text={c.startText}/><div className="npcap-notice"><span className="npcap-icon"><ShieldCheck/></span><div className="npcap-copy"><strong>{c.npcapTitle}</strong><p>{c.npcapText}</p><ol>{c.npcapOrder.map((step,index)=><li key={step}><b>{index+1}</b><span>{step}</span></li>)}</ol></div><a href={NPCAP_URL} target="_blank" rel="noreferrer">{c.npcapAction}<ExternalLink/></a></div><LinuxInstallGuide c={c}/><p className="download-after">{c.downloadAfter}</p><div className="download-grid grid-12">{downloads.map(({name,icon:Icon,detail})=><a className="download-card" key={name} href={DRIVE_URL} target="_blank" rel="noreferrer"><span className="os-icon"><Icon/></span><span><strong>{name}</strong><small>{c[detail]} · {c.drive}</small></span><ExternalLink className="download-icon"/></a>)}</div><div className="getting-started grid-12"><div className="start-title"><span>{c.gettingStarted}</span><h3>{c.threeSteps}</h3></div><ol>{c.steps.map((step,index)=><li key={step[0]}><b>0{index+1}</b><span><strong>{step[0]}</strong><small>{step[1]}</small></span></li>)}</ol></div><div className="pricing-strip">{c.promises.map((promise,index)=>{const Icon=[CloudOff,ShieldCheck,Network][index]; return <div key={promise[0]}><Icon/><span><strong>{promise[0]}</strong><small>{promise[1]}</small></span></div>})}</div></section>

    <footer><div className="shell"><a className="brand" href="#top"><span className="brand-mark"><Wifi size={16}/></span>NetMonitor</a><p>{c.footer}</p><div><Code2 size={18}/><span>{c.source} · © 2026 NetMonitor</span></div></div></footer>
  </main>;
}

type Copy = typeof COPY.en | typeof COPY.fr;
function CardTitle({icon,label,text}:{icon:React.ReactNode;label:string;text:string}){return <div className="card-title"><span className="card-icon">{icon}</span><div><h3>{label}</h3><p>{text}</p></div></div>}
function SectionHeading({kicker,title,text}:{kicker:string;title:string;text:string}){return <div className="section-heading grid-12"><div><div className="section-kicker">{kicker}</div><h2>{title}</h2></div><p>{text}</p></div>}
function CostLine({label,value,total=false}:{label:string;value:string;total?:boolean}){return <div className={`cost-line${total ? " total" : ""}`}><span>{label}</span><strong>{value}</strong></div>}
function LinuxInstallGuide({c}:{c:Copy}){const guides=[{title:c.ubuntuTitle,steps:c.ubuntuSteps,commands:["sudo apt update","sudo apt install libpcap0.8 libcap2-bin","sudo apt install ./fastNet-*.deb","getcap /opt/fastnet/fastNet.bin","fastnet-gui"],repair:"sudo setcap cap_net_raw,cap_net_admin=eip /opt/fastnet/fastNet.bin"},{title:c.fedoraTitle,steps:c.fedoraSteps,commands:["sudo dnf install libpcap libcap","sudo dnf install ./fastNet-*.rpm","getcap /opt/fastnet/fastNet.bin","fastnet-gui"],repair:"sudo setcap cap_net_raw,cap_net_admin=eip /opt/fastnet/fastNet.bin"}];return <div className="linux-guide"><div className="linux-guide-head"><span className="npcap-icon"><Terminal/></span><div><strong>{c.linuxTitle}</strong><p>{c.linuxText}</p></div></div><div className="linux-guide-grid">{guides.map(guide=><article key={guide.title}><h3>{guide.title}</h3><ol>{guide.steps.map((step,index)=><li key={step}><b>{index+1}</b><span>{step}</span></li>)}</ol><pre><code>{guide.commands.join("\n")}</code></pre><p>{c.capabilityNote}</p><pre className="repair"><code>{guide.repair}</code></pre></article>)}</div></div>}
function DashboardPreview({c}:{c:Copy}){return <div className="product-card" aria-label="NetMonitor"><div className="preview-head"><div><span className="status-dot"/> {c.live}</div><span>Wi-Fi · 4m 18s</span></div><div className="preview-main"><div className="usage-ring"><span className="ring-value">1.31</span><span>{c.remaining}</span></div><div className="stat-stack"><div><span>{c.usefulData}</span><strong>743 MB</strong></div><div><span>{c.controlTraffic}</span><strong>119 MB</strong></div><div><span>{c.retransmissions}</span><strong>18.4 MB</strong></div></div></div><div className="chart-wrap"><div className="chart-label"><span>{c.bundleUsage}</span><strong>34.5%</strong></div><svg viewBox="0 0 580 104" aria-label={c.bundleUsage}><path className="gridline" d="M0 24H580M0 58H580M0 92H580"/><path className="area" d="M0 94C44 91 61 85 94 83S150 68 188 73 237 56 280 60 336 42 377 47 427 30 466 37 526 20 580 16V104H0Z"/><path className="line" d="M0 94C44 91 61 85 94 83S150 68 188 73 237 56 280 60 336 42 377 47 427 30 466 37 526 20 580 16"/></svg></div></div>}
