"use client";import { motion } from "framer-motion";import { ArrowLeft } from "lucide-react";import Link from "next/link";
export default function AboutPage(){return(<div className="min-h-screen bg-[#FAFAFA]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/" className="flex items-center gap-2 text-gray-400 text-sm mb-8"><ArrowLeft size={16}/>Back</Link>
  <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-center space-y-6">
    <h1 className="text-3xl font-black" style={{color:"#3B82F6"}}>STUDY BUDDY</h1>
    <p className="text-gray-400">Don&apos;t just get the answer. Understand it. AI tutoring that teaches, not cheats.</p>
    <p className="text-xs text-gray-300">Built by <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a></p>
  </motion.div>
</div></div>);}
