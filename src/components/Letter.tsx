"use client";
import { useState } from "react";
import { siteConfig } from "@/siteConfig";

export default function Letter({contact=false}:{contact?:boolean}){
  const [state,setState]=useState("");
  const busy=state==="投递中…";
  return <form className="letter" onChange={()=>{if(!busy)setState("")}} onSubmit={async e=>{
    e.preventDefault();
    if(busy) return;
    const form=e.currentTarget;
    const values=Object.fromEntries(new FormData(form));
    setState("投递中…");
    try{
      const res=await fetch("/api/inbox",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(values),signal:AbortSignal.timeout(16000)});
      if(res.status===201){form.reset();setState("已投进 Yvdi 的私人信箱。")}
      else setState(res.status===429?"寄得太快啦，下一分钟再试。":res.status===400?"检查一下正文和邮箱吧。":"没能投递，请稍后再试。");
    }catch{setState("未确认收件，请稍后再试。")}
  }}>
    <fieldset disabled={busy}>
      <input hidden tabIndex={-1} name="website" autoComplete="off"/>
      <input aria-label="署名" name="name" maxLength={48} placeholder={contact?"你的名字":"署名（可以不写）"} required={contact}/>
      <input aria-label="回信邮箱" type="email" name="email" maxLength={254} placeholder={contact?"回信邮箱":"想收到回信？留下邮箱吧"} required={contact}/>
      <textarea aria-label="信的正文" name="body" rows={4} maxLength={1200} required placeholder="今天有件事，想偷偷告诉你……"/>
      <small>仅站长可读，保存在私人信箱。也可以<a href={"mailto:"+siteConfig.social.email}>发邮件</a>。</small>
      <button type="submit">{busy?state:"封好，投给 Yvdi"}</button>
    </fieldset>
    <p role="status">{!busy && state}</p>
  </form>
}
