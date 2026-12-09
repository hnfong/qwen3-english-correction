(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();var jt=Object.defineProperty,Bt=Object.defineProperties,Gt=Object.getOwnPropertyDescriptors,fe=Object.getOwnPropertySymbols,pt=Object.prototype.hasOwnProperty,gt=Object.prototype.propertyIsEnumerable,xe=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),Ht=Math.pow,Pe=(t,e,n)=>e in t?jt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,S=(t,e)=>{for(var n in e||(e={}))pt.call(e,n)&&Pe(t,n,e[n]);if(fe)for(var n of fe(e))gt.call(e,n)&&Pe(t,n,e[n]);return t},O=(t,e)=>Bt(t,Gt(e)),Be=(t,e)=>{var n={};for(var r in t)pt.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&fe)for(var r of fe(t))e.indexOf(r)<0&&gt.call(t,r)&&(n[r]=t[r]);return n},m=(t,e,n)=>Pe(t,typeof e!="symbol"?e+"":e,n),u=(t,e,n)=>new Promise((r,s)=>{var a=i=>{try{o(n.next(i))}catch(c){s(c)}},l=i=>{try{o(n.throw(i))}catch(c){s(c)}},o=i=>i.done?r(i.value):Promise.resolve(i.value).then(a,l);o((n=n.apply(t,e)).next())}),V=function(t,e){this[0]=t,this[1]=e},We=(t,e,n)=>{var r=(l,o,i,c)=>{try{var d=n[l](o),g=(o=d.value)instanceof V,y=d.done;Promise.resolve(g?o[0]:o).then(h=>g?r(l==="return"?l:"next",o[1]?{done:h.done,value:h.value}:h,i,c):i({value:h,done:y})).catch(h=>r("throw",h,i,c))}catch(h){c(h)}},s=l=>a[l]=o=>new Promise((i,c)=>r(l,o,i,c)),a={};return n=n.apply(t,e),a[xe("asyncIterator")]=()=>a,s("next"),s("throw"),s("return"),a},_t=(t,e,n)=>(e=t[xe("asyncIterator")])?e.call(t):(t=t[xe("iterator")](),e={},n=(r,s)=>(s=t[r])&&(e[r]=a=>new Promise((l,o,i)=>(a=s.call(t,a),i=a.done,Promise.resolve(a.value).then(c=>l({value:c,done:i}),o)))),n("next"),n("return"),e),wt={maxFileSize:4*1024*1024*1024-1,shardSize:2*1024*1024*1024},yt=1179993927,bt="general.alignment",Jt="split.no",vt="split.count",Yt="split.tensors.count",Vt={0:1,1:1,2:2,3:2,4:4,5:4,6:4,7:1,10:8,11:8,12:8},kt=class extends Error{},Qt=class{constructor(t){this.bytes=t,m(this,"pos",0),m(this,"view"),this.view=new DataView(t.buffer,t.byteOffset,t.byteLength)}need(t){if(this.pos+t>this.bytes.byteLength)throw new kt}u32(){this.need(4);const t=this.view.getUint32(this.pos,!0);return this.pos+=4,t}u16(){this.need(2);const t=this.view.getUint16(this.pos,!0);return this.pos+=2,t}u64(){this.need(8);const t=Number(this.view.getBigUint64(this.pos,!0));return this.pos+=8,t}skip(t){this.need(t),this.pos+=t}str(){const t=this.u64();this.need(t);const e=new TextDecoder().decode(this.bytes.subarray(this.pos,this.pos+t));return this.pos+=t,e}skipValue(t){if(t===8)this.skip(this.u64());else if(t===9){const e=this.u32(),n=this.u64();if(e===8||e===9)for(let r=0;r<n;r++)this.skipValue(e);else this.skip(n*this.typeSize(e))}else this.skip(this.typeSize(t))}slice(t){return this.bytes.slice(t,this.pos)}typeSize(t){const e=Vt[t];if(e===void 0)throw new Error(`Unknown GGUF type ${t}`);return e}},Kt=t=>{const e=new Qt(t);if(e.u32()!==yt)throw new Error("Not a GGUF file");const n=e.u32();if(n<2)throw new Error(`Unsupported GGUF version ${n}`);const r=e.u64(),s=e.u64(),a=[];let l=32,o=0,i="",c="";for(let y=0;y<s;y++){const h=e.pos,f=e.str(),E=e.u32();f===bt&&E===4?l=e.u32():f===vt&&E===2?o=e.u16():f==="general.architecture"&&E===8?i=e.str():f==="general.type"&&E===8?c=e.str():e.skipValue(E),a.push({key:f,raw:e.slice(h)})}const d=[];for(let y=0;y<r;y++){const h=e.pos,f=e.str(),E=e.u32();e.skip(E*8+4);const k=e.slice(h);d.push({name:f,raw:k,offset:e.u64()})}const g=Math.ceil(e.pos/l)*l;return{version:n,splitCount:o,arch:i,type:c,kvs:a,tensors:d,alignment:l,dataStart:g}},Mt=t=>u(void 0,null,function*(){let e=8388608;for(;;){e=Math.min(e,t.size);const n=new Uint8Array(yield t.slice(0,e).arrayBuffer());try{return Kt(n)}catch(r){if(!(r instanceof kt)||e===t.size)throw r;e*=4}}}),Xt=t=>u(void 0,null,function*(){const e=yield Mt(t);return{arch:e.arch,type:e.type,splitCount:e.splitCount,tensorNames:e.tensors.map(n=>n.name)}}),Zt=class{constructor(){m(this,"parts",[]),m(this,"length",0)}bytes(t){this.parts.push(t),this.length+=t.byteLength}num(t,e,n){const r=new Uint8Array(e);n(new DataView(r.buffer)),this.bytes(r)}u16(t){this.num(t,2,e=>e.setUint16(0,t,!0))}u32(t){this.num(t,4,e=>e.setUint32(0,t,!0))}i32(t){this.num(t,4,e=>e.setInt32(0,t,!0))}u64(t){this.num(t,8,e=>e.setBigUint64(0,BigInt(t),!0))}str(t){const e=new TextEncoder().encode(t);this.u64(e.byteLength),this.bytes(e)}finish(t){const e=Math.ceil(this.length/t)*t,n=new Uint8Array(e);let r=0;for(const s of this.parts)n.set(s,r),r+=s.byteLength;return n}},en=t=>u(void 0,null,function*(){const{maxFileSize:e,shardSize:n}=wt;if(t.size<e)return[t];const r=yield Mt(t);if(r.splitCount>1)throw new Error("A shard of a split GGUF is bigger than 4GB, please split the model into smaller shards");const{tensors:s,alignment:a,dataStart:l}=r,o=t.size-l,i=[];let c=0;s.forEach((h,f)=>{const E=f+1<s.length?s[f+1].offset:o;if(E<h.offset||f===0&&h.offset!==0)throw new Error("GGUF tensors are not stored in order");(i.length===0||E-c>n)&&(i.push([]),c=h.offset),i[i.length-1].push(h)});const d=r.kvs.find(h=>h.key===bt),g=(t.name||"model").replace(/\.gguf$/i,""),y=h=>String(h).padStart(5,"0");return i.map((h,f)=>{const E=h[0].offset,k=f+1<i.length?i[f+1][0].offset:o,_=f===0?r.kvs.filter(P=>!P.key.startsWith("split.")):d?[d]:[],p=new Zt;p.u32(yt),p.u32(r.version),p.u64(h.length),p.u64(_.length+3);for(const P of _)p.bytes(P.raw);p.str(Jt),p.u32(2),p.u16(f),p.str(vt),p.u32(2),p.u16(i.length),p.str(Yt),p.u32(5),p.i32(s.length);for(const P of h)p.bytes(P.raw),p.u64(P.offset-E);const N=p.finish(a),x=t.slice(l+E,l+k);return new File([N,x],`${g}-${y(f+1)}-of-${y(i.length)}.gguf`)})}),Nt=1,St={erro_evt:{name:"erro_evt",structName:"glue_msg_error",className:"GlueMsgError",fields:[{type:"str",name:"message",isNullable:!1}]},load_req:{name:"load_req",structName:"glue_msg_load_req",className:"GlueMsgLoadReq",fields:[{type:"arr_str",name:"model_paths",isNullable:!1},{type:"str",name:"mmproj_path",isNullable:!0},{type:"bool",name:"n_ctx_auto",isNullable:!1},{type:"bool",name:"use_mmap",isNullable:!1},{type:"bool",name:"use_mlock",isNullable:!1},{type:"int",name:"n_gpu_layers",isNullable:!1},{type:"bool",name:"token_embd_on_gpu",isNullable:!0},{type:"int",name:"rpc_mem_max",isNullable:!0},{type:"int",name:"n_ctx",isNullable:!1},{type:"int",name:"n_threads",isNullable:!1},{type:"str",name:"model_alias",isNullable:!0},{type:"int",name:"log_level",isNullable:!0},{type:"bool",name:"embeddings",isNullable:!0},{type:"bool",name:"offload_kqv",isNullable:!0},{type:"int",name:"n_batch",isNullable:!0},{type:"int",name:"n_ubatch",isNullable:!0},{type:"int",name:"n_parallel",isNullable:!0},{type:"str",name:"pooling_type",isNullable:!0},{type:"str",name:"rope_scaling_type",isNullable:!0},{type:"float",name:"rope_freq_base",isNullable:!0},{type:"float",name:"rope_freq_scale",isNullable:!0},{type:"float",name:"yarn_ext_factor",isNullable:!0},{type:"float",name:"yarn_attn_factor",isNullable:!0},{type:"float",name:"yarn_beta_fast",isNullable:!0},{type:"float",name:"yarn_beta_slow",isNullable:!0},{type:"int",name:"yarn_orig_ctx",isNullable:!0},{type:"str",name:"cache_type_k",isNullable:!0},{type:"str",name:"cache_type_v",isNullable:!0},{type:"bool",name:"kv_unified",isNullable:!0},{type:"bool",name:"flash_attn",isNullable:!0},{type:"bool",name:"swa_full",isNullable:!0},{type:"int",name:"n_ctx_checkpoints",isNullable:!0},{type:"int",name:"checkpoint_min_step",isNullable:!0},{type:"str",name:"chat_template",isNullable:!0},{type:"bool",name:"jinja",isNullable:!0},{type:"arr_str",name:"default_template_kwargs_keys",isNullable:!0},{type:"arr_str",name:"default_template_kwargs_vals",isNullable:!0},{type:"bool",name:"reasoning",isNullable:!0},{type:"int",name:"image_min_tokens",isNullable:!0},{type:"int",name:"image_max_tokens",isNullable:!0},{type:"bool",name:"warmup",isNullable:!0},{type:"bool",name:"no_kv_offload",isNullable:!0},{type:"bool",name:"mmproj_offload",isNullable:!0},{type:"bool",name:"cont_batching",isNullable:!0},{type:"int",name:"n_keep",isNullable:!0},{type:"bool",name:"ctx_shift",isNullable:!0},{type:"bool",name:"cache_idle_slots",isNullable:!0},{type:"int",name:"n_cache_reuse",isNullable:!0},{type:"arr_str",name:"lora_paths",isNullable:!0},{type:"arr_float",name:"lora_scales",isNullable:!0},{type:"bool",name:"lora_init_without_apply",isNullable:!0},{type:"str",name:"spec_draft_model",isNullable:!0},{type:"int",name:"spec_draft_ngl",isNullable:!0},{type:"int",name:"spec_draft_n_max",isNullable:!0},{type:"int",name:"spec_draft_n_min",isNullable:!0},{type:"float",name:"spec_draft_p_min",isNullable:!0},{type:"int",name:"spec_draft_threads",isNullable:!0},{type:"int",name:"spec_draft_threads_batch",isNullable:!0},{type:"str",name:"spec_type",isNullable:!0},{type:"int",name:"spec_ngram_simple_size_n",isNullable:!0},{type:"int",name:"spec_ngram_simple_size_m",isNullable:!0},{type:"int",name:"spec_ngram_simple_min_hits",isNullable:!0},{type:"int",name:"spec_ngram_mod_n_min",isNullable:!0},{type:"int",name:"spec_ngram_mod_n_max",isNullable:!0},{type:"int",name:"spec_ngram_mod_n_match",isNullable:!0},{type:"arr_str",name:"kv_overrides_keys",isNullable:!0},{type:"arr_str",name:"kv_overrides_vals",isNullable:!0},{type:"int",name:"reasoning_budget_tokens",isNullable:!0},{type:"str",name:"reasoning_budget_message",isNullable:!0},{type:"str",name:"reasoning_format",isNullable:!0},{type:"bool",name:"skip_chat_parsing",isNullable:!0},{type:"bool",name:"prefill_assistant",isNullable:!0}]},load_res:{name:"load_res",structName:"glue_msg_load_res",className:"GlueMsgLoadRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"int",name:"n_rpc_workers",isNullable:!1},{type:"int",name:"n_ctx",isNullable:!1},{type:"int",name:"n_batch",isNullable:!1},{type:"int",name:"n_ubatch",isNullable:!1},{type:"int",name:"n_vocab",isNullable:!1},{type:"int",name:"n_ctx_train",isNullable:!1},{type:"int",name:"n_embd",isNullable:!1},{type:"int",name:"n_layer",isNullable:!1},{type:"arr_str",name:"metadata_key",isNullable:!1},{type:"arr_str",name:"metadata_val",isNullable:!1},{type:"int",name:"token_bos",isNullable:!1},{type:"int",name:"token_eos",isNullable:!1},{type:"int",name:"token_eot",isNullable:!1},{type:"arr_int",name:"list_tokens_eog",isNullable:!1},{type:"bool",name:"add_bos_token",isNullable:!1},{type:"bool",name:"add_eos_token",isNullable:!1},{type:"bool",name:"has_encoder",isNullable:!1},{type:"int",name:"token_decoder_start",isNullable:!1},{type:"str",name:"media_marker",isNullable:!1},{type:"bool",name:"has_image_input",isNullable:!1},{type:"bool",name:"has_audio_input",isNullable:!1},{type:"bool",name:"has_video_input",isNullable:!1},{type:"bool",name:"has_audio_output",isNullable:!1},{type:"bool",name:"has_chat",isNullable:!1},{type:"bool",name:"has_audio_stream",isNullable:!1},{type:"bool",name:"has_live_asr",isNullable:!1},{type:"bool",name:"has_audio_duplex",isNullable:!1},{type:"int",name:"audio_input_rate",isNullable:!1},{type:"int",name:"audio_output_rate",isNullable:!1},{type:"int",name:"audio_output_channels",isNullable:!1},{type:"arr_str",name:"audio_voices",isNullable:!1}]},cmpl_req:{name:"cmpl_req",structName:"glue_msg_completion_req",className:"GlueMsgCompletionReq",fields:[{type:"bool",name:"is_chat",isNullable:!1},{type:"bool",name:"is_asr",isNullable:!1},{type:"str",name:"data_json",isNullable:!1},{type:"arr_raw",name:"files",isNullable:!1}]},cmpl_res:{name:"cmpl_res",structName:"glue_msg_completion_res",className:"GlueMsgCompletionRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},embd_req:{name:"embd_req",structName:"glue_msg_embedding_req",className:"GlueMsgEmbeddingReq",fields:[{type:"str",name:"data_json",isNullable:!1},{type:"arr_raw",name:"files",isNullable:!1}]},embd_res:{name:"embd_res",structName:"glue_msg_embedding_res",className:"GlueMsgEmbeddingRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"str",name:"message",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},rrnk_req:{name:"rrnk_req",structName:"glue_msg_rerank_req",className:"GlueMsgRerankReq",fields:[{type:"str",name:"data_json",isNullable:!1}]},rrnk_res:{name:"rrnk_res",structName:"glue_msg_rerank_res",className:"GlueMsgRerankRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},sys1_req:{name:"sys1_req",structName:"glue_msg_systemone_req",className:"GlueMsgSystemoneReq",fields:[{type:"str",name:"data_json",isNullable:!1}]},sys1_res:{name:"sys1_res",structName:"glue_msg_systemone_res",className:"GlueMsgSystemoneRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},tts__req:{name:"tts__req",structName:"glue_msg_tts_req",className:"GlueMsgTtsReq",fields:[{type:"str",name:"data_json",isNullable:!1},{type:"arr_raw",name:"files",isNullable:!1}]},tts__res:{name:"tts__res",structName:"glue_msg_tts_res",className:"GlueMsgTtsRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"str",name:"message",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},rtst_req:{name:"rtst_req",structName:"glue_msg_realtime_start_req",className:"GlueMsgRealtimeStartReq",fields:[{type:"str",name:"data_json",isNullable:!1}]},rtst_res:{name:"rtst_res",structName:"glue_msg_realtime_start_res",className:"GlueMsgRealtimeStartRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"str",name:"message",isNullable:!1},{type:"int",name:"req_id",isNullable:!1}]},rtsd_req:{name:"rtsd_req",structName:"glue_msg_realtime_send_req",className:"GlueMsgRealtimeSendReq",fields:[{type:"int",name:"req_id",isNullable:!1},{type:"str",name:"data_json",isNullable:!1}]},rtsd_res:{name:"rtsd_res",structName:"glue_msg_realtime_send_res",className:"GlueMsgRealtimeSendRes",fields:[{type:"bool",name:"success",isNullable:!1}]},gres_req:{name:"gres_req",structName:"glue_msg_get_result_req",className:"GlueMsgGetResultReq",fields:[{type:"int",name:"req_id",isNullable:!1}]},gres_res:{name:"gres_res",structName:"glue_msg_get_result_res",className:"GlueMsgGetResultRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"bool",name:"has_more",isNullable:!1},{type:"bool",name:"is_error",isNullable:!1},{type:"str",name:"data_json",isNullable:!1},{type:"raw",name:"data_raw",isNullable:!1}]},cncl_req:{name:"cncl_req",structName:"glue_msg_cancel_req",className:"GlueMsgCancelReq",fields:[{type:"int",name:"req_id",isNullable:!1}]},cncl_res:{name:"cncl_res",structName:"glue_msg_cancel_res",className:"GlueMsgCancelRes",fields:[{type:"bool",name:"success",isNullable:!1}]},slsv_req:{name:"slsv_req",structName:"glue_msg_slot_save_req",className:"GlueMsgSlotSaveReq",fields:[{type:"int",name:"id_slot",isNullable:!1}]},slsv_res:{name:"slsv_res",structName:"glue_msg_slot_save_res",className:"GlueMsgSlotSaveRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"str",name:"message",isNullable:!1},{type:"int",name:"n_tokens",isNullable:!1},{type:"raw",name:"data",isNullable:!1}]},slrs_req:{name:"slrs_req",structName:"glue_msg_slot_restore_req",className:"GlueMsgSlotRestoreReq",fields:[{type:"int",name:"id_slot",isNullable:!1},{type:"raw",name:"data",isNullable:!1}]},slrs_res:{name:"slrs_res",structName:"glue_msg_slot_restore_res",className:"GlueMsgSlotRestoreRes",fields:[{type:"bool",name:"success",isNullable:!1},{type:"str",name:"message",isNullable:!1},{type:"int",name:"n_tokens",isNullable:!1}]},tokn_req:{name:"tokn_req",structName:"glue_msg_tokenize_req",className:"GlueMsgTokenizeReq",fields:[{type:"str",name:"data_json",isNullable:!1}]},tokn_res:{name:"tokn_res",structName:"glue_msg_tokenize_res",className:"GlueMsgTokenizeRes",fields:[{type:"str",name:"data_json",isNullable:!1}]},dtkn_req:{name:"dtkn_req",structName:"glue_msg_detokenize_req",className:"GlueMsgDetokenizeReq",fields:[{type:"str",name:"data_json",isNullable:!1}]},dtkn_res:{name:"dtkn_res",structName:"glue_msg_detokenize_res",className:"GlueMsgDetokenizeRes",fields:[{type:"str",name:"data_json",isNullable:!1}]},tbop_req:{name:"tbop_req",structName:"glue_msg_test_backend_ops_req",className:"GlueMsgTestBackendOpsReq",fields:[{type:"arr_str",name:"args",isNullable:!1}]},tbop_res:{name:"tbop_res",structName:"glue_msg_test_backend_ops_res",className:"GlueMsgTestBackendOpsRes",fields:[{type:"int",name:"retcode",isNullable:!1},{type:"bool",name:"success",isNullable:!1}]}},ae=new Uint8Array([71,76,85,69]),Oe=0,tn=1,nn=2,rn=3,sn=4,an=5,ln=6,on=7,cn=8,un=9,dn=10,Et={str:sn,int:nn,float:rn,bool:tn,raw:an,arr_str:un,arr_int:on,arr_float:cn,arr_bool:ln,arr_raw:dn,null:Oe};function hn(t){let e=0;const n=new DataView(t.buffer),r=()=>{const _=n.getUint32(e,!0);return e+=4,_},s=()=>{const _=n.getInt32(e,!0);return e+=4,_},a=()=>{const _=n.getFloat32(e,!0);return e+=4,_},l=()=>r()!==0,o=_=>{const p=_??r(),N=new TextDecoder().decode(t.slice(e,e+p));return e+=p,N},i=()=>{const _=r(),p=t.slice(e,e+_);return e+=_,p},c=_=>{const p=r(),N=new Array(p);for(let x=0;x<p;x++)N[x]=_();return N},d=()=>null,g=_=>{switch(_.type){case"str":return o();case"int":return s();case"float":return a();case"bool":return l();case"raw":return i();case"arr_str":return c(o);case"arr_int":return c(s);case"arr_float":return c(a);case"arr_bool":return c(l);case"arr_raw":return c(i);case"null":return d()}},y=t[0]===ae[0]&&t[1]===ae[1]&&t[2]===ae[2]&&t[3]===ae[3];if(e+=4,!y)throw new Error("Invalid magic number");if(r()!==Nt)throw new Error("Invalid version number");const f=o(8),E=St[f];if(!E)throw new Error(`Unknown message name: ${f}`);const k={_name:f};for(const _ of E.fields){const p=r();if(p===Oe){if(!_.isNullable)throw new Error(`${f}: Expect field ${_.name} to be non-nullable`);k[_.name]=null;continue}if(p!==Et[_.type])throw new Error(`${f}: Expect field ${_.name} to have type ${_.type}`);k[_.name]=g(_)}return k}function fn(t){const e=St[t._name];if(!e)throw new Error(`Unknown message name: ${t._name}`);const n=[],r=h=>{const f=new ArrayBuffer(4);new DataView(f).setUint32(0,h,!0),n.push(new Uint8Array(f))},s=h=>{const f=new ArrayBuffer(4);new DataView(f).setInt32(0,h,!0),n.push(new Uint8Array(f))},a=h=>{const f=new ArrayBuffer(4);new DataView(f).setFloat32(0,h,!0),n.push(new Uint8Array(f))},l=h=>{r(h?1:0)},o=h=>{const f=new TextEncoder().encode(h);r(f.byteLength),n.push(f)},i=h=>{r(h.byteLength),n.push(h)},c=(h,f)=>{r(h.length);for(const E of h)f(E)};n.push(ae),r(Nt);{const h=new TextEncoder().encode(t._name);n.push(h)}for(const h of e.fields){const f=t[h.name];if(!h.isNullable&&f==null)throw new Error(`${t._name}: Expect field ${h.name} to be non-nullable`);if(f==null){r(Oe);continue}switch(r(Et[h.type]),h.type){case"str":o(f);break;case"int":s(f);break;case"float":a(f);break;case"bool":l(f);break;case"raw":i(f);break;case"arr_str":c(f,o);break;case"arr_int":c(f,s);break;case"arr_float":c(f,a);break;case"arr_bool":c(f,l);break;case"arr_raw":c(f,i);break}}const d=n.reduce((h,f)=>h+f.byteLength,0),g=new Uint8Array(d);let y=0;for(const h of n)g.set(h,y),y+=h.byteLength;return g}new TextDecoder;var Ge=/-(\d{5})-of-(\d{5})\.gguf(?:\?.*)?$/,He=t=>{const e=t.match(Ge);return e?{baseURL:t.replace(Ge,""),current:parseInt(e[1]),total:parseInt(e[2])}:{baseURL:t,current:1,total:1}},mn=t=>{t.every(n=>!!n.name)&&t.length>1&&t.sort((r,s)=>{const a=He(r.name),l=He(s.name);return a.current-l.current})},pn=t=>new Promise(e=>setTimeout(e,t)),Je=t=>typeof document>"u"?new URL(t,self.location.href).href:new URL(t,document.baseURI).href,Ye=(t,e)=>Array(Math.max(e-String(t).length+1,0)).join("0")+t,be=t=>t.reduce((e,n)=>e+n,0),pe=t=>!!t?.startsWith,At="mmproj.gguf",Ct="draft.gguf",Ve=t=>u(void 0,null,function*(){let e;try{e=yield Xt(t)}catch{return{role:"model"}}if(e.arch==="clip")return{role:"mmproj"};if(e.type==="adapter")return{role:"lora"};if(e.arch==="dflash")return{role:"draft",spec_type:"draft-dflash"};if(e.arch==="eagle3")return{role:"draft",spec_type:"draft-eagle3"};if(e.splitCount<=1){const n=new Set,r=new Set;for(const s of e.tensorNames){const a=s.match(/^blk\.(\d+)\.(nextn\.)?/);a&&(n.add(a[1]),a[2]&&r.add(a[1]))}if(r.size>0&&[...n].every(s=>r.has(s)))return{role:"draft",spec_type:"draft-mtp"}}return{role:"model"}}),gn=(t,e,...n)=>u(void 0,[t,e,...n],function*(r,s,a=[]){const l=[];let o=null,i=null;const c=[...a],d=(k,_)=>{if(i)throw new Error("More than one speculative draft model is given");i={blob:k,spec_type:_}};if(s){const k=yield Ve(s);d(s,k.role==="draft"?k.spec_type:"draft-simple")}for(const k of r){const _=yield Ve(k);if(_.role==="mmproj"){if(o)throw new Error("More than one mmproj file is given");o=k}else _.role==="lora"?c.push(k):_.role==="draft"?d(k,_.spec_type):l.push(k)}if(l.length===0)throw new Error("No model file is given");l.length===1&&l.splice(0,1,...yield en(l[0])),mn(l);const g=l.map((k,_)=>({blob:k,name:`model-${Ye(_+1,5)}-of-${Ye(l.length,5)}.gguf`})),y=o?{blob:o,name:At}:null,h=i,f=h?{blob:h.blob,name:Ct,spec_type:h.spec_type}:null,E=c.map((k,_)=>({blob:k,name:`lora-${_+1}.gguf`}));return{llm:g,mmproj:y,draft:f,loras:E,all:[...g,...y?[y]:[],...f?[{blob:f.blob,name:f.name}]:[],...E]}}),Qe=()=>(t=>u(void 0,null,function*(){try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(t)}catch{return!1}}))(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11])),_n=()=>u(void 0,null,function*(){return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,8,1,6,0,6,64,25,11,11]))}),wn=()=>u(void 0,null,function*(){return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))}),me=()=>!!WebAssembly.Suspending,Ke=()=>!!navigator.gpu,Rt=()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,0,253,15,65,0,253,15,253,128,2,11])),yn=()=>u(void 0,null,function*(){if(!(yield _n()))throw new Error("WebAssembly runtime does not support exception handling");if(!(yield wn()))throw new Error("WebAssembly runtime does not support SIMD")}),ve=()=>!!navigator.userAgent.match(/Firefox\/([0-9\.]+)(?:\s|$)/),bn=/^.*\.gguf(?:\?.*)?$/,vn=t=>bn.test(t),xt=()=>!!navigator.userAgent.match(/Version\/([0-9\._]+).*Mobile.*Safari.*/),Pt=t=>{const e=URL.createObjectURL(pe(t)?new Blob([t],{type:"text/javascript"}):t);return new Worker(e,{type:"module"})},kn=t=>(...e)=>{let n=[],r,s;return n.push(new Promise((a,l)=>{r=a,s=l})),t(...e,(a,l,o)=>{if(o){s(o);return}r([a,l]),n.push(new Promise((i,c)=>{r=i,s=c}))}),(function(){return We(this,null,function*(){let a;for(let l=0,o=!1;!o;l++)[a,o]=yield new V(n[l]),delete n[l],a!==void 0&&(yield a)})})()},he=t=>me()||t,Mn=()=>!me()||!Rt(),Xe=16,Ze={autoMinSize:2.5*1024*1024*1024,mainMemMax:3584},ke="b12637-0b51bb2",Nn=`// Start the main llama.cpp
let wllamaMalloc;
let wllamaStart;
let wllamaAction;
let wllamaExit;
let wllamaDebug;
let wllamaRpcServe;

let Module = null;
let lastStack = '';
let isAborted = false;
let hasMultithread = false;

//////////////////////////////////////////////////////////////
// UTILS
//////////////////////////////////////////////////////////////

// send message back to main thread
const msg = (data, transfer) => postMessage(data, transfer);

// Convert CPP log into JS log
const cppLogToJSLog = (line) => {
  const matched = line.match(/@@(DEBUG|INFO|WARN|ERROR)@@(.*)/);
  return !!matched
    ? {
        level: (matched[1] === 'INFO' ? 'debug' : matched[1]).toLowerCase(),
        text: matched[2],
      }
    : { level: 'log', text: line };
};

const getHeapU8 = () => {
  const buffer = Module.wasmMemory.buffer;
  return new Uint8Array(buffer);
};

// Get module config that forwards stdout/err to main thread
const getWModuleConfig = (_argMainScriptBlob, wasmModule) => {
  var pathConfig = RUN_OPTIONS.pathConfig;
  var pthreadPoolSize = RUN_OPTIONS.nbThread;
  var argMainScriptBlob = _argMainScriptBlob;

  hasMultithread = pthreadPoolSize > 1;

  msg({
    verb: 'console.debug',
    args: [
      \`Multithread enabled: \${hasMultithread}, pthreadPoolSize: \${pthreadPoolSize}\`,
    ],
  });

  if (!pathConfig['wllama.wasm']) {
    throw new Error('"wllama.wasm" is missing in pathConfig');
  }
  return {
    noInitialRun: true,
    // wasm is compiled by main thread; onSuccess needs the module to share it with pthreads
    instantiateWasm: function (imports, onSuccess) {
      WebAssembly.instantiate(wasmModule, imports)
        .then((instance) => onSuccess(instance, wasmModule))
        .catch(handleError);
      return {};
    },
    print: function (text) {
      if (arguments.length > 1)
        text = Array.prototype.slice.call(arguments).join(' ');
      msg({ verb: 'console.log', args: [text] });
    },
    printErr: function (text) {
      if (arguments.length > 1)
        text = Array.prototype.slice.call(arguments).join(' ');
      if (text.startsWith('@@STACK@@')) {
        lastStack = text.slice('@@STACK@@'.length);
        return;
      }
      const logLine = cppLogToJSLog(text);
      msg({ verb: 'console.' + logLine.level, args: [logLine.text] });
    },
    locateFile: function (filename, basePath) {
      const p = pathConfig[filename];
      const truncate = (str) =>
        str.length > 128 ? \`\${str.substr(0, 128)}...\` : str;
      if (filename.match(/wllama\\.worker\\.js/)) {
        msg({
          verb: 'console.error',
          args: [
            '"wllama.worker.js" is removed from v2.2.1. Hint: make sure to clear browser\\'s cache.',
          ],
        });
      } else {
        msg({
          verb: 'console.debug',
          args: [\`Loading "\${filename}" from "\${truncate(p)}"\`],
        });
        return p;
      }
    },
    mainScriptUrlOrBlob: hasMultithread
      ? argMainScriptBlob
      : 'throw new Error("Multithreading is not enabled")',
    pthreadPoolSize: hasMultithread ? pthreadPoolSize : 0,
    wasmMemory: hasMultithread ? getWasmMemory() : null,
    onAbort: function (reason) {
      isAborted = true;
      rpcFailAll();
      // the reason can be an Error (for example a failed wasm instantiate)
      const message = reason?.message ?? String(reason);
      msg({ verb: 'signal.abort', args: ['abort', message, lastStack, null] });
    },
    onExit: function (code) {
      isAborted = true;
      const callstack = new Error().stack.toString();
      msg({
        verb: 'signal.abort',
        args: ['abort', 'exit(' + code + ')', callstack, null],
      });
    },
  };
};

// Get the memory to be used by wasm. (Only used in multi-thread mode)
// Because we have a weird OOM issue on iOS, we need to try some values
// See: https://github.com/emscripten-core/emscripten/issues/19144
//      https://github.com/godotengine/godot/issues/70621
const getWasmMemory = () => {
  let minBytes = 128 * 1024 * 1024;
  let maxBytes = 4096 * 1024 * 1024;
  let stepBytes = 128 * 1024 * 1024;
  while (maxBytes > minBytes) {
    try {
      const wasmMemory = new WebAssembly.Memory({
        initial: minBytes / 65536,
        maximum: maxBytes / 65536,
        shared: true,
      });
      return wasmMemory;
    } catch (e) {
      maxBytes -= stepBytes;
      continue; // retry
    }
  }
  throw new Error('Cannot allocate WebAssembly.Memory');
};

//////////////////////////////////////////////////////////////
// HEAPFS PATCH
//////////////////////////////////////////////////////////////

/**
 * By default, emscripten uses memfs. The way it works is by
 * allocating new Uint8Array in javascript heap. This is not good
 * because it requires files to be copied to wasm heap each time
 * a file is read.
 *
 * HeapFS is an alternative, which resolves this problem by
 * allocating space for file directly inside wasm heap. This
 * allows us to mmap without doing any copy.
 *
 * For llama.cpp, this is great because we use MAP_SHARED
 *
 * Ref: https://github.com/ngxson/wllama/pull/39
 * Ref: https://github.com/emscripten-core/emscripten/blob/main/src/library_memfs.js
 */

const fsNameToFile = {}; // map Name => File
const fsIdToFile = {}; // map ID => File
let currFileId = 0;

// Patch and redirect memfs calls to wllama
const patchHeapFS = () => {
  const m = Module;
  // save functions
  m.MEMFS.stream_ops._read = m.MEMFS.stream_ops.read;
  m.MEMFS.stream_ops._write = m.MEMFS.stream_ops.write;
  m.MEMFS.stream_ops._llseek = m.MEMFS.stream_ops.llseek;
  m.MEMFS.stream_ops._allocate = m.MEMFS.stream_ops.allocate;
  m.MEMFS.stream_ops._mmap = m.MEMFS.stream_ops.mmap;
  m.MEMFS.stream_ops._msync = m.MEMFS.stream_ops.msync;

  const patchStream = (stream) => {
    const name = stream.node.name;
    if (fsNameToFile[name]) {
      const f = fsNameToFile[name];
      const ptr = Number(f.ptr);
      stream.node.contents = getHeapU8().subarray(ptr, ptr + f.size);
      stream.node.usedBytes = f.size;
    }
  };

  // replace "read" functions
  m.MEMFS.stream_ops.read = function (
    stream,
    buffer,
    offset,
    length,
    position
  ) {
    patchStream(stream);
    return m.MEMFS.stream_ops._read(stream, buffer, offset, length, position);
  };
  m.MEMFS.ops_table.file.stream.read = m.MEMFS.stream_ops.read;

  // replace "llseek" functions
  m.MEMFS.stream_ops.llseek = function (stream, offset, whence) {
    patchStream(stream);
    return m.MEMFS.stream_ops._llseek(stream, offset, whence);
  };
  m.MEMFS.ops_table.file.stream.llseek = m.MEMFS.stream_ops.llseek;

  // replace "mmap" functions
  m.MEMFS.stream_ops.mmap = function (stream, length, position, prot, flags) {
    patchStream(stream);
    const name = stream.node.name;
    if (fsNameToFile[name]) {
      const f = fsNameToFile[name];
      const mmapPtr = f.ptr + position;
      return {
        ptr: mmapPtr,
        allocated: false,
      };
    } else {
      return m.MEMFS.stream_ops._mmap(stream, length, position, prot, flags);
    }
  };
  m.MEMFS.ops_table.file.stream.mmap = m.MEMFS.stream_ops.mmap;

  // mount FS
  m.FS.mkdir('/models');
  m.FS.mount(m.MEMFS, { root: '.' }, '/models');
};

// Allocate a new file in wllama heapfs, returns file ID
const heapfsAlloc = (name, size, allocBuffer) => {
  if (size < 1) {
    throw new Error('File size must be bigger than 0');
  }
  const m = Module;
  // >>> 0: a wasm32 pointer above 2GB arrives as a negative number
  const ptr = allocBuffer ? m.mmapAlloc(size) >>> 0 : 0;
  const file = {
    ptr: ptr,
    size: size,
    id: currFileId++,
  };
  fsIdToFile[file.id] = file;
  fsNameToFile[name] = file;
  return file.id;
};

// Add new file to wllama heapfs, return number of written bytes
const heapfsWrite = (id, buffer, offset) => {
  if (fsIdToFile[id]) {
    const { ptr, size } = fsIdToFile[id];
    const afterWriteByte = offset + buffer.byteLength;
    if (afterWriteByte > size) {
      throw new Error(
        \`File ID \${id} write out of bound, afterWriteByte = \${afterWriteByte} while size = \${size}\`
      );
    }
    getHeapU8().set(buffer, Number(ptr) + offset);
    return buffer.byteLength;
  } else {
    throw new Error(\`File ID \${id} not found in heapfs\`);
  }
};

//////////////////////////////////////////////////////////////
// ASYNC FILE READ
//////////////////////////////////////////////////////////////

let isAwaitReading = false;
let pendingReadPromise = null;
let pendingReadResolve = null;
let pendingReadReject = null;

const _stripModelsPrefix = (path) => path.replace(/^\\/?models\\//, '');

// reads are split in chunks of READ_CHUNK at most (postMessage cannot send an ArrayBuffer bigger than 2GB).
// Each chunk is a new ArrayBuffer, garbage once copied to the heap: small chunks keep that garbage small while loading.
// llama.cpp uploads the weights to the GPU and to rpc workers in reads of 1MB, one round trip to the main thread each,
// so sequential reads get a read-ahead that grows (8 times the read, then 4 times more each time) up to READ_CHUNK; other reads (small tensors, the loader jumps between them) get only what they ask for
const READ_CHUNK = 32 * 1024 * 1024;
let readAhead = null; // { name, offset, bytes }: the rest of the last chunk
let seqName = null; // the next sequential read is name at seqNext
let seqNext = -1;
let seqWindow = 0;

// Files of the OPFS cache are read with a sync access handle, straight into the heap: no Blob, no round trip to the main thread
// (12-25x faster on Android). It is opened when needed and closed after each wasm call, so the cache can change the file in between
const opfsFiles = {}; // name -> { path (in OPFS), size, access, failed }

// returns the number of bytes read, or -1 to read the Blob instead
const opfsRead = async (name, offset, req_size, out_ptr) => {
  const f = opfsFiles[name];
  if (!f || f.failed) return -1;
  try {
    if (!f.access) {
      let dir = await navigator.storage.getDirectory();
      for (const d of f.path.slice(0, -1))
        dir = await dir.getDirectoryHandle(d);
      const handle = await dir.getFileHandle(f.path[f.path.length - 1]);
      f.access = await handle.createSyncAccessHandle({ mode: 'read-only' });
      if (f.access.getSize() !== f.size) {
        throw new Error('the file in the cache changed');
      }
      if (!f.used) {
        f.used = true;
        msg({
          verb: 'console.debug',
          args: [\`Reading \${name} with an OPFS sync access handle\`],
        });
      }
    }
    return f.access.read(getHeapU8().subarray(out_ptr, out_ptr + req_size), {
      at: offset,
    });
  } catch (err) {
    // for example: another tab has the file open, or the browser does not have sync access handles
    f.failed = true;
    msg({
      verb: 'console.warn',
      args: [
        \`Cannot read \${name} with an OPFS sync access handle, reading the Blob instead: \${err}\`,
      ],
    });
    return -1;
  }
};

const opfsCloseAll = () => {
  for (const f of Object.values(opfsFiles)) {
    if (f.access) {
      try {
        f.access.close();
      } catch {}
      f.access = null;
    }
  }
};

// Called from EM_ASYNC_JS stub in cpp/wllama-patch.cpp (path is already a JS string)
const _wllama_js_file_read = async (path, offset, req_size, out_ptr) => {
  const name = _stripModelsPrefix(path);
  const n = await opfsRead(name, offset, req_size, out_ptr);
  if (n >= 0) return n;
  let total = 0;
  while (total < req_size) {
    const pos = offset + total;
    const left = req_size - total;
    const ra = readAhead;
    if (
      ra &&
      ra.name === name &&
      pos >= ra.offset &&
      pos < ra.offset + ra.bytes.length
    ) {
      const start = pos - ra.offset;
      const n = Math.min(left, ra.bytes.length - start);
      getHeapU8().set(ra.bytes.subarray(start, start + n), out_ptr + total);
      total += n;
      seqName = name;
      seqNext = pos + n;
      continue;
    }
    const sequential = name === seqName && pos === seqNext;
    seqWindow = sequential ? Math.max(seqWindow * 4, left * 8) : 0;
    const size = Math.min(READ_CHUNK, Math.max(left, seqWindow));
    const bytes = await readFileBytes(name, pos, size);
    const n = Math.min(left, bytes.length);
    getHeapU8().set(bytes.subarray(0, n), out_ptr + total);
    total += n;
    readAhead = bytes.length > n ? { name, offset: pos, bytes } : null;
    seqName = name;
    seqNext = pos + n;
    if (n < left && bytes.length < size) break; // end of file
  }
  return total;
};

const readFileBytes = async (name, offset, req_size) => {
  pendingReadPromise = new Promise((res, rej) => {
    pendingReadResolve = res;
    pendingReadReject = rej;
  });
  isAwaitReading = true;

  postMessage({ verb: 'fs.read_req', args: [name, offset, req_size] });

  let data;
  try {
    data = await pendingReadPromise;
  } finally {
    isAwaitReading = false;
    pendingReadPromise = null; // do not keep the read buffer alive
    pendingReadResolve = null;
    pendingReadReject = null;
  }
  return new Uint8Array(data);
};

//////////////////////////////////////////////////////////////
// MAIN CODE
//////////////////////////////////////////////////////////////

const callWrapper = (name, ret, args, isAsync) => {
  const fn = Module.cwrap(
    name,
    ret,
    args,
    isAsync ? { async: true } : undefined
  );
  return async (action, req) => {
    // console.log(\`Calling \${name} with action:\`, action, 'and req:', req);
    let result;
    try {
      if (args.length === 2) {
        result = isAsync ? await fn(action, req) : fn(action, req);
      } else {
        result = fn();
      }
    } catch (ex) {
      console.error(ex);
      throw ex;
    }
    return result;
  };
};

// re-entering the wasm while a call is suspended (JSPI / asyncify) corrupts its state, so only one call runs at a time and the rest wait in the queue
let wasmCallBusy = false;
const wasmCallQueue = [];

const runWasmCall = async (callbackId, fn) => {
  if (isAborted) {
    // the wasm is dead, fail fast instead of calling into it
    msg({ callbackId, err: 'wllama has crashed, please reload the module' });
    return;
  }
  if (wasmCallBusy) {
    wasmCallQueue.push({ callbackId, fn });
    return;
  }
  wasmCallBusy = true;
  try {
    await fn();
  } finally {
    opfsCloseAll();
    wasmCallBusy = false;
    if (isAborted) {
      // do not touch the wasm again after it aborted; the main thread already rejected the queued tasks
      wasmCallQueue.length = 0;
    } else {
      const next = wasmCallQueue.shift();
      if (next) runWasmCall(next.callbackId, next.fn);
    }
  }
};

const runAction = async (data) => {
  const { args, callbackId } = data;
  const argAction = args[0];
  const argEncodedMsg = args[1];
  try {
    // >>> 0: a wasm32 pointer above 2GB arrives as a negative number
    const inputPtr = (await wllamaMalloc(argEncodedMsg.byteLength, 0)) >>> 0;
    // copy data to wasm heap
    const inputBuffer = new Uint8Array(
      getHeapU8().buffer,
      Number(inputPtr),
      argEncodedMsg.byteLength
    );
    inputBuffer.set(argEncodedMsg, 0);
    const outputPtr = (await wllamaAction(argAction, inputPtr)) >>> 0;
    if (!Number(outputPtr)) {
      msg({
        callbackId,
        err: \`Action "\${argAction}" failed, see the native log\`,
      });
      return;
    }
    // length of output buffer is written at the first 4 bytes of input buffer
    const outputLen = new Uint32Array(
      getHeapU8().buffer,
      Number(inputPtr),
      1
    )[0];
    // copy the output buffer to JS heap
    const outputBuffer = new Uint8Array(outputLen);
    const outputSrcView = new Uint8Array(
      getHeapU8().buffer,
      Number(outputPtr),
      outputLen
    );
    outputBuffer.set(outputSrcView, 0); // copy it
    msg({ callbackId, result: outputBuffer }, [outputBuffer.buffer]);
  } catch (err) {
    handleError(err);
  }
};

function handleError(err) {
  // If WASM already aborted, onAbort already sent signal.abort; skip to avoid
  // re-reporting the resulting WebAssembly.RuntimeError as a JS exception.
  if (isAborted) return;

  const message = err ? err.message || String(err) : 'Unknown error';
  const stack = err ? err.stack || String(err) : '';
  msg({
    verb: 'signal.abort',
    args: ['exception', message, stack, err],
  });
}

onmessage = async (e) => {
  if (!e.data) return;
  const { verb, args, callbackId } = e.data;

  // fs.read_res arrives while wasm is JSPI-suspended; resolve the pending promise.
  if (verb === 'fs.read_res') {
    if (pendingReadResolve) {
      pendingReadResolve(args[0]);
    }
    return;
  }

  // Guard: while awaiting a file read, reject any other incoming task.
  if (isAwaitReading) {
    if (callbackId) {
      msg({
        callbackId,
        err: 'Worker is suspended waiting for file data (JSPI)',
      });
    }
    return;
  }

  if (!callbackId) {
    msg({ verb: 'console.error', args: ['callbackId is required', e.data] });
    return;
  }

  if (verb === 'module.init') {
    const argMainScriptBlob = args[0];
    const argUseAsyncFile = args[1];
    const argWasmModule = args[2];
    const argRpc = args[3]; // { env, channels } of the rpc workers
    try {
      Module = getWModuleConfig(argMainScriptBlob, argWasmModule);
      if (argRpc) {
        rpcSetChannels(argRpc.channels);
        // ggml-rpc does its I/O in a thread per server: send the channels to the pthread workers, and add one thread per server (the exception to the pool size rule, see README-dev.md)
        const BaseWorker = self.Worker;
        self.Worker = class extends BaseWorker {
          constructor(...a) {
            super(...a);
            this.postMessage({ cmd: 'wllamaRpc', channels: argRpc.channels });
          }
        };
        if (Module.pthreadPoolSize) {
          Module.pthreadPoolSize += argRpc.channels.length;
        }
      }
      Module.preRun = () => {
        if (argUseAsyncFile) {
          Module.ENV['USE_ASYNC_FILE'] = '1';
        }
        Object.assign(Module.ENV, argRpc?.env ?? {});
      };
      Module.onRuntimeInitialized = () => {
        // async call once module is ready
        // init FS
        patchHeapFS();
        // init cwrap
        const pointer = 'number';
        // TODO: note sure why emscripten cannot bind if there is only 1 argument
        wllamaMalloc = callWrapper('wllama_malloc', pointer, [
          'number',
          pointer,
        ]);
        wllamaStart = callWrapper('wllama_start', 'string', [], true);
        wllamaAction = callWrapper(
          'wllama_action',
          pointer,
          ['string', pointer],
          true
        );
        wllamaExit = callWrapper('wllama_exit', 'string', []);
        wllamaDebug = callWrapper('wllama_debug', 'string', []);
        wllamaRpcServe = Module.cwrap(
          'wllama_rpc_serve',
          null,
          ['number', 'number'],
          { async: true }
        );
        msg({ callbackId, result: null });
      };
      wModuleInit();
    } catch (err) {
      handleError(err);
    }
    return;
  }

  if (verb === 'fs.alloc') {
    const argFilename = args[0];
    const argSize = args[1];
    const argAllocBuffer = args[2];
    if (args[3]) {
      opfsFiles[argFilename] = {
        path: args[3],
        size: argSize,
        access: null,
        failed: false,
      };
    }
    try {
      // create blank file
      const emptyBuffer = new ArrayBuffer(0);
      Module['FS_createDataFile'](
        '/models',
        argFilename,
        emptyBuffer,
        true,
        true,
        true
      );
      // alloc data on heap
      const fileId = heapfsAlloc(argFilename, argSize, argAllocBuffer);
      msg({ callbackId, result: { fileId } });
    } catch (err) {
      handleError(err);
    }
    return;
  }

  if (verb === 'fs.write') {
    const argFileId = args[0];
    const argBuffer = args[1];
    const argOffset = args[2];
    try {
      const writtenBytes = heapfsWrite(argFileId, argBuffer, argOffset);
      msg({ callbackId, result: { writtenBytes } });
    } catch (err) {
      handleError(err);
    }
    return;
  }

  // rpc worker: serve the CPU backend to the main wasm, this call never returns
  if (verb === 'rpc.serve') {
    const [port, nThreads] = args;
    msg({ callbackId, result: null });
    wllamaRpcServe(port, nThreads).catch((err) => {
      rpcFailAll();
      handleError(err);
    });
    return;
  }

  if (verb === 'wllama.start') {
    await runWasmCall(callbackId, async () => {
      try {
        const result = await wllamaStart();
        msg({ callbackId, result });
      } catch (err) {
        handleError(err);
      }
    });
    return;
  }

  if (verb === 'wllama.action') {
    await runWasmCall(callbackId, () => runAction(e.data));
    return;
  }

  if (verb === 'wllama.exit') {
    await runWasmCall(callbackId, async () => {
      try {
        const result = await wllamaExit();
        msg({ callbackId, result });
      } catch (err) {
        handleError(err);
      }
    });
    return;
  }

  if (verb === 'wllama.debug') {
    await runWasmCall(callbackId, async () => {
      try {
        const result = await wllamaDebug();
        msg({ callbackId, result });
      } catch (err) {
        handleError(err);
      }
    });
    return;
  }
};
`,Sn=`let accessHandle;
let fileHandler;
let writePos = 0;
let abortController = new AbortController();

// keep the first \`offset\` bytes, the next writes go after them
async function openFile(filename, offset = 0) {
  const opfsRoot = await navigator.storage.getDirectory();
  const cacheDir = await opfsRoot.getDirectoryHandle('cache', { create: true });
  fileHandler = await cacheDir.getFileHandle(filename, { create: true });
  accessHandle = await fileHandler.createSyncAccessHandle();
  accessHandle.truncate(offset);
  writePos = offset;
}

async function writeFile(buf) {
  await writeFileAt(buf, writePos);
  writePos += buf.byteLength;
}

async function writeFileAt(buf, pos) {
  let n;
  try {
    n = accessHandle.write(buf, { at: pos });
  } catch (e) {
    // iOS Safari can close the handle in the middle of a download, open a new one and try once more
    if (e?.name !== 'InvalidStateError') throw e;
    accessHandle = await fileHandler.createSyncAccessHandle();
    n = accessHandle.write(buf, { at: pos });
  }
  // Chrome stops a file at 2000MB in an incognito window, the write returns a wrong count instead of throwing
  if (n !== buf.byteLength) {
    throw new DOMException(
      \`Cannot write past \${pos} bytes, the storage is full\`,
      'QuotaExceededError'
    );
  }
}

async function closeFile() {
  accessHandle.flush();
  accessHandle.close();
}

async function writeTextFile(filename, str) {
  await openFile(filename);
  await writeFile(new TextEncoder().encode(str));
  await closeFile();
}

const throttled = (func, delay) => {
  let lastRun = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastRun > delay) {
      lastRun = now;
      func.apply(null, args);
    }
  };
};

const assertNonNull = (val) => {
  if (val === null || val === undefined) {
    throw new Error('OPFS Worker: Assertion failed');
  }
};

// respond to main thread
const resOK = () => postMessage({ ok: true });
const resProgress = (loaded, total) =>
  postMessage({ progress: { loaded, total } });
const resErr = (err) => postMessage({ err });

onmessage = async (e) => {
  try {
    if (!e.data) return;

    /**
     * @param {Object} e.data
     *
     * Fine-control FS actions:
     * - { action: 'open', filename: 'string', offset: number }
     * - { action: 'write', buf: ArrayBuffer }
     * - { action: 'close' }
     *
     * Simple write API:
     * - { action: 'write-simple', filename: 'string', buf: ArrayBuffer }
     *
     * Download API:
     * - { action: 'download', url: 'string', filename: 'string', options: Object, metadataFileName: 'string' }
     * - { action: 'download-abort' }
     */
    const {
      action,
      filename,
      buf,
      url,
      options,
      metadataFileName,
      metadataAdditional,
    } = e.data;

    if (action === 'open') {
      assertNonNull(filename);
      await openFile(filename, e.data.offset ?? 0);
      return resOK();
    } else if (action === 'write') {
      assertNonNull(buf);
      await writeFile(buf);
      return resOK();
    } else if (action === 'write-at') {
      assertNonNull(buf);
      await writeFileAt(buf, e.data.pos);
      return resOK();
    } else if (action === 'close') {
      await closeFile();
      return resOK();
    } else if (action === 'write-simple') {
      assertNonNull(filename);
      assertNonNull(buf);
      await openFile(filename);
      await writeFile(buf);
      await closeFile();
      return resOK();
    } else if (action === 'download') {
      assertNonNull(url);
      assertNonNull(filename);
      assertNonNull(metadataFileName);
      assertNonNull(options);
      assertNonNull(options.aborted);
      abortController = new AbortController();
      if (options.aborted) abortController.abort();
      const response = await fetch(url, {
        ...options,
        signal: abortController.signal,
      });
      const contentLength = response.headers.get('content-length');
      const etag = (response.headers.get('etag') || '').replace(
        /[^A-Za-z0-9]/g,
        ''
      );
      const total = parseInt(contentLength, 10);
      const reader = response.body.getReader();
      await openFile(filename);
      let loaded = 0;
      const throttledProgress = throttled(resProgress, 100);
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        loaded += value.byteLength;
        await writeFile(value);
        throttledProgress(loaded, total);
      }
      resProgress(total, total); // 100% done
      await closeFile();
      // make sure this is in-sync with CacheEntryMetadata
      await writeTextFile(
        metadataFileName,
        JSON.stringify({
          originalURL: url,
          originalSize: total,
          etag,
          ...metadataAdditional,
        })
      );
      return resOK();
    } else if (action === 'download-abort') {
      if (abortController) {
        abortController.abort();
      }
      return;
    }

    throw new Error('OPFS Worker: Invalid action', e.data);
  } catch (err) {
    return resErr(err);
  }
};
`,En=`// Firefox resolves WebGPU promises (onSubmittedWorkDone, mapAsync) only on a 100 ms timer: https://bugzilla.mozilla.org/show_bug.cgi?id=1870699
// A read back of a WebGPU canvas makes Firefox poll the device at once, and the poll also resolves our pending promises.
// So after each wait starts, we draw a 1x1 WebGPU canvas into a 2D canvas. See "Patches" in README-dev.md
(() => {
  if (
    typeof GPUAdapter === 'undefined' ||
    !/Firefox\\//.test(navigator.userAgent)
  ) {
    return;
  }

  let device = null;
  let gpuCanvas = null;
  let gpuCtx = null;
  let ctx2d = null;

  const requestDevice = GPUAdapter.prototype.requestDevice;
  GPUAdapter.prototype.requestDevice = async function (...args) {
    device = await requestDevice.apply(this, args);
    return device;
  };

  const poll = () => {
    if (!device) {
      return;
    }
    try {
      if (!gpuCanvas) {
        gpuCanvas = new OffscreenCanvas(1, 1);
        gpuCtx = gpuCanvas.getContext('webgpu');
        gpuCtx.configure({
          device,
          format: navigator.gpu.getPreferredCanvasFormat(),
          alphaMode: 'opaque',
        });
        ctx2d = new OffscreenCanvas(1, 1).getContext('2d');
      }
      // without new work on the canvas, Firefox gives the last frame and does not poll
      const encoder = device.createCommandEncoder();
      encoder
        .beginRenderPass({
          colorAttachments: [
            {
              view: gpuCtx.getCurrentTexture().createView(),
              loadOp: 'clear',
              storeOp: 'store',
            },
          ],
        })
        .end();
      device.queue.submit([encoder.finish()]);
      ctx2d.drawImage(gpuCanvas, 0, 0);
    } catch (e) {
      // stop polling, the waits use the 100 ms timer again
      console.warn('wllama: WebGPU poll patch disabled:', e);
      device = null;
    }
  };

  const onSubmittedWorkDone = GPUQueue.prototype.onSubmittedWorkDone;
  GPUQueue.prototype.onSubmittedWorkDone = function (...args) {
    const promise = onSubmittedWorkDone.apply(this, args);
    poll();
    return promise;
  };

  const mapAsync = GPUBuffer.prototype.mapAsync;
  GPUBuffer.prototype.mapAsync = function (...args) {
    const promise = mapAsync.apply(this, args);
    poll();
    return promise;
  };
})();
`,et=`// transport for ggml-rpc between wasm instances, see cpp/wllama-rpc-transport.cpp
// this code runs in the main worker and in the pthread workers: on the client, ggml-rpc does its I/O in its own thread

// a channel links the client wasm to one server wasm, see cpp/wllama-rpc-transport.cpp
// int32 header: connection id, closed connection id, head and tail of the client->server and server->client rings,
// accepted connection id, and a flag set when the server is gone
const RPC_CONN = 0;
const RPC_CLOSED = 1;
const RPC_RING_IDX = [2, 3, 4, 5];
const RPC_ACCEPTED = 6;
const RPC_FAILED = 7;
const RPC_HEADER_BYTES = 64;
const RPC_WAIT_MS = 100;
const rpcChannels = {}; // port -> channel

// main worker: Module.wasmMemory; pthread worker: the emscripten global wasmMemory
const rpcHeapU8 = () =>
  new Uint8Array(
    (typeof wasmMemory !== 'undefined' ? wasmMemory : Module.wasmMemory).buffer
  );

const rpcSetChannels = (channels) => {
  for (const { port, sab, role } of channels) {
    const cap = (sab.byteLength - RPC_HEADER_BYTES) / 2; // power of 2
    const c2s = {
      head: 2,
      tail: 3,
      data: new Uint8Array(sab, RPC_HEADER_BYTES, cap),
    };
    const s2c = {
      head: 4,
      tail: 5,
      data: new Uint8Array(sab, RPC_HEADER_BYTES + cap, cap),
    };
    rpcChannels[port] = {
      hdr: new Int32Array(sab, 0, RPC_HEADER_BYTES / 4),
      cap,
      tx: role === 'client' ? c2s : s2c,
      rx: role === 'client' ? s2c : c2s,
      served: 0,
    };
  }
};

const rpcIsOpen = (ch, conn) =>
  Atomics.load(ch.hdr, RPC_CONN) === conn &&
  Atomics.load(ch.hdr, RPC_CLOSED) !== conn &&
  Atomics.load(ch.hdr, RPC_FAILED) === 0;

const rpcWakeAll = (hdr) => {
  for (const i of [RPC_CONN, ...RPC_RING_IDX, RPC_ACCEPTED]) {
    Atomics.notify(hdr, i);
  }
};

const _wllama_rpc_has = (port) => (rpcChannels[port] ? 1 : 0);

// server: wait for the next connection from the client
// the previous connection is done here, so the rings are reset here and not by the client:
// otherwise the server could still read the new connection's data for the previous one
const _wllama_rpc_accept = (port) => {
  const ch = rpcChannels[port];
  if (!ch) return 0;
  while (true) {
    const conn = Atomics.load(ch.hdr, RPC_CONN);
    if (conn > ch.served) {
      ch.served = conn;
      for (const i of RPC_RING_IDX) Atomics.store(ch.hdr, i, 0);
      Atomics.store(ch.hdr, RPC_ACCEPTED, conn);
      Atomics.notify(ch.hdr, RPC_ACCEPTED);
      return conn;
    }
    Atomics.wait(ch.hdr, RPC_CONN, conn, RPC_WAIT_MS);
  }
};

// client: start a new connection, and wait for the server to accept it (it resets the rings)
const _wllama_rpc_connect = (port) => {
  const ch = rpcChannels[port];
  if (!ch) return 0;
  const conn = Atomics.add(ch.hdr, RPC_CONN, 1) + 1;
  // the server can be waiting for data of the previous connection
  rpcWakeAll(ch.hdr);
  while (true) {
    if (Atomics.load(ch.hdr, RPC_FAILED) !== 0) return 0;
    const accepted = Atomics.load(ch.hdr, RPC_ACCEPTED);
    // a newer connection was accepted: this one is already closed
    if (accepted >= conn) return accepted === conn ? conn : 0;
    Atomics.wait(ch.hdr, RPC_ACCEPTED, accepted, RPC_WAIT_MS);
  }
};

// head and tail count bytes and wrap at 2^31, (head - tail) | 0 is still the used size
const _wllama_rpc_send = (port, conn, ptr, size) => {
  const ch = rpcChannels[port];
  const { hdr, cap, tx } = ch;
  let done = 0;
  while (done < size) {
    if (!rpcIsOpen(ch, conn)) return 0;
    const head = Atomics.load(hdr, tx.head);
    const tail = Atomics.load(hdr, tx.tail);
    const free = cap - ((head - tail) | 0);
    if (free === 0) {
      Atomics.wait(hdr, tx.tail, tail, RPC_WAIT_MS);
      continue;
    }
    const pos = head & (cap - 1);
    const n = Math.min(free, size - done, cap - pos);
    tx.data.set(rpcHeapU8().subarray(ptr + done, ptr + done + n), pos);
    Atomics.store(hdr, tx.head, (head + n) | 0);
    Atomics.notify(hdr, tx.head);
    done += n;
  }
  return 1;
};

const _wllama_rpc_recv = (port, conn, ptr, size) => {
  const ch = rpcChannels[port];
  const { hdr, cap, rx } = ch;
  let done = 0;
  while (done < size) {
    const head = Atomics.load(hdr, rx.head);
    const tail = Atomics.load(hdr, rx.tail);
    const used = (head - tail) | 0;
    if (used === 0) {
      if (!rpcIsOpen(ch, conn)) return 0;
      Atomics.wait(hdr, rx.head, head, RPC_WAIT_MS);
      continue;
    }
    const pos = tail & (cap - 1);
    const n = Math.min(used, size - done, cap - pos);
    rpcHeapU8().set(rx.data.subarray(pos, pos + n), ptr + done);
    Atomics.store(hdr, rx.tail, (tail + n) | 0);
    Atomics.notify(hdr, rx.tail);
    done += n;
  }
  return 1;
};

const _wllama_rpc_close = (port, conn) => {
  const ch = rpcChannels[port];
  if (!ch) return;
  Atomics.store(ch.hdr, RPC_CLOSED, conn);
  rpcWakeAll(ch.hdr);
};

// server: the wasm failed, so the client fails its pending and next calls instead of waiting forever
const rpcFailAll = () => {
  for (const ch of Object.values(rpcChannels)) {
    Atomics.store(ch.hdr, RPC_FAILED, 1);
    rpcWakeAll(ch.hdr);
  }
};

// pthread workers get the channels as their first message, see the Worker wrapper in llama-cpp.js
self.addEventListener('message', (e) => {
  if (e.data?.cmd === 'wllamaRpc') {
    rpcSetChannels(e.data.channels);
    e.stopImmediatePropagation();
  }
});
`,Ft=new WeakMap,An=t=>Ft.get(t),Cn=class{isSupported(){var t;return typeof navigator<"u"&&"storage"in navigator&&!!((t=navigator.storage)!=null&&t.getDirectory)}read(t){return u(this,null,function*(){try{const r=yield(yield(yield ce()).getFileHandle(t)).getFile();return Ft.set(r,[It,t]),r}catch{return null}})}write(t,e,n,r=0){return u(this,null,function*(){const s=yield tt(t,r),a=e.getReader();try{for(;;){const{done:l,value:o}=yield a.read();if(l)break;yield s.write(o)}}finally{yield s.close()}})}canWriteAt(){return!0}openWriter(t,e){return u(this,null,function*(){const n=yield tt(t,e);let r=Promise.resolve();const s=a=>r=r.then(a,a);return{write:(a,l)=>s(()=>n.writeAt(a,l)),close:()=>s(()=>n.close())}})}getSize(t){return u(this,null,function*(){try{return(yield(yield(yield ce()).getFileHandle(t)).getFile()).size}catch{return-1}})}list(){return u(this,null,function*(){const t=yield ce(),e=[];try{for(var n=_t(t.entries()),r,s,a;r=!(s=yield n.next()).done;r=!1){const[l,o]=s.value;if(o.kind==="file"){const i=yield o.getFile();e.push({key:l,size:i.size})}}}catch(l){a=[l]}finally{try{r&&(s=n.return)&&(yield s.call(n))}finally{if(a)throw a[0]}}return e})}delete(t){return u(this,null,function*(){try{yield(yield ce()).removeEntry(t)}catch(e){if(e?.name!=="NotFoundError")throw e}})}},It="cache";function ce(){return u(this,null,function*(){return(yield navigator.storage.getDirectory()).getDirectoryHandle(It,{create:!0})})}function tt(t,e){return u(this,null,function*(){const n=Pt(Sn);let r,s;n.onmessage=l=>{l.data.ok?r(null):l.data.err&&s(l.data.err)},n.onerror=l=>{var o;return s?.((o=l.message)!=null?o:l)};const a=l=>new Promise((o,i)=>{r=o,s=i,n.postMessage(l,xt()?void 0:{transfer:"buf"in l&&l.buf?[l.buf.buffer]:[]})});return yield a({action:"open",filename:t,offset:e}),{write:l=>a({action:"write",buf:l}),writeAt:(l,o)=>a({action:"write-at",buf:o,pos:l}),close:()=>u(this,null,function*(){yield a({action:"close"}),n.terminate()})}})}var Rn="fs.read_req",nt="wllama_js",xn=`
if (!WebAssembly.Suspending) {
  // JSPI not available - stubs that keep the import/export tables valid.
  // Suspending wraps imports: identity is fine since async imports won't be called.
  WebAssembly.Suspending = function (fn) {
    // console.log(fn.toString());
    return fn;
  };
  // promising wraps exports: must return a Promise so ccall's ret.then() works.
  WebAssembly.promising = function (fn) {
    return function (...args) {
      try {
        return Promise.resolve(fn(...args));
      } catch (e) {
        return Promise.reject(e);
      }
    };
  };
}
`,Me=class{constructor(t,e,n,r){m(this,"resources"),m(this,"logger"),m(this,"suppressNativeLog"),m(this,"taskQueue",[]),m(this,"taskId",1),m(this,"resultQueue",[]),m(this,"busy",!1),m(this,"exited",!1),m(this,"exitCtrl",new AbortController),m(this,"worker"),m(this,"multiThread"),m(this,"nbThread"),m(this,"useAsyncFile"),m(this,"fileBlobs",new Map),this.resources=t,this.nbThread=e,this.multiThread=e>0,this.logger=r,this.suppressNativeLog=n,this.useAsyncFile=he(t.compat)}compileWasm(){return u(this,null,function*(){const t=this.resources.wasmPath,e=()=>fetch(t,{credentials:"same-origin",signal:this.exitCtrl.signal});if(typeof WebAssembly.compileStreaming=="function")try{return yield WebAssembly.compileStreaming(e())}catch(r){this.throwIfExited(),this.logger.warn(`wasm streaming compile failed: ${r}; falling back to ArrayBuffer instantiation`)}const n=yield e();if(!n.ok)throw new Error(`Failed to fetch wasm from ${t}`);return yield WebAssembly.compile(yield n.arrayBuffer())})}getModuleCode(t){return u(this,null,function*(){let e;if(this.resources.jsPath)if(this.resources.jsPath.code)e=this.resources.jsPath.code;else if(pe(this.resources.jsPath)){const n=yield fetch(this.resources.jsPath,{signal:this.exitCtrl.signal});if(!n.ok)throw new Error(`Failed to fetch worker code from ${this.resources.jsPath}`);e=yield n.text()}else throw new Error("No JS code provided for worker");else return this.getEmbeddedModuleCode(t);return e.includes("var Module")?e:(this.logger.warn('The worker JS has no emscripten code, using the JS embedded in the wasm file. The "worker" option of setCompat() is no longer needed.'),this.getEmbeddedModuleCode(t))})}getEmbeddedModuleCode(t){const e=WebAssembly.Module.customSections(t,nt);if(e.length===0)throw new Error(`The wasm file "${this.resources.wasmPath}" does not contain the JS code ("${nt}" section). Make sure the wasm file comes from the same version of wllama.`);return new TextDecoder().decode(e[0])}throwIfExited(){if(this.exited)throw new w("The model was unloaded","model_not_loaded")}moduleInit(t,e){return u(this,null,function*(){let n,r;try{n=yield this.compileWasm(),r=xn+(yield this.getModuleCode(n))}catch(c){throw this.throwIfExited(),c}this.throwIfExited(),this.resources.noWebGPU&&(r='try{Object.defineProperty(WorkerNavigator.prototype,"gpu",{get:()=>({requestAdapter:async()=>null})});}catch(e){}'+r);let s=r.replace("var Module","var ___Module");const a={pathConfig:{"wllama.wasm":this.resources.wasmPath},nbThread:this.nbThread,compat:this.resources.compat},l=[`const RUN_OPTIONS = ${JSON.stringify(a)};`,En,`function wModuleInit() { ${s}; return Module; }`,et,Nn].join(`;

`);this.worker=Pt(l),this.worker.onmessage=this.onRecvMsg.bind(this),this.worker.onerror=this.logger.error;const o=yield this.pushTask({verb:"module.init",args:[new Blob([et,`;
`,r],{type:"text/javascript"}),this.useAsyncFile,n,e],callbackId:this.taskId++}),i=[];for(const c of t){const d=!this.useAsyncFile,g=yield this.fileAlloc(c.name,c.blob.size,d,this.useAsyncFile?An(c.blob):void 0);i.push(S({id:g},c)),this.useAsyncFile&&this.fileBlobs.set(c.name,c.blob)}return this.useAsyncFile||(yield Promise.all(i.map(c=>this.fileWrite(c.id,c.blob)))),o})}wllamaStart(){return u(this,null,function*(){const t=yield this.pushTask({verb:"wllama.start",args:[],callbackId:this.taskId++});return this.parseResult(t)})}wllamaAction(t,e){return u(this,null,function*(){const n=fn(e),r=yield this.pushTask({verb:"wllama.action",args:[t,n],callbackId:this.taskId++}),s=hn(r);if(s._name==="erro_evt")throw new w(s.message,"inference_error");return s})}wllamaExit(){return u(this,null,function*(){this.worker&&this.worker.terminate(),this.exited=!0,this.exitCtrl.abort(),this.rejectAll(new w("The model was unloaded","model_not_loaded"))})}rpcServe(t,e){return u(this,null,function*(){yield this.pushTask({verb:"rpc.serve",args:[t,e],callbackId:this.taskId++})})}wllamaDebug(){return u(this,null,function*(){const t=yield this.pushTask({verb:"wllama.debug",args:[],callbackId:this.taskId++});return JSON.parse(t)})}fileAlloc(t,e,n,r){return u(this,null,function*(){return(yield this.pushTask({verb:"fs.alloc",args:[t,e,n,r],callbackId:this.taskId++})).fileId})}fileWrite(t,e){return u(this,null,function*(){const n=e.stream().getReader();let r=0;for(;;){const{done:s,value:a}=yield n.read();if(s)break;const l=a.byteLength;yield this.pushTask({verb:"fs.write",args:[t,a,r],callbackId:this.taskId++},[a.buffer]),r+=l}})}fileReadResponse(t,e,n){return u(this,null,function*(){var r;try{const s=this.fileBlobs.get(t);if(!s)throw new Error(`blob not found for name="${t}"`);const l=yield s.slice(e,e+n).arrayBuffer();this.worker.postMessage({verb:"fs.read_res",args:[l]},{transfer:[l]})}catch(s){this.logger.error("fileReadResponse failed, terminating worker:",s),(r=this.worker)==null||r.terminate(),this.worker=void 0,this.abort(`File read failed: ${s}`,s.stack||"")}})}parseResult(t){const e=JSON.parse(t);if(e&&e.error)throw new ct("Unknown error, please see console.log","");return e}pushTask(t,e){return new Promise((n,r)=>{if(this.exited){r(new w("The model was unloaded","model_not_loaded"));return}this.taskQueue.push({resolve:n,reject:r,param:t,buffers:e}),this.runTaskLoop()})}runTaskLoop(){return u(this,null,function*(){var t;if(!this.busy){for(this.busy=!0;;){const e=this.taskQueue.shift();if(!e)break;this.resultQueue.push(e),this.worker.postMessage(e.param,xt()?void 0:{transfer:(t=e.buffers)!=null?t:[]})}this.busy=!1}})}onRecvMsg(t){if(!t.data)return;const{verb:e,args:n}=t.data;if(e&&e.startsWith("console.")){if(this.suppressNativeLog)return;e.endsWith("debug")&&this.logger.debug(...n),e.endsWith("log")&&this.logger.log(...n),e.endsWith("warn")&&this.logger.warn(...n),e.endsWith("error")&&this.logger.error(...n);return}else if(e==="signal.abort"){const[l,o,i,c]=n;c&&this.logger.error(c);let d="",g=String(o).replace("Build with -sASSERTIONS for more info.","");l==="abort"?(g=`(ABORT) ${g}`,d=i.replace(/\|/g,`
`)):l==="exception"&&(d=i),this.logger.error(`Stack trace (${l}):
`+d),this.abort(g,d);return}if(e===Rn){const[l,o,i]=n;this.fileReadResponse(l,o,i).catch(()=>{});return}const{callbackId:r,result:s,err:a}=t.data;if(r){const l=this.resultQueue.findIndex(o=>o.param.callbackId===r);if(l!==-1){const o=this.resultQueue.splice(l,1)[0];a?o.reject(a):o.resolve(s)}else this.logger.error(`Cannot find waiting task with callbackId = ${r}`)}}abort(t,e){this.rejectAll(new ct(t.length==0?"(unknown error)":t,e))}rejectAll(t){for(;this.resultQueue.length>0;){const e=this.resultQueue.pop();if(!e)break;e.reject(t)}for(;this.taskQueue.length>0;){const e=this.taskQueue.pop();if(!e)break;e.reject(t)}}},Fe="https://huggingface.co",Pn=["Q4_K_M","Q8_0"];function Fn(t,e){return u(this,null,function*(){var n;const r=`${Fe}/api/models/${t}/tree/main?recursive=true`,s={Accept:"application/json"};e&&(s.Authorization=`Bearer ${e}`);const a=yield fetch(r,{headers:s});if(!a.ok){let l=a.statusText;try{l=(n=(yield a.json()).error)!=null?n:l}catch{}throw new Error(`HF API error (${a.status}): ${l}`)}return a.json()})}function Ne(t,e){const n=e.match(/^(.+)-(\d{5})-of-(\d{5})\.gguf$/i);if(!n)return e;const r=`${n[1]}-00001-of-${n[3]}.gguf`;return t.some(s=>s.path===r)?r:e}function rt(t,e,n){const r=t.filter(s=>{if(s.type!=="file"||!s.path.toLowerCase().endsWith(".gguf"))return!1;const a=s.path.toLowerCase().includes("mmproj");return n?a:!a});if(r.length===0)return null;if(e){const s=e.toUpperCase(),a=r.find(l=>l.path.toUpperCase().includes(s));return a?Ne(r,a.path):null}for(const s of Pn){const a=r.find(l=>l.path.toUpperCase().includes(s));if(a)return Ne(r,a.path)}return Ne(r,r[0].path)}function In(t){return u(this,null,function*(){const{repo:e,file:n,quant:r,mmprojFile:s,mmprojQuant:a,hfToken:l}=t,o=yield Fn(e,l),i=n??rt(o,r,!1);if(!i)throw new Error(`No GGUF file found in repo "${e}"`);const c={url:`${Fe}/${e}/resolve/main/${i}`};if(s||a!==void 0){const d=s??rt(o,a,!0);d&&(c.mmprojUrl=`${Fe}/${e}/resolve/main/${d}`)}if(l){const d=new URLSearchParams({token:l});c.url+=`?${d}`,c.mmprojUrl&&(c.mmprojUrl+=`?${d}`)}return c})}function Tn(t,e){return u(this,null,function*(){if(!t.includes("/resolve/"))return;const n=t.replace("/resolve/","/raw/");try{const s=(yield fetch(n,{headers:e}).then(a=>a.text())).match(/^oid sha256:([0-9a-f]{64})$/m);return s?s[1]:void 0}catch{return}})}function Se(t){return{algorithm:"SHA-256",value:t}}var Ln=class{isSupported(){var t;return typeof navigator<"u"&&typeof((t=navigator.crossOriginStorage)==null?void 0:t.getFileHandle)=="function"}read(t){return u(this,null,function*(){try{return(yield navigator.crossOriginStorage.getFileHandle(Se(t))).getFile()}catch{return null}})}write(t,e){return u(this,null,function*(){const r=yield(yield navigator.crossOriginStorage.getFileHandle(Se(t),{create:!0,origins:"*"})).createWritable(),s=e.getReader();try{for(;;){const{done:a,value:l}=yield s.read();if(a)break;yield r.write(l)}}finally{yield r.close()}})}getSize(t){return u(this,null,function*(){try{return(yield(yield navigator.crossOriginStorage.getFileHandle(Se(t))).getFile()).size}catch{return-1}})}list(){return u(this,null,function*(){throw new Error("not implemented")})}delete(t){return u(this,null,function*(){throw new Error("not implemented")})}},Un=class{constructor(){m(this,"cos",new Ln),m(this,"priv",new Cn)}isSupported(){return this.priv.isSupported()}read(t,e){return u(this,null,function*(){if(e?.sha256&&this.cos.isSupported()){const n=yield this.cos.read(e.sha256);if(n)return n}return this.priv.read(t)})}write(t,e,n,r=0){return u(this,null,function*(){if(n?.sha256&&this.cos.isSupported()){if(r>0)throw new Error("COS backend cannot write at an offset");yield this.cos.write(n.sha256,e)}else yield this.priv.write(t,e,void 0,r)})}canWriteAt(t){return!(t?.sha256&&this.cos.isSupported())}openWriter(t,e,n){if(!this.canWriteAt(n))throw new Error("COS backend cannot write at an offset");return this.priv.openWriter(t,e)}getSize(t,e){return u(this,null,function*(){if(e?.sha256&&this.cos.isSupported()){const n=yield this.cos.getSize(e.sha256);if(n!==-1)return n}return this.priv.getSize(t)})}list(){return u(this,null,function*(){return this.priv.list()})}delete(t){return u(this,null,function*(){return this.priv.delete(t)})}},Y="__metadata__",re="__partial__",Dn=5,Wn=4,Ee={partsMinSize:64*1024*1024,partSize:32*1024*1024,savePrefixEvery:256*1024*1024},On="polyfill_for_older_version";function Ae(t){if(t&&t.sha256)return{sha256:t.sha256}}var qn=class{constructor(t=[new Un]){m(this,"sb");for(const e of t)if(e.isSupported()){this.sb=e;return}throw new Error("No supported storage backend found")}getNameFromURL(t){return u(this,null,function*(){return Re(t,"")})}write(t,e,n){return u(this,null,function*(){yield this.sb.write(t,e),yield this.writeMetadata(t,n)})}download(t){return u(this,arguments,function*(e,n={}){var r,s,a,l,o,i,c,d,g,y,h,f,E,k,_,p;const N=yield Re(e,""),x=yield Tn(e,(r=n.headers)!=null?r:{}),P=x?{sha256:x}:void 0,q=(l=(a=(s=this.sb).canWriteAt)==null?void 0:a.call(s,P))!=null?l:!1;let A=0,D="";const J=yield this.sb.getSize(N,P);if(J!==-1){const R=yield this.readMetadata(N);if(R?.originalURL===e&&R.originalSize===J){const W=S(S({},R),(o=n.metadataAdditional)!=null?o:{});JSON.stringify(W)!==JSON.stringify(R)&&(yield this.writeMetadata(N,W));return}const v=R?null:yield this.readMetadata(`${re}${N}`),Q=Math.min((i=v?.contiguous)!=null?i:J,J);if(q&&v?.originalURL===e&&ot(v.etag)&&Q<v.originalSize)A=Q,D=v.etag;else{const W=yield fetch(e,S({method:"HEAD"},n.headers?{headers:n.headers}:{})),B=parseInt((c=W.headers.get("content-length"))!=null?c:"0",10),ie=lt(W.headers.get("etag")),ye=v?.contiguous===void 0||v.contiguous===B;if(B>0&&B===J&&ye){yield this.writeMetadata(N,S({originalURL:e,originalSize:B,etag:ie,sha256:x},(d=n.metadataAdditional)!=null?d:{}));return}yield this.sb.delete(N),yield this.sb.delete(`${Y}${N}`)}}const z=(g=n.retries)!=null?g:Dn,$=n.progressCallback;let T=0,M=0,F=0,j=A,U=A>0,L=A,C=q;const b=at(n.headers);for(;;){let R=!1;try{const v=yield fetch(e,S({headers:S(S({},b),A>0||C?{Range:`bytes=${A}-`}:{})},n.signal?{signal:n.signal}:{}));if(v.status===416&&A>0){A=0,U=!1;continue}if(!v.ok||!v.body)throw new st(`Failed to fetch ${e}: HTTP ${v.status}`);const Q=(y=v.headers.get("etag"))!=null?y:"",W=Ce(v);if(A>0){if(!(v.status===206&&Q===D&&W?.start===A)&&(A=0,U=!1,v.status===206)){yield v.body.cancel();continue}}else if(v.status===206&&!W){if(yield v.body.cancel(),!C)throw new Error(`A partial response that cannot be checked: ${e}`);C=!1;continue}else if(v.status===206&&W&&W.start!==0)throw yield v.body.cancel(),new Error(`Wrong range from the server: ${e}`);D=Q,T=v.status===206?(h=W?.total)!=null?h:0:parseInt((f=v.headers.get("content-length"))!=null?f:"0",10),U=q&&ot(D)&&T>0,U&&A===0&&(yield this.sb.delete(N),yield this.writeMetadata(`${re}${N}`,{originalURL:e,originalSize:T,etag:D})),M=A;const B=(E=n.connections)!=null?E:Wn;if(U&&v.status===206&&B>1&&T-A>=Ee.partsMinSize&&this.sb.openWriter){let K=0;if(yield this.downloadParts({url:e,fileKey:N,hint:P,response:v,offset:A,total:T,etag:D,connections:B,options:n,onBytes:te=>{M+=te;const ne=Date.now();$&&ne-K>100&&(K=ne,$({loaded:M,total:T}))},onPrefix:te=>L=te}),$?.({loaded:M,total:T}),M<T)throw new Error(`Incomplete download: ${M} of ${T} bytes`);break}let ie=0;const ye=new TransformStream({transform(K,te){if(M+=K.byteLength,$){const ne=Date.now();ne-ie>100&&(ie=ne,$({loaded:M,total:T}))}te.enqueue(K)},flush(){$?.({loaded:M,total:T||M})}});if(R=!0,yield this.sb.write(N,v.body.pipeThrough(ye),P,A),T>0&&M<T)throw new Error(`Incomplete download: ${M} of ${T} bytes`);break}catch(v){if(v instanceof st||((k=n.signal)==null?void 0:k.aborted)||v?.name==="QuotaExceededError"||v?.name==="NoModificationAllowedError")throw v;const W=U?yield this.sb.getSize(N,P):0,B=Math.min(W,R?M:L);if(L=B,B>j?(F=0,j=B):F++,z===0||F>z)throw v;A=Math.max(B,0),F>0&&(yield pn(1e3*Ht(2,F-1)),(_=n.signal)==null||_.throwIfAborted())}}const I=S({originalURL:e,originalSize:T||M,etag:lt(D)},(p=n.metadataAdditional)!=null?p:{});x&&(I.sha256=x),yield this.writeMetadata(N,I),yield this.sb.delete(`${Y}${re}${N}`)})}downloadParts(t){return u(this,null,function*(){var e,n,r,s;const{url:a,fileKey:l,offset:o,total:i,etag:c}=t,d=Ee.partSize,g=Math.ceil((i-o)/d),y=M=>[o+M*d,Math.min(i,o+(M+1)*d)];let h=Promise.resolve();const f=M=>h=h.then(()=>this.writeMetadata(`${re}${l}`,{originalURL:a,originalSize:i,etag:c,contiguous:M}));yield f(o),t.onPrefix(o);const E=yield this.sb.openWriter(l,o,t.hint),k=new AbortController,_=()=>k.abort();(e=t.options.signal)==null||e.addEventListener("abort",_);const p=new Array(g).fill(!1);let N=0,x=o;const P=M=>u(this,null,function*(){for(p[M]=!0;N<g&&p[N];)N++;const F=Math.min(i,o+N*d);t.onPrefix(F),F-x>=Ee.savePrefixEvery&&(x=F,yield f(F))}),q=(M,F,j)=>u(this,null,function*(){const U=M.getReader(),L=()=>U.cancel().catch(()=>{});k.signal.addEventListener("abort",L);let C=F;try{for(;C<j;){const{done:b,value:I}=yield U.read();if(b&&k.signal.aborted)throw new DOMException("Aborted","AbortError");if(b)throw new Error(`Incomplete part: ${C} of ${j} bytes`);const R=Math.min(I.byteLength,j-C);yield E.write(C,I.subarray(0,R)),C+=R,t.onBytes(R)}}finally{k.signal.removeEventListener("abort",L),U.cancel().catch(()=>{})}});let A=1;const D=()=>u(this,null,function*(){for(var M,F,j,U;A<g;){const L=A++,[C,b]=y(L),I=yield fetch(a,{headers:O(S({},at(t.options.headers)),{Range:`bytes=${C}-${b-1}`}),signal:k.signal});if(I.status!==206||!I.body||((M=I.headers.get("etag"))!=null?M:"")!==c||((F=Ce(I))==null?void 0:F.start)!==C||((j=Ce(I))==null?void 0:j.total)!==i)throw(U=I.body)==null||U.cancel().catch(()=>{}),new Error(`The file changed on the server or the range is not supported: ${a}`);yield q(I.body,C,b),yield P(L)}}),z=[u(this,null,function*(){yield q(t.response.body,...y(0)),yield P(0),yield D()}),...Array.from({length:t.connections-1},D)].map(M=>M.catch(F=>{throw k.abort(),F})),$=yield Promise.allSettled(z);(n=t.options.signal)==null||n.removeEventListener("abort",_),yield E.close();const T=$.flatMap(M=>M.status==="rejected"?[M.reason]:[]);if(T.length>0)throw(r=t.options.signal)!=null&&r.aborted?t.options.signal.reason:(s=T.find(M=>M?.name!=="AbortError"))!=null?s:T[0]})}open(t){return u(this,null,function*(){const e=Ae(yield this.getMetadata(t)),n=yield this.sb.read(t,e);if(n)return n;const r=yield Re(t,""),s=Ae(yield this.getMetadata(r));return this.sb.read(r,s)})}getSize(t){return u(this,null,function*(){const e=Ae(yield this.getMetadata(t));return this.sb.getSize(t,e)})}getMetadata(t){return u(this,null,function*(){const e=yield this.readMetadata(t);if(e)return e;const n=yield this.sb.getSize(t);return n>0?{etag:On,originalSize:n,originalURL:""}:null})}readMetadata(t){return u(this,null,function*(){const e=yield this.sb.read(`${Y}${t}`);if(!e)return null;try{return yield new Response(e).json()}catch{return null}})}list(){return u(this,null,function*(){const t=yield this.sb.list(),e={};for(const{key:r}of t)if(r.startsWith(Y)){const s=yield this.sb.read(r);if(s){const a=yield new Response(s).json().catch(()=>null);e[r.slice(Y.length)]=a}}const n=[];for(const{key:r,size:s}of t)r.startsWith(Y)||n.push({name:r,size:s,metadata:e[r]||{originalSize:s,originalURL:"",etag:""}});return n})}clear(){return u(this,null,function*(){yield this.deleteMany(()=>!0)})}delete(t){return u(this,null,function*(){const e=yield this.getNameFromURL(t);yield this.deleteMany(n=>n.name===t||n.name===e)})}deleteMany(t){return u(this,null,function*(){const e=yield this.list();for(const n of e)t(n)&&(yield this.sb.delete(n.name),yield this.sb.delete(`${Y}${n.name}`),yield this.sb.delete(`${Y}${re}${n.name}`))})}writeMetadata(t,e){return u(this,null,function*(){const n=new Blob([JSON.stringify(e)],{type:"text/plain"});yield this.sb.write(`${Y}${t}`,n.stream())})}},Tt=qn,st=class extends Error{};function at(t){return Object.fromEntries(Object.entries(t??{}).filter(([e])=>e.toLowerCase()!=="range"))}function lt(t){return(t||"").replace(/[^A-Za-z0-9]/g,"")}function ot(t){return!!t&&!t.startsWith("W/")}function Ce(t){var e;const n=/^bytes (\d+)-\d+\/(\d+|\*)$/.exec((e=t.headers.get("content-range"))!=null?e:"");return n?{start:parseInt(n[1],10),total:n[2]==="*"?0:parseInt(n[2],10)}:null}function Re(t,e){return u(this,null,function*(){const n=yield crypto.subtle.digest("SHA-1",new TextEncoder().encode(t)),s=Array.from(new Uint8Array(n)).map(a=>a.toString(16).padStart(2,"0")).join("");return`${e}${s}_${t.split("/").pop()}`})}var zn=3,Ie=class{constructor(t,e,n,r,s={}){m(this,"modelManager"),m(this,"url"),m(this,"mmprojUrl"),m(this,"draftUrl"),m(this,"loraUrls"),m(this,"size"),m(this,"files");var a;this.modelManager=t,this.url=e,this.mmprojUrl=n,this.draftUrl=s.draftUrl,this.loraUrls=(a=s.loraUrls)!=null?a:[],r?(this.files=this.getAllFiles(r),this.size=be(this.files.map(l=>l.metadata.originalSize))):(this.files=[],this.size=0)}open(){return u(this,null,function*(){if(this.size===-1)throw new w("Model is deleted from the cache; Call ModelManager.downloadModel to re-download the model","load_error");const t=[];for(const e of this.files){const n=yield this.modelManager.cacheManager.open(e.name);if(!n)throw new Error(`Failed to open file ${e.name}; Hint: the model may be invalid, please refresh it`);t.push(n)}return t})}validate(){const t=this.getAllUrls().length;if(this.size===-1)return"deleted";if(this.size<16||this.files.length!==t)return"invalid";for(const e of this.files)if(!e.metadata||e.metadata.originalSize!==e.size)return"invalid";return"valid"}refresh(){return u(this,arguments,function*(t={}){var e;const n=this.getAllUrls(),r=n.map((c,d)=>({url:c,index:d}));this.modelManager.logger.debug("Downloading model files:",n);const s=(e=this.modelManager.params.parallelDownloads)!=null?e:zn,a=yield this.getTotalDownloadSize(n),l=[],o=()=>u(this,null,function*(){for(;r.length>0;){const c=r.shift();if(!c)break;yield this.modelManager.cacheManager.download(c.url,O(S({},t),{metadataAdditional:{originalURL:c.url,mmprojURL:this.mmprojUrl,draftURL:this.draftUrl,loraURLs:this.loraUrls.length?this.loraUrls:void 0},progressCallback:({loaded:d})=>{var g;l[c.index]=d,(g=t.progressCallback)==null||g.call(t,{loaded:be(l),total:a})}}))}}),i=[];for(let c=0;c<s;c++)i.push(o()),l.push(0);if(yield Promise.all(i),this.files=this.getAllFiles(yield this.modelManager.cacheManager.list()),this.files.length!==n.length)throw new Error(`Model file not found after download: ${this.url}`);this.size=this.files.reduce((c,d)=>c+d.metadata.originalSize,0)})}remove(){return u(this,null,function*(){this.files=this.getAllFiles(yield this.modelManager.cacheManager.list()),yield this.modelManager.cacheManager.deleteMany(t=>!!this.files.find(e=>e.name===t.name)),this.size=-1})}getAllUrls(){const t=[...Lt.parseModelUrl(this.url)];return this.mmprojUrl&&t.push(this.mmprojUrl),this.draftUrl&&t.push(this.draftUrl),t.push(...this.loraUrls),[...new Set(t)]}getAllFiles(t){const e=[];for(const n of this.getAllUrls()){const r=t.find(s=>s.metadata.originalURL===n);r&&e.push(r)}return e}getTotalDownloadSize(t){return u(this,null,function*(){const n=(yield Promise.all(t.map(r=>fetch(r,{method:"HEAD"})))).map(r=>Number(r.headers.get("content-length")||"0"));return be(n)})}},Lt=class Ut{constructor(e={}){m(this,"cacheManager"),m(this,"params"),m(this,"logger"),this.cacheManager=e.cacheManager||new Tt,this.params=e,this.logger=e.logger||console}static parseModelUrl(e){var n;if(Array.isArray(e))return e;const r=/-(\d{5})-of-(\d{5})\.gguf(?:\?.*)?$/,s=e.match(/\.gguf(\?.*)?$/),a=(n=s?.[1])!=null?n:"",l=e.match(r);if(!l)return[e];const o=e.replace(r,""),i=l[2];return Array.from({length:Number(i)},(d,g)=>(g+1).toString().padStart(5,"0")).map(d=>`${o}-${d}-of-${i}.gguf${a}`)}getModels(){return u(this,arguments,function*(e={}){var n;const r=yield this.cacheManager.list();let s=[];for(const a of r){if(!a.metadata.originalURL)continue;const l=Ut.parseModelUrl(a.metadata.originalURL),o=a.metadata.mmprojURL,i=l.length===1||l[0]===a.metadata.originalURL,c=a.metadata.originalURL===a.metadata.draftURL||!!((n=a.metadata.loraURLs)!=null&&n.includes(a.metadata.originalURL));i&&!c&&s.push(new Ie(this,a.metadata.originalURL,o,r,{draftUrl:a.metadata.draftURL,loraUrls:a.metadata.loraURLs}))}return e.includeInvalid||(s=s.filter(a=>a.validate()==="valid")),s})}downloadModel(e){return u(this,arguments,function*(n,r={}){const s=pe(n)?{url:n}:n;if(!vn(s.url))throw new w(`Invalid model URL: ${s.url}; URL must ends with ".gguf"`,"download_error");const a=new Ie(this,s.url,s.mmprojUrl,void 0,{draftUrl:s.draftUrl,loraUrls:s.loraUrls});return a.validate()!=="valid"&&(yield a.refresh(r)),a})}getModelOrDownload(e){return u(this,arguments,function*(n,r={}){var s;const a=yield this.getModels(),l=(i,c)=>i.length===c.length&&i.every((d,g)=>d===c[g]),o=a.find(i=>{var c;return i.url===n.url&&i.mmprojUrl===n.mmprojUrl&&i.draftUrl===n.draftUrl&&l(i.loraUrls,(c=n.loraUrls)!=null?c:[])});return o?((s=r.progressCallback)==null||s.call(r,{loaded:o.size,total:o.size}),o):this.downloadModel(n,r)})}clear(){return u(this,null,function*(){yield this.cacheManager.clear()})}},it={wasm:"https://cdn.jsdelivr.net/npm/@wllama/wllama-compat@4.0.0/wasm/wllama.wasm"},Dt=O(S({},console),{debug:()=>{}}),w=class extends Error{constructor(t,e="unknown_error"){super(t),m(this,"type"),this.type=e}},ue=class extends Error{constructor(){super("Operation aborted"),m(this,"name","AbortError")}},ct=class extends Error{constructor(t,e){super(t),m(this,"name","RuntimeError"),m(this,"stack"),this.stack=e}},$n=t=>{const e=new Int16Array(t.length);for(let s=0;s<t.length;s++)e[s]=Math.max(-1,Math.min(1,t[s]))*32767;const n=new Uint8Array(e.buffer);let r="";for(let s=0;s<n.length;s+=32768)r+=String.fromCharCode(...n.subarray(s,s+32768));return btoa(r)},jn=8,Bn=20,Gn=class{constructor(t,e){this.proxy=t,this.reqId=e,m(this,"closed",!1),m(this,"pending",[]),m(this,"wakeUp",()=>{}),m(this,"sent",!1)}send(t){return u(this,null,function*(){if(!(yield this.proxy.wllamaAction("realtime_send",{_name:"rtsd_req",req_id:this.reqId,data_json:JSON.stringify(t)})).success)throw new w("Realtime session is closed","inference_error");this.sent=!0,this.wakeUp()})}appendAudio(t){return u(this,null,function*(){yield this.send({type:"input_audio_buffer.append",audio:$n(t)})})}events(){return We(this,null,function*(){let t=0;for(;this.pending.length>0||!this.closed;){if(this.pending.length>0){yield this.pending.shift();continue}const e=yield new V(this.proxy.wllamaAction("get_result",{_name:"gres_req",req_id:this.reqId}));e.has_more||(this.closed=!0),this.sent&&(this.sent=!1,t=0),e.data_json?(t=0,this.pending.push(...JSON.parse(e.data_json))):++t>jn&&(yield new V(new Promise(n=>{const r=setTimeout(n,Bn);this.wakeUp=()=>{clearTimeout(r),n()}})))}})}close(){return u(this,null,function*(){this.closed||(this.closed=!0,this.pending=[],this.wakeUp(),yield this.proxy.wllamaAction("cancel",{_name:"cncl_req",req_id:this.reqId}))})}},Wt=class Te{constructor(e,n={}){m(this,"cacheManager"),m(this,"modelManager"),m(this,"compat",null),m(this,"proxy",null),m(this,"rpcWorkers",[]),m(this,"exitCount",0),m(this,"config"),m(this,"pathConfig"),m(this,"useMultiThread",!1),m(this,"nbThreads",1),m(this,"useEmbeddings",!1),m(this,"useRerank",!1),m(this,"loadedContextInfo",null),m(this,"seed"),m(this,"bosToken",-1),m(this,"eosToken",-1),m(this,"eotToken",-1),m(this,"eogTokens",new Set),m(this,"addBosToken",!1),m(this,"addEosToken",!1),m(this,"mediaMarker"),m(this,"chatTemplate"),m(this,"metadata"),m(this,"hasEncoder",!1),m(this,"decoderStartToken",-1),m(this,"chatTemplateKwargs",{});var r,s,a;if(yn(),!e)throw new w("AssetsPathConfig is required");this.pathConfig=e,this.config=n,this.cacheManager=(r=n.cacheManager)!=null?r:new Tt,this.modelManager=(a=n.modelManager)!=null?a:new Lt({cacheManager:this.cacheManager,logger:(s=n.logger)!=null?s:console,parallelDownloads:n.parallelDownloads,allowOffline:n.allowOffline}),this.setCompat("default")}logger(){var e;return(e=this.config.logger)!=null?e:console}checkModelLoaded(){if(!this.isModelLoaded())throw new w("loadModel() is not yet called","model_not_loaded")}static getLibllamaVersion(){return ke}setCompat(e,n){this.compat=e==="default"?it:e}isModelLoaded(){return!!this.proxy&&!!this.metadata}getBOS(){return this.bosToken}getEOS(){return this.eosToken}getEOT(){return this.eotToken}isTokenEOG(e){return e===this.eosToken||e===this.eotToken||this.eogTokens.has(e)}getDecoderStartToken(){return this.decoderStartToken}getModelMetadata(){return this.checkModelLoaded(),this.metadata}isMultithread(){return this.checkModelLoaded(),this.useMultiThread}getNumThreads(){return this.checkModelLoaded(),this.useMultiThread?this.nbThreads:1}isEncoderDecoderArchitecture(){return this.checkModelLoaded(),this.hasEncoder}mustAddBosToken(){return this.checkModelLoaded(),this.addBosToken}mustAddEosToken(){return this.checkModelLoaded(),this.addEosToken}getChatTemplate(){var e;return this.checkModelLoaded(),(e=this.chatTemplate)!=null?e:null}isSupportWebGPU(){return Ke()}loadModelFromUrl(e){return u(this,arguments,function*(n,r={}){var s;const a=pe(n)?{url:n}:n,o=((s=r.useCache)!=null?s:!0)?yield this.modelManager.getModelOrDownload(a,r):yield this.modelManager.downloadModel(a,r);return yield this.loadModel(o,r)})}loadModelFromHF(e){return u(this,arguments,function*(n,r={}){const s=yield In(n);return yield this.loadModelFromUrl(s,r)})}loadModel(e){return u(this,arguments,function*(n,r={}){var s,a,l,o,i,c,d,g,y,h,f,E,k;let _;if(n instanceof Ie){const b=n;_=yield b.open();const I=b.draftUrl?b.files.findIndex(R=>R.metadata.originalURL===b.draftUrl):-1;if(I>=0){const[R]=_.splice(I,1);r=O(S({},r),{spec_draft_model:(s=r.spec_draft_model)!=null?s:R})}}else _=[...n];if(_.some(b=>b.size===0))throw new w("Input model (or splits) must be non-empty Blob or File","load_error");if(!this.pathConfig.default)throw new w('"default" is missing from pathConfig',"load_error");if(this.proxy)throw new w("Module is already initialized","load_error");const p=yield Qe(),N=Math.floor((navigator.hardwareConcurrency||1)/2),x=(a=r.n_threads)!=null?a:N;this.nbThreads=x,this.useMultiThread=p&&x>1;const P=((l=r.lora_adapters)!=null?l:[]).map(b=>S({},b)),q=P.flatMap(b=>b.blob?[b.blob]:[]);let A;try{A=yield gn(_,r.spec_draft_model instanceof Blob?r.spec_draft_model:void 0,q)}catch(b){throw new w(b.message,"load_error")}let D=0;const J=[...P.map(b=>{var I;const R=b.blob?`/models/${A.loras[D++].name}`:b.path;if(!R)throw new w("A LoRA adapter needs a path or a blob","load_error");return{path:R,scale:(I=b.scale)!=null?I:1}}),...A.loras.slice(q.length).map(b=>({path:`/models/${b.name}`,scale:1}))],z=this.getWorkerResources();r.n_gpu_layers===0?z.noWebGPU=!0:ve()&&Ke()&&(z.compat||me())&&this.logger().warn("WebGPU on Firefox is slower than on other browsers, due to a Firefox bug (https://bugzilla.mozilla.org/show_bug.cgi?id=1870699). wllama works around most of it, see https://github.com/ngxson/wllama/issues/296");const $=this.pickRpcWorkers(r,z),T=r.rpc_workers===void 0?this.autoRpcMemMax(A.llm,z):void 0;this.proxy=new Me(z,this.useMultiThread?x:0,(o=this.config.suppressNativeLog)!=null?o:!1,this.logger());let M=(i=r.log_level)!=null?i:2;this.config.suppressNativeLog&&(M=9999);const F=this.proxy,j=[],U=()=>u(this,null,function*(){if(this.proxy===F)yield this.exit();else{yield F.wllamaExit();for(const b of j)yield b.wllamaExit()}});let L;try{const b=yield this.startRpcWorkers($,z,j);yield F.moduleInit(A.all,b),this.logger().debug("Calling wllamaStart...");const I=yield F.wllamaStart();if(!I.success)throw new w(`Error while calling start function, result = ${I}`);if(yield this.checkWasmVersion(I.version),this.logger().debug("Loading model..."),L=yield F.wllamaAction("load",{_name:"load_req",log_level:M,use_mmap:!he(z.compat),use_mlock:!1,n_gpu_layers:(c=r.n_gpu_layers)!=null?c:99999,token_embd_on_gpu:(d=r.token_embd_on_gpu)!=null?d:!0,rpc_mem_max:T,n_ctx:(g=r.n_ctx)!=null?g:1024,n_threads:this.useMultiThread?x:1,n_ctx_auto:!1,mmproj_path:A.mmproj?`/models/${At}`:void 0,model_paths:A.llm.map(R=>`models/${R.name}`),embeddings:r.embeddings,offload_kqv:r.offload_kqv,n_batch:r.n_batch,n_ubatch:r.n_ubatch,pooling_type:r.pooling_type,rope_scaling_type:r.rope_scaling_type,rope_freq_base:r.rope_freq_base,rope_freq_scale:r.rope_freq_scale,yarn_ext_factor:r.yarn_ext_factor,yarn_attn_factor:r.yarn_attn_factor,yarn_beta_fast:r.yarn_beta_fast,yarn_beta_slow:r.yarn_beta_slow,yarn_orig_ctx:r.yarn_orig_ctx,cache_type_k:r.cache_type_k,cache_type_v:r.cache_type_v,n_parallel:(y=r.n_parallel)!=null?y:4,kv_unified:(h=r.kv_unified)!=null?h:!0,flash_attn:r.flash_attn,swa_full:r.swa_full,chat_template:r.chat_template,jinja:r.jinja,reasoning:r.reasoning,image_min_tokens:r.image_min_tokens,image_max_tokens:r.image_max_tokens,warmup:r.warmup,no_kv_offload:r.no_kv_offload,mmproj_offload:r.mmproj_offload,cont_batching:r.cont_batching,n_keep:r.n_keep,ctx_shift:r.ctx_shift,cache_idle_slots:r.cache_idle_slots,n_cache_reuse:r.n_cache_reuse,lora_paths:J.length?J.map(R=>R.path):void 0,lora_scales:J.length?J.map(R=>{var v;return(v=R.scale)!=null?v:1}):void 0,lora_init_without_apply:r.lora_init_without_apply,spec_draft_model:A.draft?`/models/${Ct}`:r.spec_draft_model,spec_draft_ngl:r.spec_draft_ngl,spec_draft_n_max:r.spec_draft_n_max,spec_draft_n_min:r.spec_draft_n_min,spec_draft_p_min:r.spec_draft_p_min,spec_draft_threads:r.spec_draft_threads,spec_draft_threads_batch:r.spec_draft_threads_batch,spec_type:(E=r.spec_type)!=null?E:(f=A.draft)==null?void 0:f.spec_type,spec_ngram_simple_size_n:r.spec_ngram_simple_size_n,spec_ngram_simple_size_m:r.spec_ngram_simple_size_m,spec_ngram_simple_min_hits:r.spec_ngram_simple_min_hits,spec_ngram_mod_n_min:r.spec_ngram_mod_n_min,spec_ngram_mod_n_max:r.spec_ngram_mod_n_max,spec_ngram_mod_n_match:r.spec_ngram_mod_n_match,kv_overrides_keys:r.kv_overrides?Object.keys(r.kv_overrides):void 0,kv_overrides_vals:r.kv_overrides?Object.values(r.kv_overrides):void 0,reasoning_budget_tokens:r.reasoning_budget_tokens,reasoning_budget_message:r.reasoning_budget_message,reasoning_format:r.reasoning_format,skip_chat_parsing:r.skip_chat_parsing,prefill_assistant:r.prefill_assistant}),!L.success&&!L.n_rpc_workers)throw new w("Failed to load model","load_error")}catch(b){throw yield U(),b}if(!L.success){this.logger().debug(`The model does not fit in one wasm instance, using ${L.n_rpc_workers} rpc workers`);const b=this.exitCount;if(yield U(),this.exitCount!==b+1)throw new w("exit() was called while the model was loading","load_error");return yield this.loadModel(_,O(S({},r),{rpc_workers:L.n_rpc_workers}))}const C=O(S({},L),{metadata:{}});for(let b=0;b<L.metadata_key.length;b++)C.metadata[L.metadata_key[b]]=L.metadata_val[b];this.seed=r.seed,this.bosToken=C.token_bos,this.eosToken=C.token_eos,this.eotToken=C.token_eot,this.useEmbeddings=!!r.embeddings,this.useRerank=r.pooling_type=="rank",this.metadata={hparams:{nVocab:C.n_vocab,nCtxTrain:C.n_ctx_train,nEmbd:C.n_embd,nLayer:C.n_layer},meta:C.metadata},this.hasEncoder=!!C.has_encoder,this.decoderStartToken=C.token_decoder_start,this.addBosToken=C.add_bos_token,this.addEosToken=C.add_eos_token,this.chatTemplate=C.metadata["tokenizer.chat_template"],this.loadedContextInfo=C,this.eogTokens=new Set(C.list_tokens_eog),this.mediaMarker=C.media_marker,this.chatTemplateKwargs=(k=r.default_template_kwargs)!=null?k:{},this.logger().debug({loadedCtxInfo:C})})}getLoadedContextInfo(){if(this.checkModelLoaded(),!this.loadedContextInfo)throw new w("Loaded context info is not available");return S({},this.loadedContextInfo)}createEmbedding(e){return u(this,null,function*(){if(this.checkModelLoaded(),!this.useEmbeddings)throw new w("Embeddings is not enabled. Please set it via LoadModelParams.embeddings");if(e.embd_normalize!==void 0&&(!Number.isInteger(e.embd_normalize)||e.embd_normalize<-1))throw new w("embd_normalize must be an integer >= -1","inference_error");const{input:n,files:r}=this.prepareEmbeddingInput(e.input),s=yield this.proxy.wllamaAction("embedding",{_name:"embd_req",data_json:JSON.stringify(O(S({},e),{input:n})),files:r.map(a=>new Uint8Array(a))});if(!s.success)throw new w(s.message||"Model failed to start inference","inference_error");return yield this.getResponse(e,!1,s.req_id)})}createRerank(e){return u(this,null,function*(){var n,r;if(this.checkModelLoaded(),!this.useEmbeddings||!this.useRerank)throw new w("Rerank is not enabled. Please set it via LoadModelParams: embeddings = true and pooling_type = rank");const s=(n=e.top_n)!=null?n:e.documents.length;let a=0;const l=[];for(let o=0;o<e.documents.length;o++){const i=yield this.proxy.wllamaAction("rerank",{_name:"rrnk_req",data_json:JSON.stringify({query:e.query,document:e.documents[o]})});if(!i.success)throw new w("Model failed to start reranking","inference_error");const{score:c,tokens_evaluated:d}=yield this.getSingleResult(i.req_id,"reranking");a+=d,l.push({index:o,score:c})}return l.sort((o,i)=>i.score-o.score),{model:(r=this.getModelMetadata().meta["general.name"])!=null?r:"",object:"list",usage:{prompt_tokens:a,total_tokens:a},results:l.slice(0,s).map(({index:o,score:i})=>({index:o,relevance_score:i}))}})}createSystemOne(e){return u(this,null,function*(){this.checkModelLoaded();const n=yield this.proxy.wllamaAction("systemone",{_name:"sys1_req",data_json:JSON.stringify(e)});if(!n.success)throw new w("Model failed to start systemone","inference_error");return yield this.getSingleResult(n.req_id,"systemone")})}createSpeech(e){return u(this,null,function*(){this.checkModelLoaded();const n=this.getSpeechChunks(e,this.proxy);if(e.stream)return n;try{for(var r=_t(n),s,a,l;s=!(a=yield r.next()).done;s=!1){const o=a.value;if(o.final)return{audio:o.audio,sample_rate:o.sample_rate}}}catch(o){l=[o]}finally{try{s&&(a=r.return)&&(yield a.call(r))}finally{if(l)throw l[0]}}throw new w("No speech result received","inference_error")})}createTranscription(e){return u(this,null,function*(){if(this.checkModelLoaded(),!this.supportInputModality("audio"))throw new w("Audio input is not supported by the loaded model","inference_error");if(e.stream&&e.onData)yield this.createCompletionImpl(e);else return e.stream?yield this.createCompletionGenerator(e):yield this.createCompletionImpl(O(S({},e),{stream:!1}))})}createRealtimeSession(){return u(this,arguments,function*(e={}){this.checkModelLoaded();const n=this.seed!==void 0?{seed:this.seed}:{},r=yield this.proxy.wllamaAction("realtime_start",{_name:"rtst_req",data_json:JSON.stringify(S(S({},n),e))});if(!r.success)throw new w(r.message||"Model failed to start realtime session","inference_error");return new Gn(this.proxy,r.req_id)})}createChatCompletion(e){return u(this,null,function*(){var n;if(Object.keys(this.chatTemplateKwargs).length>0&&(e=O(S({},e),{chat_template_kwargs:S(S({},this.chatTemplateKwargs),(n=e.chat_template_kwargs)!=null?n:{})})),e.stream&&e.onData)yield this.createCompletionImpl(e);else return e.stream?yield this.createCompletionGenerator(e):yield this.createCompletionImpl(O(S({},e),{stream:!1}))})}createCompletion(e){return u(this,null,function*(){if(e.stream&&e.onData)yield this.createCompletionImpl(e);else return e.stream?yield this.createCompletionGenerator(e):yield this.createCompletionImpl(O(S({},e),{stream:!1}))})}createCompletionImpl(e){return u(this,null,function*(){this.checkModelLoaded();const n=!!e.stream,r=!!e.messages,s=!!e.file,a={};this.seed!==void 0&&(a.seed=this.seed);let l=[];if(s){const i=e,{file:c}=i,d=Be(i,["file"]);l=[c];const g={};for(const y of["stream","max_tokens","temperature"])d[y]!==void 0&&(g[y]=String(d[y]));e=S(S({},d),g)}if(r){const i=this.prepareMultimodalInput(e);e=i.params,l=i.files}const o=yield this.proxy.wllamaAction("completion",{_name:"cmpl_req",is_chat:r,is_asr:s,data_json:JSON.stringify(S(S({},e),a)),files:l.map(i=>new Uint8Array(i))});if(!o.success)throw new w("Model failed to start inference","inference_error");return yield this.getResponse(e,n,o.req_id)})}createCompletionGenerator(e){return new Promise(n=>{const r=kn(s=>{this.createCompletionImpl(O(S({},e),{onData:a=>s(a)})).then(()=>s(void 0,!0)).catch(a=>s(void 0,!1,a))});n(r())})}supportInputModality(e){if(this.checkModelLoaded(),e==="image")return!!this.loadedContextInfo.has_image_input;if(e==="audio")return!!this.loadedContextInfo.has_audio_input;if(e==="video")return!!this.loadedContextInfo.has_video_input;throw new w("Unsupported modality: "+e,"unknown_error")}saveSlotState(e=0){return u(this,null,function*(){this.checkModelLoaded();const n=yield this.proxy.wllamaAction("slot_save",{_name:"slsv_req",id_slot:e});if(!n.success)throw new w(n.message||"Failed to save slot state","inference_error");return n.data})}restoreSlotState(e,n=0){return u(this,null,function*(){this.checkModelLoaded();const r=yield this.proxy.wllamaAction("slot_restore",{_name:"slrs_req",id_slot:n,data:e});if(!r.success)throw new w(r.message||"Failed to restore slot state","inference_error");return r.n_tokens})}tokenize(e){return u(this,arguments,function*(n,r={}){var s,a,l;this.checkModelLoaded();const o=yield this.proxy.wllamaAction("tokenize",{_name:"tokn_req",data_json:JSON.stringify({content:n,add_special:(s=r.addSpecial)!=null?s:!1,parse_special:(a=r.parseSpecial)!=null?a:!0,with_pieces:(l=r.withPieces)!=null?l:!1})});return JSON.parse(o.data_json).tokens})}detokenize(e){return u(this,null,function*(){this.checkModelLoaded();const n=yield this.proxy.wllamaAction("detokenize",{_name:"dtkn_req",data_json:JSON.stringify({tokens:e})});return JSON.parse(n.data_json).content})}exit(){return u(this,null,function*(){this.exitCount++;const e=this.proxy,n=this.rpcWorkers;this.proxy=null,this.rpcWorkers=[],yield e?.wllamaExit();for(const r of n)yield r.wllamaExit()})}pickRpcWorkers(e,n){if(e.rpc_workers!==void 0){const r=e.rpc_workers;if(!Number.isInteger(r)||r<0||r>Xe)throw new w(`rpc_workers must be an integer from 0 to ${Xe}`,"load_error");if(e.rpc_workers>0&&!this.useMultiThread)throw new w("rpc_workers needs multi-thread, see the Cross-Origin headers in README","load_error");if(e.rpc_workers>0&&!he(n.compat))throw new w(Te.RPC_NEEDS_ASYNC_READ,"load_error");return e.rpc_workers}return 0}autoRpcMemMax(e,n){const r=e.reduce((s,a)=>s+a.blob.size,0);if(!(r<Ze.autoMinSize)){if(!he(n.compat)){if(r>=wt.maxFileSize)throw new w(Te.RPC_NEEDS_ASYNC_READ,"load_error");return}return this.useMultiThread?Ze.mainMemMax:void 0}}startRpcWorkers(e,n,r){return u(this,null,function*(){var s;if(e<=0)return;const a=16*1024*1024,l=64,o=this.useMultiThread?this.nbThreads:0,i=[];for(let d=0;d<e;d++){const g=5001+d,y=new SharedArrayBuffer(l+2*a),h=new Me(O(S({},n),{noWebGPU:!0}),o,(s=this.config.suppressNativeLog)!=null?s:!1,this.logger());this.rpcWorkers.push(h),r.push(h),yield h.moduleInit([],{env:{},channels:[{port:g,sab:y,role:"server"}]}),yield h.rpcServe(g,Math.max(o,1)),i.push({port:g,sab:y,role:"client"})}return{env:{WLLAMA_RPC_SERVERS:i.map(d=>`127.0.0.1:${d.port}`).join(",")},channels:i}})}testBackendOps(){return u(this,arguments,function*(e=[]){var n;if(!this.pathConfig.default)throw new w('"default" is missing from pathConfig',"load_error");if(!(yield Qe()))throw new w("Multi-threading is required to run backend ops tests, but it is not supported in the current environment.");const r=new Me(this.getWorkerResources(),0,(n=this.config.suppressNativeLog)!=null?n:!1,this.logger());try{yield r.moduleInit([]);const s=yield r.wllamaStart();if(!s.success)throw new w(`Error while calling start function, result = ${s}`);const a=yield r.wllamaAction("test_backend_ops",{_name:"tbop_req",args:["test-backend-ops",...e]});return{retcode:a.retcode,success:a.success}}finally{yield r.wllamaExit()}})}_getDebugInfo(){return u(this,null,function*(){return this.checkModelLoaded(),yield this.proxy.wllamaDebug()})}jsonDecode(e){try{return JSON.parse(e)}catch{throw this.logger().error("Failed to parse JSON:",e),new w("Failed to parse model output","inference_error")}}replaceMedia(e,n){return e.map(r=>{if(r.type==="text")return r;if(!this.mediaMarker)throw new w("Media marker is undefined","inference_error");return n.push(r.data),{type:"text",text:this.mediaMarker}})}prepareMultimodalInput(e){const n=e.messages,r=[],s=[];for(const a of n)Array.isArray(a.content)?r.push(O(S({},a),{content:this.replaceMedia(a.content,s)})):r.push(a);return{params:O(S({},e),{messages:r}),files:s}}prepareEmbeddingInput(e){const n=[],r=o=>typeof o=="object"&&o!==null&&"type"in o&&(o.type==="text"||o.type==="image"),s=o=>Array.isArray(o)&&o.length>0&&o.every(r),a=o=>{if(o.some(c=>c.type==="text"&&typeof c.text!="string"))throw new w('Text input must contain a string in "text"',"inference_error");const i=this.replaceMedia(o,n).map(c=>c.text).join("");if(i.length===0)throw new w("Input content cannot be empty","inference_error");return i};let l=e;if(s(e)?l=a(e):Array.isArray(e)&&e.length>0&&e.every(s)&&(l=e.map(a)),n.length>0&&!this.supportInputModality("image"))throw new w("Image input is not supported by the loaded model","inference_error");return{input:l,files:n}}cancelRequest(e){return u(this,null,function*(){try{yield this.proxy.wllamaAction("cancel",{_name:"cncl_req",req_id:e})}catch(n){this.logger().warn("Failed to cancel request",e,n)}})}getSpeechChunks(e,n){return We(this,null,function*(){const r=e,{speaker_ref:s,abortSignal:a}=r,l=Be(r,["speaker_ref","abortSignal"]);if(a?.aborted)throw new ue;if(this.proxy!==n)throw new w("The model of this speech stream is not loaded anymore","inference_error");const o=this.seed!==void 0?{seed:this.seed}:{},i=yield new V(n.wllamaAction("tts",{_name:"tts__req",data_json:JSON.stringify(S(S({},o),l)),files:s?[new Uint8Array(s)]:[]}));if(!i.success)throw new w(i.message||"Model failed to start speech generation","inference_error");const c=i.req_id,d=()=>u(this,null,function*(){this.proxy===n&&(yield this.cancelRequest(c))}),g=()=>void d();a?.addEventListener("abort",g,{once:!0});let y=!1;try{for(;;){if(a?.aborted)throw new ue;const h=yield new V(n.wllamaAction("get_result",{_name:"gres_req",req_id:c}));if(a?.aborted)throw new ue;if(y=!h.has_more,h.data_json){const f=this.jsonDecode(h.data_json);if(h.is_error)throw new w(f.message||"Unknown speech error","inference_error");yield{audio:h.data_raw.slice().buffer,sample_rate:f.sample_rate,final:f.final}}if(y)return}}finally{a?.removeEventListener("abort",g),y||(yield new V(d()))}})}getSingleResult(e,n){return u(this,null,function*(){let r=!1;try{for(;;){const s=yield this.proxy.wllamaAction("get_result",{_name:"gres_req",req_id:e}),a=s.data_json;if(a&&a.length>0){if(s.is_error){const l=this.jsonDecode(a);throw new w(l.message||`Unknown ${n} error`,"inference_error")}return r=!0,this.jsonDecode(a)}if(!s.has_more){r=!0;break}}throw new w(`No ${n} result received`,"inference_error")}finally{r||(yield this.cancelRequest(e))}})}getResponse(e,n,r){return u(this,null,function*(){var s,a;let l=null,o=!1;try{for(;;){if((s=e.abortSignal)!=null&&s.aborted)throw new ue;const i=yield this.proxy.wllamaAction("get_result",{_name:"gres_req",req_id:r}),c=i.data_json;if(!c||c.length===0){if(i.has_more)continue;o=!0;break}if(c=="null")continue;let d=this.jsonDecode(c);if(l=d,i.is_error)throw this.logger().error("Model returned an error:",d),new w(d.message||"Unknown inference error","inference_error");if(n){Array.isArray(d)||(d=[d]);for(const g of d)(a=e.onData)==null||a.call(e,g),l=g}if(!i.has_more){o=!0;break}}}finally{o||(yield this.cancelRequest(r))}return l})}checkWasmVersion(e){return u(this,null,function*(){const n=s=>s?.split("-").pop();if(n(e)===n(ke))return;const r=`wasm file version (${e??"unknown"}) does not match the expected version (${ke})`;if(this.config.skipVersionCheck){this.logger().warn(r);return}throw yield this.exit(),new w(`${r}. Use the wasm file from the same release, or set skipVersionCheck to ignore this error`,"version_mismatch")})}getWorkerResources(){const e={wasmPath:Je(this.pathConfig.default),compat:!1};return(ve()?!Rt():Mn())&&(this.compat?(this.compat.wasm===it.wasm&&(this.logger().warn("Compatibility mode is activated, using resources from CDN. To use local resources, please refer to @wllama/wllama-compat package."),this.logger().warn("IMPORTANT: Performance will be significantly degraded in compatibility mode.")),e.wasmPath=Je(this.compat.wasm),e.jsPath=this.compat.worker,e.compat=!0):this.logger().warn("Not using compat mode, the browser does not support JSPI or wasm relaxed SIMD: WebGPU and models over 4GB are disabled")),ve()&&!me()&&this.logger().warn('This version of Firefox does not support JSPI, WebGPU and models over 4GB are disabled. Consider updating it, or enabling "javascript.options.wasm_js_promise_integration" in "about:config".'),e}};m(Wt,"RPC_NEEDS_ASYNC_READ","The model does not fit in one wasm instance (4GB): rpc workers need a browser with JSPI, or the compat build (see setCompat)");var Ot=Wt,Hn={default:"https://cdn.jsdelivr.net/npm/@wllama/wllama@4.0.0/esm/wasm/wllama.wasm"},qt=Hn;const zt="https://huggingface.co/sydneyfong/qwen3-english-correction/resolve/main/qwen3-0.6b-english-correction-q8_0.gguf",Jn="You are an English editor. Fix grammar, word choice and phrasing of the given English sentence. Reply with the corrected sentence only, with no explanations. If the sentence is already correct, reply with it unchanged.";let G=null;async function Yn(t){return G=new Ot(qt,{logger:Dt}),(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")&&G.setCompat("default"),await G.loadModelFromUrl(zt,{progressCallback:e=>{t&&t(e.loaded,e.total)}}),G}async function Vn(t){if(!G)throw new Error("Model not loaded");const e=`English sentence: ${t}`;return(await G.createChatCompletion({messages:[{role:"system",content:Jn},{role:"user",content:e}],max_tokens:80,temperature:0})).choices[0].message.content.trim()}async function Qn(){G&&await G.cacheManager.clear()}async function Kn(t){return G=new Ot(qt,{logger:Dt}),(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")&&G.setCompat("default"),await G.loadModelFromUrl(zt,{progressCallback:e=>{t&&t(e.loaded,e.total)}}),G}function Xn(t){t=t.replace(/\r\n/g,`
`).replace(/\n{3,}/g,`

`);const e=t.split(/\n\n+/),n=[];for(const r of e){if(!r.trim())continue;const s=r.trim(),a=[];let l=0;const o=/(?<=[.!?])\s+(?=[A-Z"'(\u4e00-\u9fff])/g;let i;for(;(i=o.exec(s))!==null;)a.push(s.slice(l,i.index)),l=i.index+i[0].length;a.push(s.slice(l));for(const c of a){const d=c.trim();d&&n.push(d)}}return n}function Zn(t){return!(!/[a-zA-Z\u4e00-\u9fff]/.test(t)||t.length<3||/^[\d\s\+\-\*\/\.\=%\(\)]+$/.test(t))}class er{diff(e,n,r={}){let s;typeof r=="function"?(s=r,r={}):"callback"in r&&(s=r.callback);const a=this.castInput(e,r),l=this.castInput(n,r),o=this.removeEmpty(this.tokenize(a,r)),i=this.removeEmpty(this.tokenize(l,r));return this.diffWithOptionsObj(o,i,r,s)}diffWithOptionsObj(e,n,r,s){var a;const l=p=>{if(p=this.postProcess(p,r),s){setTimeout(function(){s(p)},0);return}else return p},o=n.length,i=e.length;let c=1,d=o+i;r.maxEditLength!=null&&(d=Math.min(d,r.maxEditLength));const g=(a=r.timeout)!==null&&a!==void 0?a:1/0,y=Date.now()+g,h=[{oldPos:-1,lastComponent:void 0}];let f=this.extractCommon(h[0],n,e,0,r);if(h[0].oldPos+1>=i&&f+1>=o)return l(this.buildValues(h[0].lastComponent,n,e));let E=-1/0,k=1/0;const _=()=>{for(let p=Math.max(E,-c);p<=Math.min(k,c);p+=2){let N;const x=h[p-1],P=h[p+1];x&&(h[p-1]=void 0);let q=!1;if(P){const D=P.oldPos-p;q=P&&0<=D&&D<o}const A=x&&x.oldPos+1<i;if(!q&&!A){h[p]=void 0;continue}if(!A||q&&x.oldPos<P.oldPos?N=this.addToPath(P,!0,!1,0,r):N=this.addToPath(x,!1,!0,1,r),f=this.extractCommon(N,n,e,p,r),N.oldPos+1>=i&&f+1>=o)return l(this.buildValues(N.lastComponent,n,e))||!0;h[p]=N,N.oldPos+1>=i&&(k=Math.min(k,p-1)),f+1>=o&&(E=Math.max(E,p+1))}c++};if(s)(function p(){setTimeout(function(){if(c>d||Date.now()>y)return s(void 0);_()||p()},0)})();else for(;c<=d&&Date.now()<=y;){const p=_();if(p)return p}}addToPath(e,n,r,s,a){const l=e.lastComponent;return l&&!a.oneChangePerToken&&l.added===n&&l.removed===r?{oldPos:e.oldPos+s,lastComponent:{count:l.count+1,added:n,removed:r,previousComponent:l.previousComponent}}:{oldPos:e.oldPos+s,lastComponent:{count:1,added:n,removed:r,previousComponent:l}}}extractCommon(e,n,r,s,a){const l=n.length,o=r.length;let i=e.oldPos,c=i-s,d=0;for(;c+1<l&&i+1<o&&this.equals(r[i+1],n[c+1],a);)c++,i++,d++,a.oneChangePerToken&&(e.lastComponent={count:1,previousComponent:e.lastComponent,added:!1,removed:!1});return d&&!a.oneChangePerToken&&(e.lastComponent={count:d,previousComponent:e.lastComponent,added:!1,removed:!1}),e.oldPos=i,c}equals(e,n,r){return r.comparator?r.comparator(e,n):e===n||!!r.ignoreCase&&e.toLowerCase()===n.toLowerCase()}removeEmpty(e){const n=[];for(let r=0;r<e.length;r++)e[r]&&n.push(e[r]);return n}castInput(e,n){return e}tokenize(e,n){return Array.from(e)}join(e){return e.join("")}postProcess(e,n){return e}get useLongestToken(){return!1}buildValues(e,n,r){const s=[];let a;for(;e;)s.push(e),a=e.previousComponent,delete e.previousComponent,e=a;s.reverse();const l=s.length;let o=0,i=0,c=0;for(;o<l;o++){const d=s[o];if(d.removed)d.value=this.join(r.slice(c,c+d.count)),c+=d.count;else{if(!d.added&&this.useLongestToken){let g=n.slice(i,i+d.count);g=g.map(function(y,h){const f=r[c+h];return f.length>y.length?f:y}),d.value=this.join(g)}else d.value=this.join(n.slice(i,i+d.count));i+=d.count,d.added||(c+=d.count)}}return s}}function ut(t,e){let n;for(n=0;n<t.length&&n<e.length;n++)if(t[n]!=e[n])return t.slice(0,n);return t.slice(0,n)}function dt(t,e){let n;if(!t||!e||t[t.length-1]!=e[e.length-1])return"";for(n=0;n<t.length&&n<e.length;n++)if(t[t.length-(n+1)]!=e[e.length-(n+1)])return t.slice(-n);return t.slice(-n)}function Le(t,e,n){if(t.slice(0,e.length)!=e)throw Error(`string ${JSON.stringify(t)} doesn't start with prefix ${JSON.stringify(e)}; this is a bug`);return n+t.slice(e.length)}function Ue(t,e,n){if(!e)return t+n;if(t.slice(-e.length)!=e)throw Error(`string ${JSON.stringify(t)} doesn't end with suffix ${JSON.stringify(e)}; this is a bug`);return t.slice(0,-e.length)+n}function se(t,e){return Le(t,e,"")}function de(t,e){return Ue(t,e,"")}function ht(t,e){return e.slice(0,tr(t,e))}function tr(t,e){let n=0;t.length>e.length&&(n=t.length-e.length);let r=e.length;t.length<e.length&&(r=t.length);const s=Array(r);let a=0;s[0]=0;for(let l=1;l<r;l++){for(e[l]==e[a]?s[l]=s[a]:s[l]=a;a>0&&e[l]!=e[a];)a=s[a];e[l]==e[a]&&a++}a=0;for(let l=n;l<t.length;l++){for(;a>0&&t[l]!=e[a];)a=s[a];t[l]==e[a]&&a++}return a}function $t(t,e){const n=[];for(const r of Array.from(e.segment(t))){const s=r.segment;n.length&&/\s/.test(n[n.length-1])&&/\s/.test(s)?n[n.length-1]+=s:n.push(s)}return n}function De(t,e){if(e)return le(t,e)[1];let n;for(n=t.length-1;n>=0&&t[n].match(/\s/);n--);return t.substring(n+1)}function X(t,e){if(e)return le(t,e)[0];const n=t.match(/^\s*/);return n?n[0]:""}function le(t,e){if(!e)return[X(t),De(t)];if(e.resolvedOptions().granularity!="word")throw new Error('The segmenter passed must have a granularity of "word"');const n=$t(t,e),r=n[0],s=n[n.length-1],a=/\s/.test(r)?r:"",l=/\s/.test(s)?s:"";return[a,l]}const ft="a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}",nr=new RegExp(`[${ft}]+|\\s+|[^${ft}]`,"ug");class rr extends er{equals(e,n,r){return r.ignoreCase&&(e=e.toLowerCase(),n=n.toLowerCase()),e.trim()===n.trim()}tokenize(e,n={}){let r;if(n.intlSegmenter){const l=n.intlSegmenter;if(l.resolvedOptions().granularity!="word")throw new Error('The segmenter passed must have a granularity of "word"');r=$t(e,l)}else r=e.match(nr)||[];const s=[];let a=null;return r.forEach(l=>{/\s/.test(l)?a==null?s.push(l):s.push(s.pop()+l):a!=null&&/\s/.test(a)?s[s.length-1]==a?s.push(s.pop()+l):s.push(a+l):s.push(l),a=l}),s}join(e){return e.map((n,r)=>r==0?n:n.replace(/^\s+/,"")).join("")}postProcess(e,n){if(!e||n.oneChangePerToken)return e;let r=null,s=null,a=null;return e.forEach(l=>{l.added?s=l:l.removed?a=l:((s||a)&&mt(r,a,s,l,n.intlSegmenter),r=l,s=null,a=null)}),(s||a)&&mt(r,a,s,null,n.intlSegmenter),e}}const sr=new rr;function ar(t,e,n){return sr.diff(t,e,n)}function mt(t,e,n,r,s){if(e&&n){const[a,l]=le(e.value,s),[o,i]=le(n.value,s);if(t){const c=ut(a,o);t.value=Ue(t.value,o,c),e.value=se(e.value,c),n.value=se(n.value,c)}if(r){const c=dt(l,i);r.value=Le(r.value,i,c),e.value=de(e.value,c),n.value=de(n.value,c)}}else if(n){if(t){const a=X(n.value,s);n.value=n.value.substring(a.length)}if(r){const a=X(r.value,s);r.value=r.value.substring(a.length)}}else if(t&&r){const a=X(r.value,s),[l,o]=le(e.value,s),i=ut(a,l);e.value=se(e.value,i);const c=dt(se(a,i),o);e.value=de(e.value,c),r.value=Le(r.value,a,c),t.value=Ue(t.value,a,a.slice(0,a.length-c.length))}else if(r){const a=X(r.value,s),l=De(e.value,s),o=ht(l,a);e.value=de(e.value,o)}else if(t){const a=De(t.value,s),l=X(e.value,s),o=ht(a,l);e.value=se(e.value,o)}}const lr=document.getElementById("status-indicator"),ge=document.getElementById("status-text"),or=document.getElementById("status-progress"),qe=document.getElementById("status-progress-fill"),_e=document.getElementById("input-text"),oe=document.getElementById("btn-correct"),ze=document.getElementById("btn-clear"),$e=document.getElementById("btn-cache"),Z=document.getElementById("output-area");let we=!1;function H(t,e,n=!1){lr.className=`status-indicator ${t}`,ge.textContent=e,or.classList.toggle("hidden",!n),n&&(qe.style.width="0%")}function ee(){_e.disabled=!1,oe.disabled=!1,ze.disabled=!1,$e.disabled=!1}function je(){_e.disabled=!0,oe.disabled=!0,ze.disabled=!0,$e.disabled=!0}async function ir(){H("loading","Downloading model (~600MB, one-time)…",!0);try{await Yn((t,e)=>{if(e>0){const n=Math.round(t/e*100);qe.style.width=`${n}%`,ge.textContent=`Downloading model… ${n}%`}}),we=!0,H("ready","Model loaded and ready."),ee()}catch(t){console.error("Failed to load model:",t),H("error",`Failed to load model: ${t.message}`)}}function cr(t,e){const n=ar(t,e),r=document.createDocumentFragment();for(const s of n)if(s.added){const a=document.createElement("span");a.className="diff-add",a.textContent=s.value,r.appendChild(a)}else if(s.removed){const a=document.createElement("span");a.className="diff-del",a.textContent=s.value,r.appendChild(a)}else r.appendChild(document.createTextNode(s.value));return r}function ur(t){if(Z.innerHTML="",t.length===0){Z.innerHTML='<p class="placeholder-text">No correctable sentences found.</p>';return}for(const{original:e,corrected:n,changed:r}of t){const s=document.createElement("div");s.className=`sentence-card ${r?"corrected":"unchanged"}`;const a=document.createElement("div");a.className=`badge ${r?"fixed":"ok"}`,a.textContent=r?"FIXED":"OK";const l=document.createElement("div");l.className="corrected-text",r?l.appendChild(cr(e,n)):l.textContent=n,s.appendChild(a),s.appendChild(l),Z.appendChild(s)}}async function dr(){if(!we){await hr();return}const t=_e.value.trim();if(!t)return;const e=Xn(t).filter(Zn);if(e.length===0){Z.innerHTML='<p class="placeholder-text">No correctable sentences found.</p>';return}je(),H("working",`Correcting ${e.length} sentence(s)…`),Z.innerHTML='<p class="placeholder-text">Working…</p>';const n=[];try{for(let r=0;r<e.length;r++){const s=e[r];ge.textContent=`Correcting ${r+1}/${e.length}: ${s.slice(0,60)}…`;let a;try{a=await Vn(s)}catch(o){console.error(`Failed to correct: ${s}`,o),a=s}a=a.split(`
`)[0].trim(),(a.startsWith('"')&&a.endsWith('"')||a.startsWith("'")&&a.endsWith("'"))&&(a=a.slice(1,-1));const l=a!==s;n.push({original:s,corrected:a,changed:l}),ur(n)}H("ready",`Done. ${n.filter(r=>r.changed).length} sentence(s) corrected.`)}catch(r){console.error("Correction failed:",r),H("error",`Error: ${r.message}`)}ee()}async function hr(){je(),H("loading","Downloading model (~600MB)…",!0);try{await Kn((t,e)=>{if(e>0){const n=Math.round(t/e*100);qe.style.width=`${n}%`,ge.textContent=`Downloading model… ${n}%`}}),we=!0,oe.textContent="Correct",H("ready","Model loaded and ready."),ee()}catch(t){console.error("Failed to reload model:",t),H("error",`Error: ${t.message}`),ee()}}function fr(){_e.value="",Z.innerHTML='<p class="placeholder-text">Corrections will appear here.</p>'}async function mr(){je(),H("loading","Clearing cache…");try{await Qn(),we=!1,oe.textContent="Reload model",H("ready",'Cache cleared. Click "Reload model" to re-download.'),ee()}catch(t){console.error("Failed to clear cache:",t),H("error",`Error: ${t.message}`),ee()}}oe.addEventListener("click",dr);ze.addEventListener("click",fr);$e.addEventListener("click",mr);ir();
