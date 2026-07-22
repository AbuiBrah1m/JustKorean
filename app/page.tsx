// Built With Love - AbuiBrahim
"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Nav } from "@/components/Nav";
import { Waveform } from "@/components/Waveform";
import { useI18n } from "@/lib/i18n/context";
import { scenarios } from "@/lib/scenarios";
const fade={initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.25}};
export default function Landing(){const {t,locale}=useI18n();return <main><Nav/>
<section className="hero container"><div className="orb orb-one"/><motion.div initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:.8}} className="hero-copy">
<p className="eyebrow">{t.heroEyebrow}</p><h1 className="sori-mark" lang="ko">소리</h1><h2>{t.heroTitle}</h2><p className="lead">{t.heroBody}</p><div className="actions"><Link className="button primary" href="/learn">{t.start}</Link><a className="button ghost" href="#how">{t.discover}</a></div></motion.div>
<motion.div initial={{opacity:0,x:locale==='ar'?-35:35}} animate={{opacity:1,x:0}} transition={{delay:.2}} className="hero-console glass"><div className="live"><span/>{t.liveDemo}</div><div className="tutor-avatar">ㅅ</div><p className="korean" lang="ko">안녕하세요, 만나서 반가워요.</p><p className="muted">Annyeonghaseyo, mannaseo bangawoyo.</p><p>{t.demoTranslation}</p><Waveform active/><div className="score-mini"><b>92</b><span>{t.pronunciation}</span></div></motion.div></section>
<section id="how" className="section container"><motion.div {...fade}><p className="eyebrow">01 — {t.method}</p><h2>{t.howTitle}</h2></motion.div><div className="three-grid">{t.steps.map((s,i)=><motion.article {...fade} transition={{delay:i*.08}} className="feature glass" key={s.title}><span className="index">0{i+1}</span><h3>{s.title}</h3><p>{s.body}</p></motion.article>)}</div></section>
<section className="section container score-feature"><motion.div {...fade} className="score-visual glass"><div className="score-ring"><span>87</span></div><div className="phonemes"><i className="good">안</i><i className="good">녕</i><i className="warn">하</i><i className="bad">세</i><i className="good">요</i></div></motion.div><motion.div {...fade}><p className="eyebrow">02 — {t.signature}</p><h2>{t.scoreTitle}</h2><p className="lead">{t.scoreBody}</p></motion.div></section>
<section className="section container"><motion.div {...fade}><p className="eyebrow">03 — {t.scenarios}</p><h2>{t.scenarioTitle}</h2></motion.div><div className="scenario-grid">{scenarios.map((s,i)=><motion.article {...fade} transition={{delay:i*.04}} className="scenario-card" key={s.id}><span>{s.icon}</span><div><h3>{locale==='ar'?s.titleAr:s.titleEn}</h3><p lang="ko">{s.target}</p></div></motion.article>)}</div></section>
<footer className="container footer"><span className="logo">소리</span><p>{t.footer}</p><Link href="/learn">{t.start} →</Link></footer></main>}
