(() => {
  "use strict";
  const STORAGE_KEY = "taskflow-capstone-v1";
  const PROFILE_KEY = "taskflow-profile-v1";
  const $ = (id) => document.getElementById(id);
  const today = new Date().toISOString().slice(0, 10);
  let tasks = loadTasks();
  let editingId = null;
  let toastTimer;

  function loadTasks() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(saved)) return saved;
    } catch (error) { console.warn("Saved tasks could not be read.", error); }
    return [
      {id: crypto.randomUUID(), title:"Plan the week ahead", description:"Review priorities and map out the most important work.", due:today, priority:"high", status:"progress", created:Date.now()-3000},
      {id: crypto.randomUUID(), title:"Organise project resources", description:"Collect notes, links, and useful reference material.", due:"", priority:"medium", status:"todo", created:Date.now()-2000},
      {id: crypto.randomUUID(), title:"Review completed work", description:"Look back at progress and note the next improvements.", due:"", priority:"low", status:"done", created:Date.now()-1000}
    ];
  }
  function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); render(); }
  function profile() { try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || '{"name":"Priya"}'); } catch { return {name:"Priya"}; } }
  function initials(name) { return (name.trim()[0] || "P").toUpperCase(); }
  function showToast(message) {
    const toast = $("toast"); toast.textContent = message; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }
  function formatDate(value) {
    if (!value) return "No due date";
    return new Date(value + "T00:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric"});
  }
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  function taskMarkup(task) {
    return `<article class="task-row" data-id="${task.id}">
      <input class="task-check" type="checkbox" aria-label="Mark ${escapeHTML(task.title)} completed" ${task.status==="done"?"checked":""} data-action="toggle">
      <div class="task-main"><div class="task-title">${escapeHTML(task.title)}</div>${task.description?`<div class="task-description">${escapeHTML(task.description)}</div>`:""}
      <div class="task-meta"><span class="pill ${task.priority}">${task.priority[0].toUpperCase()+task.priority.slice(1)} priority</span><span class="pill ${task.status}">${task.status==="todo"?"To do":task.status==="progress"?"In progress":"Completed"}</span><span class="task-date">${formatDate(task.due)}</span></div></div>
      <div class="row-actions"><button class="mini-action" aria-label="Edit task" title="Edit" data-action="edit">✎</button><button class="mini-action" aria-label="Delete task" title="Delete" data-action="delete">×</button></div></article>`;
  }
  function render() {
    const total=tasks.length, done=tasks.filter(t=>t.status==="done").length, progress=tasks.filter(t=>t.status==="progress").length;
    const overdue=tasks.filter(t=>t.due && t.due<today && t.status!=="done").length;
    const rate=total?Math.round(done/total*100):0;
    $("totalStat").textContent=total; $("progressStat").textContent=progress; $("completedStat").textContent=done; $("overdueStat").textContent=overdue;
    $("navTaskCount").textContent=tasks.filter(t=>t.status!=="done").length;
    $("completionRate").textContent=rate+"%"; $("progressRing").style.background=`conic-gradient(var(--purple) ${rate}%, #f0eff6 0)`;
    $("legendDone").textContent=done; $("legendPending").textContent=total-done;
    const recent=[...tasks].sort((a,b)=>b.created-a.created).slice(0,5);
    $("recentTaskList").innerHTML=recent.map(taskMarkup).join("");
    $("recentEmpty").classList.toggle("show",recent.length===0);
    const query=$("searchInput").value.trim().toLowerCase(), status=$("statusFilter").value, priority=$("priorityFilter").value;
    const filtered=tasks.filter(t=>(!query || (t.title+" "+t.description).toLowerCase().includes(query)) && (status==="all"||t.status===status) && (priority==="all"||t.priority===priority)).sort((a,b)=>b.created-a.created);
    $("allTaskList").innerHTML=filtered.map(taskMarkup).join("");
    $("allEmpty").classList.toggle("show",filtered.length===0);
    const name=profile().name||"Priya"; $("profileName").textContent=name; $("topUserName").textContent=name; $("avatarInitial").textContent=initials(name); document.querySelector(".avatar.small").textContent=initials(name);
  }
  function openTaskModal(task=null) {
    editingId=task?task.id:null; $("modalTitle").textContent=task?"Edit task":"Create a task";
    $("taskTitle").value=task?.title||""; $("taskDescription").value=task?.description||""; $("taskDue").value=task?.due||"";
    $("taskPriority").value=task?.priority||"medium"; $("taskStatus").value=task?.status||"todo";
    $("taskModal").classList.remove("hidden"); $("taskTitle").focus();
  }
  function closeTaskModal(){ $("taskModal").classList.add("hidden"); $("taskForm").reset(); editingId=null; }
  function navigate(view) {
    $("overviewView").classList.toggle("hidden",view!=="overview"); $("tasksView").classList.toggle("hidden",view!=="tasks");
    $("pageCrumb").textContent=view==="overview"?"Overview":"My tasks";
    document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
    $("sidebar").classList.remove("open");
  }
  function handleTaskAction(event) {
    const action=event.target.dataset.action; if(!action) return;
    const row=event.target.closest(".task-row"); if(!row) return;
    const task=tasks.find(t=>t.id===row.dataset.id); if(!task) return;
    if(action==="toggle"){task.status=event.target.checked?"done":"todo";save();showToast(task.status==="done"?"Task completed":"Task moved to To do");}
    if(action==="edit") openTaskModal(task);
    if(action==="delete"){if(confirm(`Delete "${task.title}"?`)){tasks=tasks.filter(t=>t.id!==task.id);save();showToast("Task deleted");}}
  }
  document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
  ["newTaskButton","newTaskButton2","emptyCreateButton","allEmptyCreate"].forEach(id=>$(id).addEventListener("click",()=>openTaskModal()));
  $("viewAllButton").addEventListener("click",()=>navigate("tasks"));
  $("closeModal").addEventListener("click",closeTaskModal); $("cancelModal").addEventListener("click",closeTaskModal);
  $("taskModal").addEventListener("click",e=>{if(e.target===$("taskModal"))closeTaskModal();});
  $("taskForm").addEventListener("submit",e=>{
    e.preventDefault(); const title=$("taskTitle").value.trim(); if(!title){$("taskTitle").focus();return;}
    const data={title,description:$("taskDescription").value.trim(),due:$("taskDue").value,priority:$("taskPriority").value,status:$("taskStatus").value};
    if(editingId){tasks=tasks.map(t=>t.id===editingId?{...t,...data}:t);showToast("Task updated successfully");}
    else{tasks.unshift({id:crypto.randomUUID(),...data,created:Date.now()});showToast("New task created");}
    save();closeTaskModal();
  });
  $("recentTaskList").addEventListener("click",handleTaskAction); $("recentTaskList").addEventListener("change",handleTaskAction);
  $("allTaskList").addEventListener("click",handleTaskAction); $("allTaskList").addEventListener("change",handleTaskAction);
  ["searchInput","statusFilter","priorityFilter"].forEach(id=>$(id).addEventListener("input",render));
  $("themeButton").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("taskflow-theme",document.body.classList.contains("dark")?"dark":"light");});
  if(localStorage.getItem("taskflow-theme")==="dark")document.body.classList.add("dark");
  $("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
  function openAuth(){ $("displayName").value=profile().name||""; $("authModal").classList.remove("hidden"); $("displayName").focus(); }
  $("profileButton").addEventListener("click",openAuth); $("userChip").addEventListener("click",openAuth); $("closeAuth").addEventListener("click",()=>$("authModal").classList.add("hidden"));
  $("authForm").addEventListener("submit",e=>{e.preventDefault();const name=$("displayName").value.trim();if(!name)return;localStorage.setItem(PROFILE_KEY,JSON.stringify({name}));$("authModal").classList.add("hidden");render();showToast("Profile updated");});
  $("todayLabel").textContent=new Date().toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
  render();
})();