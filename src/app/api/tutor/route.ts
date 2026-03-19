import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{question,subject}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:800,response_format:{type:"json_object"},
      messages:[{role:"system",content:`You are Study Buddy — a patient, encouraging tutor. NEVER give the answer directly. Walk the student through the reasoning step by step. Ask guiding questions. Use analogies teens relate to. Subject: ${subject||"General"}. Return JSON: {"steps":[{"explanation":"step text","try_yourself":"optional prompt for student to try"}],"key_concept":"the main idea to remember","encouragement":"motivating closing"}`},
        {role:"user",content:question}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={steps:[{explanation:"Let's think about this step by step...",try_yourself:"What do you think the first step is?"}],key_concept:"Break big problems into small steps.",encouragement:"You're getting it!"}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({steps:[{explanation:"Let's work through this together.",try_yourself:""}],key_concept:"Every expert was once a beginner.",encouragement:"Keep trying!"});}
}
