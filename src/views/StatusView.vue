<template>
  <div class="page page-stack">
    <div class="page-heading"><div><h1>Состояние системы</h1></div></div>
    <div class="table-toolbar">
      <div><h2>История состояния системы</h2><p>Информация о проверках и действиях пользователей.</p></div>
      <label class="search-box"><span>⌕</span><input v-model="search" placeholder="Поиск"></label>
    </div>
    <div class="table-scroll">
      <table class="data-table">
        <thead><tr><th>Дата</th><th>Время</th><th>Пользователь</th><th>Действие</th><th>Статус</th></tr></thead>
        <tbody>
          <tr v-for="(row,i) in filtered" :key="i">
            <td>{{ row.date }}</td><td>{{ row.time }}</td><td>{{ row.user }}</td><td>{{ row.action }}</td>
            <td><span class="status-pill" :class="row.status==='Нормальный ответ'?'success':'review'">{{ row.status }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
const search = ref('')
const rows = [
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'},
  {date:'18.03.2024',time:'14:15',user:'Фамилия Имя',action:'Функция была выполнена',status:'Нормальный ответ'}
]
const filtered = computed(() => rows.filter(row => Object.values(row).join(' ').toLowerCase().includes(search.value.toLowerCase())))
</script>
