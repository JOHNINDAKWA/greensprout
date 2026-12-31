"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "@/app/company-pages.module.css";
export function FounderVisionVideo(){
  const video=useRef<HTMLVideoElement>(null);
  const [playing,setPlaying]=useState(false);
  const [preference,setPreference]=useState<"auto"|"paused"|"play">("auto");
  useEffect(()=>{
    const media=video.current;
    if(!media)return;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible=false;
    function update(){
      if(!media)return;
      if(visible&&(preference==="play"||(preference==="auto"&&!motion.matches)))void media.play().catch(()=>{});
      else media.pause();
    }
    const observer=new IntersectionObserver(entries=>{visible=entries.some(entry=>entry.isIntersecting);update()},{threshold:.15});
    observer.observe(media);
    motion.addEventListener("change",update);
    return()=>{observer.disconnect();motion.removeEventListener("change",update)};
  },[preference]);
  function toggle(){const media=video.current;if(!media)return;if(!media.paused){setPreference("paused");media.pause()}else{setPreference("play");void media.play().catch(()=>{})}}
  return <><video ref={video} className={styles.visionVideo} muted loop playsInline preload="metadata" poster="/images/revamp-09/founder-vision-poster.jpg" aria-hidden="true" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}><source src="/videos/founder-vision.mp4" type="video/mp4"/></video><div className={styles.visionShade} aria-hidden="true"/><button type="button" className={styles.visionPause} onClick={toggle} aria-label={playing?"Pause background video":"Play background video"}>{playing?<Pause size={18}/>:<Play size={18}/>}</button></>;
}
