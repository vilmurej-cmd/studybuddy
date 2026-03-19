"use client";import { motion } from "framer-motion";import { ArrowRight, BookOpen } from "lucide-react";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#FAFAFA]">
  <section className="min-h-screen flex flex-col items-center justify-center px-4">
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-center max-w-lg">
      <motion.div className="w-20 h-20 rounded-2xl blue-gradient flex items-center justify-center mx-auto mb-8" whileHover={{scale:1.05}}><BookOpen size={36} className="text-white"/></motion.div>
      <h1 className="text-5xl font-black tracking-tight mb-4" style={{color:"#3B82F6"}}>STUDY BUDDY</h1>
      <p className="text-xl text-gray-400 mb-3">Don&apos;t just get the answer.</p><p className="text-lg text-gray-500 mb-10">Understand it.</p>
      <Link href="/ask" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl blue-gradient text-white font-bold text-lg group">Ask a Question <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link>
    </motion.div>
  </section>
  <footer className="py-8 px-4 text-center"><p className="text-xs text-gray-300">A <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a> App</p></footer>
</div>);}
