
export default function Footer() {

  return <footer className={"site-footer [flex-shrink:0] relative z-[2] [html[data-theme=mario]_&]:relative [html[data-theme=mario]_&]:z-[3] [html[data-theme=mario]_&]:hidden!"}><div className={"footer-inner max-w-[1504px] m-auto min-h-[70px] p-[12px_clamp(20px,4.7vw,76px)] flex items-center justify-between gap-[20px] [border-top:1px_solid_var(--border)] text-[11px] [color:var(--muted)] [html[data-theme=mario]_&]:[border-top:4px_solid_#342b4b] [html[data-theme=mario]_&]:[background:rgba(255,248,219,.87)] [html[data-theme=mario]_&]:[color:#4f465a] [html[data-theme=mario]_&]:min-h-[65px] max-[620px]:min-h-[65px] max-[620px]:[padding-inline:21px] max-[620px]:flex-wrap max-[620px]:gap-[10px] max-[620px]:[&>span:nth-child(2)]:text-[10px]"}>
    <span className={"footer-logo text-[22px] font-black tracking-[-.12em] [color:var(--text)] leading-[1] [&_span]:[color:var(--accent)] [html[data-theme=mario]_&_span]:[color:#d74345]"}>AR<span>.</span></span>
    
    <span className={"footer-right flex items-center gap-[9px] text-[9px] [font-family:var(--font-mono)] tracking-[.08em] [white-space:nowrap] [&_i]:w-[5px] [&_i]:h-[5px] [&_i]:[background:var(--accent)] [&_i]:rounded-full max-[620px]:text-[8px] max-[380px]:hidden"}>© {new Date().getFullYear()} <i /> FRONTEND EXPERIENCE</span>
  </div></footer>;
}
