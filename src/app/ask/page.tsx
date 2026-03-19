"use client";import { motion, AnimatePresence } from "framer-motion";import { ArrowLeft, Send } from "lucide-react";import Link from "next/link";import { useState } from "react";import { getDailyCount, incrementDaily } from "@/lib/store";
const subjects=["Math","Science","English","History","Languages","Other"];
export default function AskPage(){
  const[question,setQuestion]=useState("");const[subject,setSubject]=useState("Math");const[result,setResult]=useState<any>(null);const[loading,setLoading]=useState(false);
  const ask=async()=>{if(!question.trim()||getDailyCount()>=5)return;setLoading(true);incrementDaily();
    try{const res=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question,subject})});setResult(await res.json())}catch{}finally{setLoading(false)}};
  return(<div className="min-h-screen bg-[#FAFAFA]"><div className="max-w-lg mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-6"><Link href="/" className="flex items-center gap-2 text-gray-400 text-sm"><ArrowLeft size={16}/>Back</Link><span className="text-xs text-gray-400">{5-getDailyCount()} questions left</span></div>
    {!result&&!loading&&<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="space-y-5">
      <h1 className="text-2xl font-black" style={{color:"#3B82F6"}}>What do you need help with?</h1>
      <div className="flex flex-wrap gap-2">{subjects.map(s=>(<button key={s} onClick={()=>setSubject(s)} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${subject===s?"blue-gradient text-white":"glass"}`}>{s}</button>))}</div>
      <textarea value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Type or paste your homework question..." rows={5} className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#3B82F6] resize-none"/>
      <button onClick={ask} disabled={!question.trim()} className="w-full py-3.5 rounded-xl blue-gradient text-white font-bold text-lg disabled:opacity-30">Help Me Understand</button>
    </motion.div>}
    {loading&&<div className="flex flex-col items-center justify-center min-h-[50vh] gap-4"><motion.div animate={{rotate:360}} transition={{duration:2,repeat:Infinity,ease:"linear"}}><BookOpen size={32} style={{color:"#3B82F6"}}/></motion.div><p className="text-gray-400">Thinking through this with you...</p></div>}
    {result&&<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="space-y-4">
      <h2 className="text-xl font-black" style={{color:"#3B82F6"}}>Let&apos;s work through it</h2>
      {result.steps?.map((step:any,i:number)=>(<motion.div key={i} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.2}} className="glass p-5">
        <p className="text-xs font-bold text-gray-400 mb-2">Step {i+1}</p>
        <p className="text-sm leading-relaxed mb-2">{step.explanation}</p>
        {step.try_yourself&&<div className="bg-blue-50 rounded-lg p-3 mt-2"><p className="text-xs font-bold" style={{color:"#3B82F6"}}>Try it yourself:</p><p className="text-sm text-gray-600">{step.try_yourself}</p></div>}
      </motion.div>))}
      <div className="glass p-4" style={{borderColor:"rgba(59,130,246,0.3)"}}><p className="text-xs font-bold" style={{color:"#3B82F6"}}>Key Concept</p><p className="text-sm">{result.key_concept}</p></div>
      <div className="text-center"><p className="text-sm font-bold" style={{color:"#22C55E"}}>{result.encouragement}</p></div>
      <button onClick={()=>{setResult(null);setQuestion("")}} className="w-full py-3 rounded-xl blue-gradient text-white font-bold">Ask Another Question</button>
    </motion.div>}
  </div></div>);
}
