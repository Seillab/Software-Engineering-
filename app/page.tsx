"use client";
import { useState } from "react";
import { skills, teaching, teachingGroups, activities, notes, improvementPriorities, INSTRUMENT_VERSION } from "../lib/survey";
type Rating=number|null;
export default function Home(){
  const [before,setBefore]=useState<Record<string,Rating>>({});
  const [now,setNow]=useState<Record<string,Rating>>({});
  const [ratings,setRatings]=useState<Record<string,Rating>>({});
  const [selected,setSelected]=useState<string[]>([]);
  const [priorities,setPriorities]=useState<string[]>([]);
  const [comments,setComments]=useState<Record<string,string>>({});
  const [code,setCode]=useState("");
  const [status,setStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const [error,setError]=useState("");
  const totalRatings=skills.length*2+teaching.length;
  const count=Object.keys(before).length+Object.keys(now).length+Object.keys(ratings).length;
  const rating=(name:string,current:Rating|undefined,set:(value:Rating)=>void)=> (
    <div className="rating" role="group" aria-label={name}>{[1,2,3,4,5,null].map(v=>(
      <label key={v===null?"NA":v} className={current===v?"active":""}>
        <input type="radio" name={name} checked={current===v} onChange={()=>set(v)} value={v===null?"NA":v}/>
        <span>{v===null?"N/A":v}</span>
      </label>
    ))}</div>
  );
  const submit=async(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    setStatus("sending");setError("");
    try {
      const res=await fetch("/api/feedback",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code,before,now,ratings,activities:selected,comments,improvements:priorities,instrumentVersion:INSTRUMENT_VERSION})});
      const answer=await res.json() as {error?:string;received?:boolean};
      if(!res.ok)throw new Error(answer.error||"Unable to submit.");
      setStatus("sent");window.scrollTo({top:0,behavior:"smooth"});
    }catch(e){setError(e instanceof Error?e.message:"Unable to submit. Please try again.");setStatus("error");}
  };
  return <main>
    <header className="brand"><div className="seal">SE</div><div><strong>National Taipei University</strong><span>Department of Electrical Engineering · Software Engineering</span></div></header>
    <section className="hero"><div className="eyebrow">Fall 2026 / 115 學年度第 1 學期</div><h1>Help us improve<br/>Software Engineering</h1><p className="hero-zh">軟體工程課程學習成效與教學回饋</p><p>Reflect on your learning, share what helped, and shape the course for future students.</p><div className="pills"><span>8–10 minutes / 約 8–10 分鐘</span><span>No name or student ID / 無須姓名或學號</span></div></section>
    {status==="sent"?<section className="card thank"><div className="check">✓</div><h2>Thank you for your feedback.</h2><h3>謝謝您的回饋！</h3><p>Your response has been saved. Your ideas will help improve future teaching, learning and classroom interaction.</p><p>您的回饋已儲存，將有助於改善未來課程。</p><p>No further action is needed.</p></section>:<>
    <section className="card intro"><h2>Your honest feedback matters / 你的真實意見很重要</h2><p>All students are expected to submit one end-of-course feedback form. Your responses will not affect your grades. We do not ask for names, student IDs, email addresses or account information. You may skip any question. Please avoid identifying yourself or others in comments. Responses will be used for course improvement. Aggregate, de-identified summaries may also support internal teaching portfolios, academic promotion and teaching-award applications. Individual responses will not be publicly displayed; the hosting provider may retain connection logs. This is not consent to research or publication.</p><p className="zh">請所有修課學生提交一份期末課程回饋表。回饋內容不影響成績。無須填寫姓名、學號、電子郵件或帳號。每題均可略過，請勿在留言中提供可辨識自己或他人的資訊。回饋將用於課程改善；去識別化的彙整結果亦可能作為校內教學歷程、教師升等及教學獎項申請的佐證資料。個別回饋不會公開顯示；主機服務可能保留連線紀錄。本問卷並非研究或學術發表之同意書。</p></section>
    <form onSubmit={submit}>
      <div className="progress"><span>Rating questions answered / 已回答評分題</span><strong>{count} / {totalRatings}</strong><div className="bar"><i style={{width:`${count/totalRatings*100}%`}}/></div></div>
      <section className="card"><h2>Learning impact / 學習成效</h2><p>Thinking back to the start of the semester, how confident were you <strong>before</strong> taking this course, and how confident are you <strong>now</strong>?</p><p className="zh">請回想學期開始時，並評估修課前及目前對以下能力的信心。</p><div className="guide"><b>1</b> Not confident / 沒有信心 · <b>3</b> Moderately confident / 普通 · <b>5</b> Very confident / 非常有信心 · <b>N/A</b> Not applicable / 不適用</div>
        {skills.map(([k,en,zh])=><fieldset className="question" key={k}><legend>{en}<span className="zh">{zh}</span></legend><div className="paired"><div><div className="label">Before the course / 修課前</div>{rating(k+" before",before[k],v=>setBefore({...before,[k]:v}))}</div><div><div className="label">Now / 目前</div>{rating(k+" now",now[k],v=>setNow({...now,[k]:v}))}</div></div></fieldset>)}
      </section>
      <section className="card"><h2>Teaching &amp; interaction / 教學與互動</h2><p>Rate your agreement with each statement. / 請評估您對下列敘述的同意程度。</p><div className="guide"><b>1</b> Strongly disagree / 非常不同意 · <b>3</b> Neutral / 普通 · <b>5</b> Strongly agree / 非常同意 · <b>N/A</b> 不適用</div>
        {teachingGroups.map(([title,keys])=><div className="question-group" key={title}><h3>{title}</h3>{keys.map(k=>{const [,en,zh]=teaching.find(q=>q[0]===k)!;return <fieldset className="question" key={k}><legend>{en}<span className="zh">{zh}</span></legend>{rating(k,ratings[k],v=>setRatings({...ratings,[k]:v}))}</fieldset>})}</div>)}
      </section>
      <section className="card"><h2>Most helpful learning activities / 最有幫助的學習活動</h2><p>Select all that helped you learn. / 可複選。</p><div className="choices">{activities.map(([k,label])=><label key={k}><input type="checkbox" checked={selected.includes(k)} onChange={e=>setSelected(e.target.checked?[...selected,k]:selected.filter(x=>x!==k))}/>{label}</label>)}</div></section>
      <section className="card"><h2>Priorities for improvement / 優先改善項目</h2><p>Select up to three changes that would make the course better. / 最多選擇三項最需要改善之處。</p><div className="choices">{improvementPriorities.map(([k,label])=><label key={k}><input type="checkbox" checked={priorities.includes(k)} disabled={k!=="none"&&!priorities.includes(k)&&!priorities.includes("none")&&priorities.length>=3} onChange={e=>{if(!e.target.checked){setPriorities(priorities.filter(x=>x!==k));return;}if(k==="none"){setPriorities(["none"]);return;}setPriorities([...priorities.filter(x=>x!=="none"),k].slice(0,3));}}/>{label}</label>)}</div><p className="zh">{priorities.length} / 3 selected · 已選擇</p></section>
      <section className="card"><h2>Your voice / 你的想法</h2><p>Optional; written feedback is particularly helpful for improving the course. / 選填。</p>{notes.map(([k,en,zh])=><label className="note" key={k}>{en}<span className="zh">{zh}</span><textarea maxLength={1500} rows={3} value={comments[k]||""} onChange={e=>setComments({...comments,[k]:e.target.value})} placeholder="Share your thoughts / 分享你的想法"/></label>)}</section>
      <section className="card submit"><h2>Submit feedback / 送出回饋</h2><label className="note">Class survey code / 課堂問卷代碼<input type="text" name="code" maxLength={128} value={code} onChange={e=>setCode(e.target.value)} required autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="Enter the code from your instructor"/></label><p className="submit-note">Please submit once only. You may leave questions unanswered. / 請僅提交一次，個別問題可略過。</p><button type="submit" disabled={status==="sending"}>{status==="sending"?"Submitting… / 送出中":"Submit feedback / 送出回饋"}</button>{error&&<p className="error" role="alert">{error}</p>}</section>
    </form></>}
    <footer>Systems Engineering and Innovation Lab · NTPU<br/>Course improvement feedback · 課程改善回饋</footer>
  </main>;
}
