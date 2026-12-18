"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { campaigns } from "@/lib/demo-data";
import { DataTable, TableColumn } from "./data-table";
import { PageHeader } from "./page-header";

type PipelineLead={name:string;campaign:string;campaignId:number;updated:string;status:string;assignee:string};
const sampleLeads:PipelineLead[]=[
{name:"Olivia Rhye",campaign:"MKA",campaignId:23,updated:"Today, 10:42 AM",status:"Open",assignee:"Technicain"},
{name:"Phoenix Baker",campaign:"test",campaignId:22,updated:"Today, 10:18 AM",status:"In-Progress",assignee:"Super Admin"},
{name:"Lana Steiner",campaign:"test Clone",campaignId:16,updated:"Today, 9:54 AM",status:"Open",assignee:"test"},
{name:"Demi Wilkinson",campaign:"MKA",campaignId:23,updated:"Yesterday",status:"Converted",assignee:"Technicain"},
{name:"Candice Wu",campaign:"test",campaignId:22,updated:"Yesterday",status:"Lost",assignee:"test"},
];
const columns:TableColumn<PipelineLead>[]=[{key:"name",label:"Lead"},{key:"campaign",label:"Campaign"},{key:"status",label:"Stage"},{key:"assignee",label:"Assigned to"},{key:"updated",label:"Last activity"}];
type Stage={id:number;name:string;tag:string;color:string;description:string};
const initialStages:Stage[]=[
{id:1,name:"New Lead",tag:"Open",color:"#6857e8",description:"Newly imported or created leads."},
{id:2,name:"Contacted",tag:"In Progress",color:"#3984d6",description:"Lead has been contacted by an agent."},
{id:3,name:"Follow-up",tag:"Follow-up",color:"#d99a31",description:"A follow-up is scheduled."},
{id:4,name:"Qualified",tag:"Qualified",color:"#15956d",description:"Lead is interested and qualified."},
{id:5,name:"Converted",tag:"Won",color:"#15956d",description:"Lead has converted successfully."},
{id:6,name:"Lost",tag:"Closed",color:"#d95b65",description:"Lead is no longer progressing."},
];
export function PipelineBoard(){
const [tab,setTab]=useState<"board"|"settings">("settings");
const [filtersOpen,setFiltersOpen]=useState(false);
const [campaignFilter,setCampaignFilter]=useState("All campaigns");
const [stageFilter,setStageFilter]=useState("All stages");
const [view,setView]=useState<"board"|"list">("board");
const [stages,setStages]=useState(initialStages);
const [selectedId,setSelectedId]=useState<number|null>(null);
const [pipelineName,setPipelineName]=useState("Sales Pipeline");
const [pipelines,setPipelines]=useState(["Sales Pipeline","Inbound Leads"]);
const [notice,setNotice]=useState("");
const [draftName,setDraftName]=useState("");
const [draftTag,setDraftTag]=useState("Open");
const [draftColor,setDraftColor]=useState("#6857e8");
const [draftDescription,setDraftDescription]=useState("");
const [showCreate,setShowCreate]=useState(false);
const [showRename,setShowRename]=useState(false);
const selectedStage=stages.find(s=>s.id===selectedId)??null;
const visibleLeads=useMemo(()=>sampleLeads.filter(l=>(campaignFilter==="All campaigns"||l.campaign===campaignFilter)&&(stageFilter==="All stages"||l.status===stageFilter)),[campaignFilter,stageFilter]);
function addStage(){if(!draftName.trim()){setNotice("Enter a stage name first.");return;}const stage={id:Math.max(0,...stages.map(s=>s.id))+1,name:draftName.trim(),tag:draftTag,color:draftColor,description:draftDescription};setStages(s=>[...s,stage]);setSelectedId(stage.id);setDraftName("");setDraftDescription("");setShowCreate(false);setNotice("Stage added to this prototype.");}
function saveStage(){if(!selectedStage)return;setStages(s=>s.map(x=>x.id===selectedId?{...x,name:draftName.trim()||x.name,tag:draftTag,color:draftColor,description:draftDescription}:x));setNotice("Stage changes saved in this prototype.");}
function selectStage(s:Stage){setSelectedId(s.id);setDraftName(s.name);setDraftTag(s.tag);setDraftColor(s.color);setDraftDescription(s.description);}
function deleteStage(){if(!selectedStage)return;setStages(s=>s.filter(x=>x.id!==selectedId));setSelectedId(null);setDraftName("");setNotice("Stage deleted in this prototype.");}
function createPipeline(){const name=draftName.trim();if(!name)return;setPipelines(p=>[...p,name]);setPipelineName(name);setStages([]);setSelectedId(null);setDraftName("");setShowCreate(false);setNotice("Pipeline created in this prototype.");}
return <><PageHeader title="Dashboard" description="Manage your sales pipeline and lead progression."/>
<div className="pipeline-proto-tabs"><button className={tab==="board"?"active":""} onClick={()=>setTab("board")}>▦ Board</button><button className={tab==="settings"?"active":""} onClick={()=>setTab("settings")}>⚙ Settings</button></div>
{tab==="settings"?<><div className="pipeline-proto-heading"><div><h2>Pipeline Settings</h2><p>Stages · Tags · Transitions</p></div><div><button className="button button-outline" onClick={()=>{setDraftName("");setShowCreate(true);}}>＋ Create Pipeline</button><button className="button button-outline" onClick={()=>setTab("board")}>Open Board</button></div></div>
<div className="pipeline-proto-settings"><section className="panel pipeline-proto-stage-panel"><div className="pipeline-proto-selectbar"><label>Pipeline : <select value={pipelineName} onChange={e=>{setPipelineName(e.target.value);setSelectedId(null);setStages(e.target.value==="Sales Pipeline"?initialStages:[]);}}>{pipelines.map(p=><option key={p}>{p}</option>)}</select></label><button className="button button-outline" onClick={()=>{setDraftName(pipelineName);setShowRename(true);}}>✎ Edit Name</button></div><div className="pipeline-proto-stage-list">{stages.length?stages.map((s,i)=><button key={s.id} className={selectedId===s.id?"selected":""} onClick={()=>selectStage(s)}><i style={{background:s.color}}/><span><b>{s.name}</b><small>{s.tag}</small></span><small className="stage-order">{i+1}</small></button>):<div className="pipeline-proto-empty">No stages yet.<button onClick={()=>{setDraftName("");setDraftTag("Open");setDraftDescription("");setShowCreate(true);}}>＋ Add First Stage</button></div>}</div><button className="pipeline-proto-add-stage" onClick={()=>{setDraftName("");setDraftTag("Open");setDraftDescription("");setShowCreate(true);}}>＋ Add Stage</button></section>
<section className="panel pipeline-proto-edit-stage"><header><div><h3>{selectedStage?"Edit Stage":"Edit Stage"}</h3><p>{selectedStage?"Update stage details and behavior.":"Select a stage on the left"}</p></div><div><button className="button button-danger" disabled={!selectedStage} onClick={deleteStage}>Delete</button><button className="button button-primary" disabled={!selectedStage} onClick={saveStage}>Save</button></div></header>{selectedStage?<div className="pipeline-proto-fields"><label>Stage Name<input value={draftName} onChange={e=>setDraftName(e.target.value)}/></label><label>Tag / Status<select value={draftTag} onChange={e=>setDraftTag(e.target.value)}>{["Open","In Progress","Follow-up","Qualified","Won","Closed"].map(x=><option key={x}>{x}</option>)}</select></label><label>Stage Color<input type="color" value={draftColor} onChange={e=>setDraftColor(e.target.value)}/></label><label>Description<textarea value={draftDescription} onChange={e=>setDraftDescription(e.target.value)} rows={3}/></label><div className="pipeline-proto-info"><b>Stage transitions</b><p>Leads can move to any stage in this pipeline in the prototype.</p><div>{stages.filter(s=>s.id!==selectedId).map(s=><span key={s.id}>{s.name}</span>)}</div></div></div>:<div className="pipeline-proto-no-selection">Select a stage from the left panel to edit it.</div>}</section></div>
{showCreate&&<div className="pipeline-proto-modal-backdrop"><form className="panel pipeline-proto-modal" onSubmit={e=>{e.preventDefault();if(stages.length===0&&pipelineName!== "Sales Pipeline"&&draftName.trim()&&!showCreate)return;addStage();}}><button type="button" className="pipeline-proto-close" onClick={()=>setShowCreate(false)}>×</button><h2>Add Pipeline Stage</h2><p>Create a stage for {pipelineName}.</p><label>Stage name<input autoFocus value={draftName} onChange={e=>setDraftName(e.target.value)} placeholder="e.g. Qualified" required/></label><label>Tag<select value={draftTag} onChange={e=>setDraftTag(e.target.value)}>{["Open","In Progress","Follow-up","Qualified","Won","Closed"].map(x=><option key={x}>{x}</option>)}</select></label><label>Color<input type="color" value={draftColor} onChange={e=>setDraftColor(e.target.value)}/></label><label>Description<textarea rows={2} value={draftDescription} onChange={e=>setDraftDescription(e.target.value)}/></label><footer><button type="button" className="button button-quiet" onClick={()=>setShowCreate(false)}>Cancel</button><button className="button button-primary">Add Stage</button></footer></form></div>}
{showRename&&<div className="pipeline-proto-modal-backdrop"><form className="panel pipeline-proto-modal" onSubmit={e=>{e.preventDefault();const next=draftName.trim();if(next){setPipelines(p=>p.map(x=>x===pipelineName?next:x));setPipelineName(next);setNotice("Pipeline renamed in this prototype.");}setShowRename(false);}}><button type="button" className="pipeline-proto-close" onClick={()=>setShowRename(false)}>×</button><h2>Rename Pipeline</h2><label>Pipeline name<input value={draftName} onChange={e=>setDraftName(e.target.value)} required/></label><footer><button type="button" className="button button-quiet" onClick={()=>setShowRename(false)}>Cancel</button><button className="button button-primary">Save name</button></footer></form></div>}
</>:<><div className="pipeline-toolbar"><div className="board-controls"><button className="button button-quiet" onClick={()=>setFiltersOpen(v=>!v)}>☷ Filters</button><button className="button button-quiet" onClick={()=>setView(v=>v==="board"?"list":"board")}>{view==="board"?"Board view":"List view"} ↔</button>{(campaignFilter!=="All campaigns"||stageFilter!=="All stages")&&<button className="text-button" onClick={()=>{setCampaignFilter("All campaigns");setStageFilter("All stages");}}>Clear filters</button>}</div>{filtersOpen&&<div className="pipeline-filter-panel"><label>Campaign<select value={campaignFilter} onChange={e=>setCampaignFilter(e.target.value)}><option>All campaigns</option>{campaigns.map(c=><option key={c.id}>{c.name}</option>)}</select></label><label>Stage<select value={stageFilter} onChange={e=>setStageFilter(e.target.value)}><option>All stages</option>{["Open","In-Progress","Converted","Lost"].map(s=><option key={s}>{s}</option>)}</select></label><span>{visibleLeads.length} sample leads</span></div>}{view==="board"?<div className="pipeline-board">{["Open","In-Progress","Converted","Lost"].map(stage=>{const items=visibleLeads.filter(l=>l.status===stage);const color=stage==="Open"?"violet":stage==="Converted"?"green":stage==="Lost"?"orange":"blue";return <section className="pipeline-column" key={stage}><header><span><i className={`status-dot ${color}`}/>{stage}</span><b>{items.length}</b></header>{items.map(lead=><article className="pipeline-card" key={lead.name}><Link href={`/c/test/panel/campaigns/${lead.campaignId}/leads`}><b>{lead.name}</b></Link><span>{lead.campaign} · {lead.assignee}</span><small>Updated {lead.updated}</small><Link className="pipeline-card-action" href={`/c/test/panel/campaigns/${lead.campaignId}/leads`}>Open lead →</Link></article>)}{!items.length&&<p className="empty-state">No leads in this stage.</p>}</section>})}</div>:<DataTable columns={columns} rows={visibleLeads} searchPlaceholder="Search leads..." rowHref={{prefix:"/c/test/panel/campaigns/",key:"campaignId",suffix:"/leads"}}/>}</div></>}
{notice&&<div className="campaign-proto-notice" role="status">{notice}<button onClick={()=>setNotice("")}>×</button></div>}</>;
}
