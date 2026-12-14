<template>
  <div class="page-stack">
    <div class="page-heading"><div><div class="eyebrow">УЧЕБНЫЙ ПРОЦЕСС</div><h1>Архив задач</h1><p>Список учебных задач и результаты выполнения.</p></div><button class="btn-outline" @click="downloadCsv">↓ Экспорт</button></div>
    <section class="summary-strip"><div class="summary-card"><span class="summary-icon">☷</span><div><small>Всего задач</small><b>24</b></div></div><div class="summary-card"><span class="summary-icon">✓</span><div><small>Выполнено</small><b>18</b></div></div><div class="summary-card"><span class="summary-icon">◷</span><div><small>В процессе</small><b>4</b></div></div><div class="summary-card"><span class="summary-icon">!</span><div><small>Ожидает проверки</small><b>2</b></div></div></section>
    <section class="card table-card">
      <div class="table-toolbar"><div><h2>Список задач</h2><p>Последние учебные активности</p></div><div class="table-controls"><label class="search-box"><span>⌕</span><input v-model="search" placeholder="Поиск"></label><select v-model="status"><option value="">Все статусы</option><option>Выполнено</option><option>В процессе</option><option>На проверке</option></select></div></div>
      <div class="table-scroll"><table class="data-table"><thead><tr><th>№</th><th>Название задачи</th><th>Тема</th><th>Прогресс</th><th>Статус</th><th>Дата</th><th></th></tr></thead><tbody><tr v-for="(task,i) in filtered" :key="task.id"><td class="muted-cell">{{ i+1 }}</td><td><b>{{ task.title }}</b><small class="cell-sub">{{ task.subtitle }}</small></td><td>{{ task.topic }}</td><td><div class="progress-cell"><span>{{ task.progress }}%</span><div class="progress-track"><i :style="{width:task.progress+'%'}"></i></div></div></td><td><span class="status-pill" :class="statusClass(task.status)">{{ task.status }}</span></td><td>{{ task.date }}</td><td><router-link to="/tasks" class="row-action">Открыть →</router-link></td></tr></tbody></table></div>
      <div class="table-bottom"><span>Показано {{ filtered.length }} из {{ tasks.length }} записей</span><div class="pagination"><button disabled>‹</button><button class="selected">1</button><button>2</button><button>3</button><button>›</button></div></div>
    </section>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
const search=ref(''),status=ref('')
const tasks=ref(Array.from({length:12},(_,i)=>({id:i+1,title:'Качество и лечение основных заболеваний',subtitle:'Практическое задание · Модуль '+(i%4+1),topic:['Кардиология','Онкология','Терапия'][i%3],progress:[100,75,100,35,100,60,100,20,100,85,100,45][i],status:['Выполнено','В процессе','Выполнено','На проверке'][i%4],date:`${18-i}.03.2024`})))
const filtered=computed(()=>tasks.value.filter(t=>(!status.value||t.status===status.value)&&`${t.title} ${t.topic}`.toLowerCase().includes(search.value.toLowerCase())))
const statusClass=s=>s==='Выполнено'?'success':s==='В процессе'?'progress':'review'
function downloadCsv(){const rows=[['№','Название','Тема','Прогресс','Статус','Дата'],...filtered.value.map((t,i)=>[i+1,t.title,t.topic,t.progress+'%',t.status,t.date])];const blob=new Blob(['\ufeff'+rows.map(r=>r.join(';')).join('\n')],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='medical-school-tasks.csv';a.click();URL.revokeObjectURL(url)}
</script>
