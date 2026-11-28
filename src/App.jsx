import React, { useMemo, useState } from "react";
import {
  Activity, BookOpen, ChevronDown, ChevronRight, CircleHelp, Code2,
  CodeXml, Command, FileCode2, Flame, LayoutDashboard, LogOut, Menu,
  Play, Search, Settings, ShieldCheck, Sparkles, Trophy, Users, X,
  CheckCircle2, Clock3, Terminal, Zap, Filter, Bell, Plus, ArrowUpRight
} from "lucide-react";

const initialProblems = [
  { id:"C001", title:"Tổng hai số nguyên", topic:"Biến & kiểu dữ liệu", level:"Dễ", points:100, solved:true, rate:"92%" },
  { id:"C002", title:"Kiểm tra số chẵn lẻ", topic:"Câu lệnh điều kiện", level:"Dễ", points:100, solved:true, rate:"87%" },
  { id:"C003", title:"Tính tổng từ 1 đến N", topic:"Vòng lặp", level:"Dễ", points:150, solved:false, rate:"78%" },
  { id:"C004", title:"Tìm phần tử lớn nhất", topic:"Mảng một chiều", level:"Trung bình", points:200, solved:false, rate:"64%" },
  { id:"C005", title:"Đảo ngược chuỗi", topic:"Chuỗi ký tự", level:"Trung bình", points:250, solved:false, rate:"51%" },
  { id:"C006", title:"Đếm số lần xuất hiện", topic:"Mảng một chiều", level:"Trung bình", points:250, solved:false, rate:"43%" },
  { id:"C007", title:"Tìm kiếm nhị phân", topic:"Thuật toán", level:"Khó", points:400, solved:false, rate:"29%" },
  { id:"C008", title:"Đệ quy tính giai thừa", topic:"Đệ quy", level:"Khó", points:400, solved:false, rate:"35%" }
];

const starterCode = `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    int sum = a + b;
    printf("%d", sum);

    return 0;
}`;

function App() {
  const [page, setPage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [problems, setProblems] = useState(initialProblems);
  const [selected, setSelected] = useState(initialProblems[0]);
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("Tất cả độ khó");
  const [language, setLanguage] = useState("C (GCC)");
  const [code, setCode] = useState(starterCode);
  const [input, setInput] = useState("5 7");
  const [result, setResult] = useState(null);
  const [notice, setNotice] = useState("");

  const solved = problems.filter(p => p.solved).length;
  const filtered = useMemo(() => problems.filter(p =>
    (p.title.toLowerCase().includes(query.toLowerCase()) || p.id.toLowerCase().includes(query.toLowerCase()) || p.topic.toLowerCase().includes(query.toLowerCase())) &&
    (level === "Tất cả độ khó" || p.level === level)
  ), [problems, query, level]);

  const go = (name) => { setPage(name); setMobileOpen(false); setNotice(""); };
  const openProblem = (p) => {
    setSelected(p);
    setCode(p.id === "C001" ? starterCode : `#include <stdio.h>\n\nint main() {\n    // Viet loi giai cua ban tai day\n    return 0;\n}`);
    setInput(p.id === "C001" ? "5 7" : "");
    setResult(null);
    go("Làm bài");
  };
  const runCode = () => {
    if (selected.id === "C001" && input.trim() === "5 7") {
      setResult({kind:"success", title:"Chạy thử thành công", detail:"Output: 12", time:"0.01s"});
    } else {
      setResult({kind:"info", title:"Đã chạy thử (chế độ demo)", detail:"Bản xem trước chưa biên dịch mã nguồn thật. Kết nối Judge0 ở backend để thực thi an toàn.", time:"—"});
    }
  };
  const submitCode = () => {
    if (selected.id === "C001" && code.includes("a + b") && code.includes("printf")) {
      setProblems(prev => prev.map(p => p.id === selected.id ? {...p, solved:true} : p));
      setResult({kind:"success", title:"Accepted · 100/100 điểm", detail:"10/10 test cases passed", time:"0.01s"});
    } else {
      setResult({kind:"info", title:"Đã ghi nhận bài nộp demo", detail:"Kết quả minh họa. Judge Engine thật cần được cấu hình ở backend.", time:"—"});
    }
  };

  const navGroups = [
    {label:"TỔNG QUAN", items:[["Dashboard",LayoutDashboard],["Bài tập",BookOpen],["Cuộc thi",Trophy]]},
    {label:"CÁ NHÂN", items:[["Tiến độ học tập",Activity],["Bảng xếp hạng",Users]]},
  ];

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
      <div className="brand"><div className="brand-mark"><Code2 size={21}/></div><div><b>CPC</b><small>CODING CHALLENGE</small></div><button className="mobile-close" onClick={()=>setMobileOpen(false)}><X size={18}/></button></div>
      <div className="workspace"><div className="workspace-icon">CS</div><div><b>Computer Science</b><small>Không gian học tập</small></div><ChevronDown size={15}/></div>
      {navGroups.map(group=><div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(([name,Icon])=><button key={name} className={`nav-item ${page===name || (name==="Bài tập" && page==="Làm bài") ? "active":""}`} onClick={()=>go(name)}><Icon size={18}/><span>{name}</span>{name==="Cuộc thi" && <span className="nav-dot"/>}</button>)}</div>)}
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Cần trợ giúp?</b><p>Khám phá hướng dẫn sử dụng CPC.</p><button onClick={()=>setNotice("Trung tâm trợ giúp sẽ được bổ sung trong phiên bản tiếp theo.")}>Xem hướng dẫn <ArrowUpRight size={14}/></button></div><button className="nav-item" onClick={()=>setNotice("Cài đặt tài khoản đang ở chế độ demo.")}><Settings size={18}/> Cài đặt</button><button className="nav-item" onClick={()=>setNotice("Đây là bản demo, chưa có phiên đăng nhập thật.")}><LogOut size={18}/> Đăng xuất</button></div>
    </aside>
    {mobileOpen && <div className="scrim" onClick={()=>setMobileOpen(false)}/>}
    <main className="main">
      <header className="topbar"><button className="menu-btn" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="breadcrumb">Không gian học tập <ChevronRight size={14}/> <b>{page}</b></div><div className="top-actions"><button className="icon-btn" onClick={()=>setNotice("Bạn hiện không có thông báo mới.")}><Bell size={18}/></button><div className="profile"><div className="avatar">NA</div><div><b>Nguyễn An</b><small>Sinh viên</small></div><ChevronDown size={15}/></div></div></header>
      <div className="content">
        {notice && <div className="notice"><CheckCircle2 size={16}/>{notice}<button onClick={()=>setNotice("")}><X size={15}/></button></div>}
        {page==="Dashboard" && <Dashboard solved={solved} problems={problems} go={go} openProblem={openProblem}/>}
        {page==="Bài tập" && <ProblemList problems={filtered} query={query} setQuery={setQuery} level={level} setLevel={setLevel} openProblem={openProblem}/>}
        {page==="Làm bài" && <ProblemWorkspace selected={selected} language={language} setLanguage={setLanguage} code={code} setCode={setCode} input={input} setInput={setInput} result={result} runCode={runCode} submitCode={submitCode} go={go}/>}
        {page==="Cuộc thi" && <Contests/>}
        {page==="Tiến độ học tập" && <Progress solved={solved} problems={problems}/>}
        {page==="Bảng xếp hạng" && <Leaderboard/>}
      </div>
      <footer className="footer"><span>© 2026 CPC – Coding Practice Challenge</span><span><ShieldCheck size={14}/> Học tập an toàn · Không sử dụng AI</span></footer>
    </main>
  </div>;
}

function PageHeading({eyebrow,title,description,action}) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
function Dashboard({solved,problems,go,openProblem}) {
  const cards = [{label:"Bài đã giải",value:`${solved}`,sub:"Trên tổng 120 bài tập",icon:CheckCircle2,color:"green"},{label:"Điểm tích lũy",value:"1,250",sub:"+120 điểm tuần này",icon:Zap,color:"purple"},{label:"Chuỗi ngày học",value:"5 ngày",sub:"Tiếp tục phát huy nhé!",icon:Flame,color:"orange"},{label:"Thứ hạng",value:"#24",sub:"Trong cộng đồng CPC",icon:Trophy,color:"blue"}];
  return <>
    <PageHeading eyebrow="THỨ SÁU, 28 THÁNG 11, 2026" title="Chào buổi sáng, Nguyễn An 👋" description="Sẵn sàng chinh phục thử thách lập trình hôm nay chưa?" action={<button className="primary-btn" onClick={()=>go("Bài tập")}><CodeXml size={17}/> Luyện tập ngay</button>}/>
    <section className="hero"><div className="hero-copy"><div className="hero-tag"><Sparkles size={14}/> DAILY CHALLENGE</div><h2>Thử thách hôm nay:<br/><span>Sum of Array</span></h2><p>Tính tổng các phần tử trong mảng số nguyên. Một bài tập nhỏ để khởi động tư duy logic của bạn.</p><div className="hero-meta"><span><span className="meta-dot"/> Dễ</span><span>•</span><span>+20 XP</span><span>•</span><span>10 phút</span></div><button className="hero-btn" onClick={()=>openProblem(problems[2])}>Giải thử thách <ChevronRight size={17}/></button></div><div className="hero-art"><div className="code-window"><div className="window-top"><i/><i/><i/><span>solution.c</span></div><pre><em>#include</em> <b>&lt;stdio.h&gt;</b>{"\n\n"}<strong>int</strong> main() {"{"}{"\n"}  <strong>int</strong> sum = 0;{"\n"}  <strong>for</strong> (int i=0; i&lt;n; i++) {"{"}{"\n"}    sum += arr[i];{"\n"}  {"}"}{"\n"}  printf(<b>"%d"</b>, sum);{"\n"}  <strong>return</strong> 0;{"\n"}{"}"}</pre><div className="code-success"><CheckCircle2 size={15}/> All tests passed</div></div><div className="float-chip"><Zap size={16}/> +20 XP</div></div></section>
    <div className="stat-grid">{cards.map(({label,value,sub,icon:Icon,color})=><div className="stat-card" key={label}><div className={`stat-icon ${color}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-sub">{sub}</div></div>)}</div>
    <div className="section-grid"><section className="panel"><div className="panel-head"><div><h3>Tiếp tục luyện tập</h3><p>Những bài tập dành cho bạn</p></div><button className="text-btn" onClick={()=>go("Bài tập")}>Xem tất cả <ChevronRight size={15}/></button></div><div className="mini-problems">{problems.slice(0,4).map(p=><button className="mini-problem" key={p.id} onClick={()=>openProblem(p)}><div className="problem-symbol"><Code2 size={17}/></div><div className="mini-info"><b>{p.title}</b><small>{p.id} · {p.topic}</small></div><span className={`level ${p.level==="Dễ"?"easy":p.level==="Khó"?"hard":"medium"}`}>{p.level}</span>{p.solved?<CheckCircle2 className="solved-icon" size={18}/>:<ChevronRight size={17} className="muted"/>}</button>)}</div></section><section className="panel progress-panel"><div className="panel-head"><div><h3>Mục tiêu tuần này</h3><p>Kiên trì mỗi ngày một chút</p></div><span className="goal-icon"><Trophy size={18}/></span></div><div className="goal-number"><b>8</b><span>/ 12 bài tập</span></div><div className="progress-track"><div style={{width:"66%"}}/></div><div className="progress-foot"><span>66% hoàn thành</span><b>+80 XP khi đạt mục tiêu</b></div><div className="week-days">{["T2","T3","T4","T5","T6","T7","CN"].map((d,i)=><div key={d} className={i<5?"day done":"day"}><span>{d}</span><i>{i<5?<CheckCircle2 size={15}/>:<span/>}</i></div>)}</div><div className="tip"><Sparkles size={16}/><span><b>Mẹo nhỏ:</b> Hãy luyện tập đều đặn 20 phút mỗi ngày để duy trì chuỗi học tập!</span></div></section></div>
  </>;
}
function ProblemList({problems,query,setQuery,level,setLevel,openProblem}) {
  return <><PageHeading eyebrow="THƯ VIỆN BÀI TẬP" title="Khám phá bài tập" description="Chọn thử thách phù hợp và nâng cao kỹ năng lập trình của bạn." action={<div className="total-pill"><BookOpen size={16}/> 120 bài tập</div>}/><div className="filter-bar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Tìm tên bài tập, mã bài hoặc chủ đề..."/></div><div className="select-wrap"><Filter size={16}/><select value={level} onChange={e=>setLevel(e.target.value)}><option>Tất cả độ khó</option><option>Dễ</option><option>Trung bình</option><option>Khó</option></select><ChevronDown size={14}/></div></div><div className="panel table-panel"><div className="table-top"><b>Danh sách bài tập</b><span>{problems.length} kết quả</span></div><div className="problem-table"><div className="table-row table-header"><span>MÃ BÀI</span><span>TÊN BÀI TẬP</span><span>CHỦ ĐỀ</span><span>ĐỘ KHÓ</span><span>ĐIỂM</span><span>TRẠNG THÁI</span></div>{problems.map(p=><button className="table-row problem-row" key={p.id} onClick={()=>openProblem(p)}><span className="code-id">{p.id}</span><b>{p.title}</b><span className="topic">{p.topic}</span><span><i className={`level ${p.level==="Dễ"?"easy":p.level==="Khó"?"hard":"medium"}`}>{p.level}</i></span><span className="points">{p.points} XP</span><span>{p.solved?<span className="status solved"><CheckCircle2 size={14}/> Đã giải</span>:<span className="status unsolved">Chưa giải</span>}</span></button>)}</div>{problems.length===0&&<div className="empty">Không tìm thấy bài tập phù hợp.</div>}</div></>;
}
function ProblemWorkspace({selected,language,setLanguage,code,setCode,input,setInput,result,runCode,submitCode,go}) {
  return <><div className="workspace-heading"><button className="back-link" onClick={()=>go("Bài tập")}>← Danh sách bài tập</button><div className="workspace-title"><div><span className="code-id">{selected.id}</span><h1>{selected.title}</h1></div><span className={`level ${selected.level==="Dễ"?"easy":selected.level==="Khó"?"hard":"medium"}`}>{selected.level}</span></div></div><div className="coding-layout"><section className="panel statement"><div className="tab-strip"><span className="tab active"><BookOpen size={15}/> Đề bài</span><span className="tab"><CircleHelp size={15}/> Hướng dẫn</span></div><div className="statement-body"><div className="problem-tags"><span>{selected.topic}</span><span>{selected.points} XP</span></div><h2>{selected.title}</h2><p>Viết chương trình giải quyết yêu cầu được mô tả bên dưới. Đọc dữ liệu từ đầu vào chuẩn (stdin) và in kết quả ra đầu ra chuẩn (stdout).</p><h4>Yêu cầu</h4><p>Nhập vào hai số nguyên <code>a</code> và <code>b</code>. Tính và in ra tổng của hai số.</p><h4>Input</h4><p>Một dòng chứa hai số nguyên a và b.</p><div className="sample"><div>INPUT <button onClick={()=>setInput("5 7")}>Dùng ví dụ</button></div><pre>5 7</pre></div><h4>Output</h4><p>In ra tổng của hai số nguyên.</p><div className="sample"><div>OUTPUT</div><pre>12</pre></div><h4>Giới hạn</h4><ul><li>-10⁹ ≤ a, b ≤ 10⁹</li><li>Thời gian: 1 giây</li><li>Bộ nhớ: 128 MB</li></ul><div className="hint-box"><Sparkles size={16}/><span><b>Gợi ý:</b> Sử dụng scanf để đọc dữ liệu và printf để in kết quả.</span></div></div></section><section className="editor-column"><div className="editor-card"><div className="editor-toolbar"><div><FileCode2 size={16}/><b>Code Editor</b><span className="file-label">main.c</span></div><select value={language} onChange={e=>setLanguage(e.target.value)}><option>C (GCC)</option><option>C++ (G++)</option></select></div><div className="editor-area"><div className="line-numbers">{code.split("\n").map((_,i)=><span key={i}>{i+1}</span>)}</div><textarea spellCheck="false" value={code} onChange={e=>setCode(e.target.value)} aria-label="Code editor"/></div><div className="editor-footer"><span><span className="live-dot"/> Đã lưu cục bộ</span><span>UTF-8 · LF</span></div></div><div className="input-card"><div className="input-head"><Terminal size={16}/><b>Custom Input</b><span>Dữ liệu chạy thử</span></div><textarea value={input} onChange={e=>setInput(e.target.value)} placeholder="Nhập dữ liệu đầu vào..."/></div>{result&&<div className={`result-card ${result.kind}`}><div className="result-title">{result.kind==="success"?<CheckCircle2 size={17}/>:<Activity size={17}/>}<b>{result.title}</b><span>{result.time}</span></div><p>{result.detail}</p></div>}<div className="run-actions"><button className="secondary-btn" onClick={runCode}><Play size={16}/> Run Code</button><button className="primary-btn" onClick={submitCode}><Zap size={16}/> Submit Solution</button></div><div className="demo-disclaimer">Bản demo giao diện: chức năng chạy và chấm code hiện dùng kết quả minh họa, chưa thực thi mã nguồn thật.</div></section></div></>;
}
function Contests() {
  return <><PageHeading eyebrow="THI ĐẤU LẬP TRÌNH" title="Cuộc thi" description="Thử sức cùng cộng đồng và kiểm tra kỹ năng giải quyết vấn đề." action={<button className="primary-btn" onClick={()=>alert("Chức năng tạo cuộc thi dành cho Teacher/Admin.")}><Plus size={17}/> Tạo cuộc thi</button>}/><div className="contest-banner"><div><div className="hero-tag"><Trophy size={14}/> CPC WEEKLY</div><h2>Weekly Coding Battle #01</h2><p>Thử thách 5 bài toán trong 90 phút. Bạn đã sẵn sàng?</p><div className="hero-meta"><span>5 bài tập</span><span>•</span><span>90 phút</span><span>•</span><span>128 người quan tâm</span></div></div><div className="contest-count"><b>01</b><span>CUỘC THI SẮP TỚI</span></div></div><div className="section-grid"><div className="panel"><div className="panel-head"><div><h3>Cuộc thi sắp diễn ra</h3><p>Lên lịch và chuẩn bị kiến thức</p></div></div><div className="contest-item"><div className="contest-date"><b>05</b><span>THÁNG 12</span></div><div className="mini-info"><b>Weekly Coding Battle #01</b><small>05/12/2026 · 19:00 – 20:30</small></div><span className="status unsolved">Sắp diễn ra</span></div></div><div className="panel"><div className="panel-head"><div><h3>Cuộc thi đã kết thúc</h3><p>Ôn tập qua các thử thách trước</p></div></div><div className="contest-item"><div className="contest-date muted-date"><b>22</b><span>THÁNG 11</span></div><div className="mini-info"><b>Beginner C Challenge</b><small>96 người tham gia</small></div><span className="status solved">Đã kết thúc</span></div></div></div></>;
}
function Progress({solved,problems}) {
  const groups=["Biến & kiểu dữ liệu","Câu lệnh điều kiện","Vòng lặp","Mảng một chiều","Chuỗi ký tự","Thuật toán"];
  return <><PageHeading eyebrow="PHÂN TÍCH HỌC TẬP" title="Tiến độ của bạn" description="Theo dõi quá trình luyện tập và những kỹ năng bạn đã chinh phục."/><div className="stat-grid"><div className="stat-card"><div className="stat-icon green"><CheckCircle2/></div><div className="stat-label">Bài đã giải</div><div className="stat-value">{solved}</div><div className="stat-sub">Trên tổng 120 bài</div></div><div className="stat-card"><div className="stat-icon purple"><Zap/></div><div className="stat-label">Điểm tích lũy</div><div className="stat-value">1,250</div><div className="stat-sub">XP hiện tại</div></div><div className="stat-card"><div className="stat-icon orange"><Flame/></div><div className="stat-label">Chuỗi ngày học</div><div className="stat-value">5 ngày</div><div className="stat-sub">Kỷ lục: 12 ngày</div></div><div className="stat-card"><div className="stat-icon blue"><Activity/></div><div className="stat-label">Tỷ lệ hoàn thành</div><div className="stat-value">{Math.round(solved/120*100)}%</div><div className="stat-sub">Toàn bộ bài tập</div></div></div><div className="panel progress-table"><div className="panel-head"><div><h3>Tiến độ theo chủ đề</h3><p>Các chủ đề lập trình C/C++</p></div></div>{groups.map((g,i)=><div className="topic-progress" key={g}><div><b>{g}</b><span>{[2,1,0,0,0,0][i]} / {[10,12,15,20,15,18][i]} bài</span></div><div className="progress-track"><div style={{width:`${[20,8,0,0,0,0][i]}%`}}/></div></div>)}</div></>;
}
function Leaderboard() {
  const rows=[["01","Trần Minh Khang","2,840","86","98%"],["02","Lê Hoàng Phúc","2,560","78","95%"],["03","Phạm Gia Huy","2,310","72","91%"],["04","Nguyễn An","1,250","38","84%"],["05","Đỗ Minh Anh","1,180","35","82%"],["06","Võ Thanh Tùng","1,050","31","79%"]];
  return <><PageHeading eyebrow="CỘNG ĐỒNG CPC" title="Bảng xếp hạng" description="Ghi nhận nỗ lực và thành tích của các lập trình viên."/><div className="leader-tabs"><button className="selected">Toàn thời gian</button><button>Tuần này</button><button>Tháng này</button></div><div className="panel table-panel"><div className="table-top"><b>Top lập trình viên</b><span>Cập nhật: hôm nay</span></div><div className="leader-list">{rows.map((r,i)=><div className={`leader-row ${i===3?"my-row":""}`} key={r[0]}><b className={`rank rank-${i+1}`}>{r[0]}</b><div className="avatar">{r[1].split(" ").slice(-1)[0].slice(0,1)}</div><b className="leader-name">{r[1]} {i===3&&<small>Bạn</small>}</b><span>{r[2]} XP</span><span>{r[3]} bài giải</span><span className="success-rate">{r[4]}</span></div>)}</div></div></>;
}

export default App;
