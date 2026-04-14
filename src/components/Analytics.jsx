import React, { useRef, useEffect, useState } from 'react';
import { Chart } from 'chart.js/auto';

const MONTHS_CHART = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
const UNITS_DATA = [234, 265, 330, 364, 278, 312];
const AMOUNT_DATA = [1398, 1567, 1923, 2103, 1654, 1842];

function Analytics() {
  const barRef = useRef();
  const lineRef = useRef();
  const pieRef = useRef();
  const barChart = useRef();
  const lineChart = useRef();
  const pieChart = useRef();
  const [chartType, setChartType] = useState('units');

  useEffect(() => {
    if(barChart.current) barChart.current.destroy();
    barChart.current = new Chart(barRef.current, {
      type:'bar',
      data:{
        labels: MONTHS_CHART,
        datasets:[{
          label: chartType==='units'?'Units (kWh)':'Amount (₹)',
          data: chartType==='units'?UNITS_DATA:AMOUNT_DATA,
          backgroundColor: MONTHS_CHART.map((_,i)=> i===5?'rgba(245,158,11,0.9)':'rgba(59,130,246,0.7)'),
          borderColor: MONTHS_CHART.map((_,i)=> i===5?'#f59e0b':'#3b82f6'),
          borderWidth:2, borderRadius:8,
        }]
      },
      options:{
        responsive:true,
        plugins:{
          legend:{labels:{color:'#64748b',font:{size:12}}},
          tooltip:{callbacks:{label:ctx=> chartType==='units'?`${ctx.raw} kWh`:`₹${ctx.raw.toLocaleString()}`}},
        },
        scales:{
          x:{ticks:{color:'#64748b'},grid:{display:false}},
          y:{ticks:{color:'#64748b'},grid:{color:'rgba(100,116,139,0.1)'}},
        }
      }
    });

    if(lineChart.current) lineChart.current.destroy();
    lineChart.current = new Chart(lineRef.current, {
      type:'line',
      data:{
        labels:MONTHS_CHART,
        datasets:[
          { label:'Units (kWh)', data:UNITS_DATA, borderColor:'#3b82f6', backgroundColor:'rgba(59,130,246,0.08)', fill:true, tension:0.4, borderWidth:2.5, pointBackgroundColor:'#3b82f6', pointRadius:4 },
          { label:'Amount (₹/10)', data:AMOUNT_DATA.map(v=>Math.round(v/10)), borderColor:'#f59e0b', backgroundColor:'rgba(245,158,11,0.06)', fill:true, tension:0.4, borderWidth:2.5, pointBackgroundColor:'#f59e0b', pointRadius:4 },
        ]
      },
      options:{
        responsive:true,
        plugins:{ legend:{labels:{color:'#64748b'}} },
        scales:{
          x:{ticks:{color:'#64748b'},grid:{color:'rgba(100,116,139,0.08)'}},
          y:{ticks:{color:'#64748b'},grid:{color:'rgba(100,116,139,0.08)'}},
        }
      }
    });

    if(pieChart.current) pieChart.current.destroy();
    pieChart.current = new Chart(pieRef.current, {
      type:'doughnut',
      data:{
        labels:['Energy Charges','Fixed Charges','Taxes','Misc'],
        datasets:[{
          data:[68,10,12,10],
          backgroundColor:['rgba(59,130,246,0.85)','rgba(245,158,11,0.85)','rgba(239,68,68,0.85)','rgba(16,185,129,0.85)'],
          borderColor:'transparent', borderWidth:0, hoverOffset:8,
        }]
      },
      options:{
        responsive:true,
        plugins:{
          legend:{position:'bottom',labels:{color:'#64748b',padding:15,font:{size:11}}},
        },
        cutout:'70%',
      }
    });

    return ()=>{
      barChart.current?.destroy();
      lineChart.current?.destroy();
      pieChart.current?.destroy();
    };
  }, [chartType]);

  return (
    <div className="section" id="analytics">
      <div className="section-title" style={{marginBottom:'1.5rem'}}>📊 Usage <span>Analytics</span></div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))',gap:'1.5rem',marginBottom:'1.5rem'}}>
        <div className="card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
            <div style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'0.95rem'}}>Monthly Comparison</div>
            <div style={{display:'flex',gap:'0.4rem'}}>
              {[['units','⚡ Units'],['amount','💰 Amount']].map(([t,l])=>(
                <button key={t} onClick={()=>setChartType(t)}
                  style={{padding:'0.3rem 0.8rem',borderRadius:'8px',border:'1.5px solid',fontSize:'0.78rem',fontWeight:700,cursor:'pointer',fontFamily:'Plus Jakarta Sans,sans-serif',
                    borderColor:chartType===t?'var(--accent2)':'var(--border)',
                    background:chartType===t?'rgba(59,130,246,0.1)':'transparent',
                    color:chartType===t?'var(--accent2)':'var(--text-dim)'
                  }}>{l}</button>
              ))}
            </div>
          </div>
          <div className="chart-wrapper">
            <canvas ref={barRef}/>
          </div>
        </div>

        <div className="card">
          <div style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'0.95rem',marginBottom:'1rem'}}>Bill Cost Breakdown</div>
          <div className="chart-wrapper">
            <canvas ref={pieRef}/>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'0.95rem',marginBottom:'1rem'}}>📈 6-Month Trend Analysis</div>
        <div className="chart-wrapper" style={{height:'220px'}}>
          <canvas ref={lineRef}/>
        </div>
      </div>
    </div>
  );
}

export default Analytics;