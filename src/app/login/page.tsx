"use client";
import { FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, Building2, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/logo";

export default function WorkspaceLogin() {
  const [workspace, setWorkspace] = useState("");
  const [error, setError] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const code = workspace.trim().toLowerCase();
    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(code)) {
      setError("Enter the workspace name provided by your company administrator.");
      return;
    }
    window.location.assign(`https://${code}.myaccurest.com/login`);
  };
  return <main className="workspace-page"><header><Logo/><a href="/"><ArrowLeft/>Back to website</a></header><section><div className="workspace-copy"><span><ShieldCheck/> SECURE WORKSPACE ACCESS</span><h1>Continue to your company workspace.</h1><p>Each company has its own Accurest web address. Enter the workspace name supplied by your administrator.</p><div><Building2/><p><strong>Example</strong>If your address is <b>your-company.myaccurest.com</b>, enter <b>your-company</b>.</p></div></div><form onSubmit={submit}><label htmlFor="workspace">Workspace name</label><div className="workspace-input"><span>https://</span><input id="workspace" value={workspace} onChange={e=>{setWorkspace(e.target.value);setError("")}} placeholder="your-company" autoComplete="organization"/><span>.myaccurest.com</span></div>{error&&<p role="alert" className="form-error">{error}</p>}<button type="submit">Continue securely <ArrowRight/></button><small>Don&apos;t know your workspace? Contact your company administrator.</small></form></section></main>;
}
