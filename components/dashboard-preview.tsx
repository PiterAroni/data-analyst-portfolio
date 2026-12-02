export function DashboardPreview({variant="retail"}:{variant?:"retail"|"helpdesk"}) {
 const values = variant === "retail" ? [34,58,44,72,63,84,67] : [58,39,68,49,74,56,79];
 return <div className="dashboard-preview" aria-hidden="true"><div className="preview-heading"><span className="preview-dot"/><span className="preview-line"/><span className="preview-line short"/></div><div className="preview-metrics"><i/><i/><i/></div><div className="preview-chart">{values.map((h,i)=><span key={i} style={{height:`${h}%`}}/>)}</div><div className="preview-footer"><span/><span/><span/></div></div>
}
