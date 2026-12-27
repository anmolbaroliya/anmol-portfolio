import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, CheckCircle2, Code2, MapPin } from "lucide-react";
import profile from "../data/profile.json";

/** Intro section with profile image and primary calls to action. */
export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <span className="status-dot" />{profile.availability.toUpperCase()}
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.05 }}>
          Engineering ideas<br />into <em>impactful</em><br />digital products.
        </motion.h1>

        <motion.p className="hero-lede" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          I&apos;m <strong>{profile.name}</strong>, a {profile.role} with {profile.experience} of experience building scalable backend systems and thoughtful web experiences.
        </motion.p>

        <div className="hero-buttons">
          <a className="button-primary" href="#work">Explore my work <ArrowUpRight size={16} /></a>
          <a className="button-quiet" href="#contact">Get in touch <ArrowDown size={15} /></a>
        </div>

        <div className="hero-meta">
          <span><MapPin size={14} />{profile.location}</span>
          <span className="meta-divider" />
          <span>Java · Spring Boot · React</span>
        </div>
      </div>

      <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.12 }}>
        <div className="portrait-frame">
          <div className="portrait-top"><span>PROFILE / 001</span><span>DEVELOPER</span></div>
          <div className="portrait-placeholder">
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <img className="portrait-photo" src={profile.profileImage} alt={`${profile.name} portrait`} onError={(event) => { event.currentTarget.style.display = "none"; }} />
            <div className="portrait-initials">AB<span>.</span></div>
            <div className="portrait-caption">FULL STACK ENGINEER<br /><small>Java · React · Cloud</small></div>
          </div>
          <div className="portrait-bottom"><span>{profile.name.toUpperCase()}</span><span>FULL STACK ENGINEER</span></div>
        </div>
        <div className="float-card float-top"><span className="float-icon"><Code2 size={16} /></span><span><b>7+ years</b><small>Building software</small></span></div>
        <div className="float-card float-bottom"><span className="float-icon green"><CheckCircle2 size={16} /></span><span><b>Quality first</b><small>Scalable by design</small></span></div>
        <div className="art-spark spark-one">✳</div>
        <div className="art-spark spark-two">✳</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span />SCROLL TO EXPLORE</a>
    </section>
  );
}
