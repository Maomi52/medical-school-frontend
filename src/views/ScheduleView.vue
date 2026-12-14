<template>
  <div class="page-stack">
    <div class="page-heading"><div><div class="eyebrow">СООБЩЕСТВО</div><h1>Форум</h1><p>Обсуждения, вопросы и обмен профессиональным опытом.</p></div><button class="btn-primary" @click="showComposer = !showComposer">＋ Новая тема</button></div>
    <div v-if="showComposer" class="composer card"><input v-model="newTitle" placeholder="Название темы"><textarea v-model="newText" placeholder="Опишите тему обсуждения..."></textarea><div class="composer-actions"><button class="btn-quiet" @click="showComposer = false">Отмена</button><button class="btn-primary" @click="addTopic">Опубликовать тему</button></div></div>
    <div class="toolbar card"><div class="tabs"><button :class="{active: category === 'Все темы'}" @click="category = 'Все темы'">Все темы <span>12</span></button><button :class="{active: category === 'Мои обсуждения'}" @click="category = 'Мои обсуждения'">Мои обсуждения</button><button :class="{active: category === 'Популярные'}" @click="category = 'Популярные'">Популярные</button></div><label class="search-box"><span>⌕</span><input v-model="search" placeholder="Поиск по темам"></label></div>
    <div class="topic-grid">
      <article v-for="topic in filteredTopics" :key="topic.id" class="topic-card card">
        <div class="topic-top"><span class="topic-tag">{{ topic.tag }}</span><span class="topic-date">{{ topic.date }}</span></div>
        <router-link :to="`/topic/${topic.id}`" class="topic-title">{{ topic.title }}</router-link>
        <p>{{ topic.text }}</p>
        <div class="topic-footer"><div class="topic-author"><span class="avatar avatar-small">{{ topic.initials }}</span><span><b>{{ topic.author }}</b><small>Участник форума</small></span></div><div class="topic-metrics"><span>◷ {{ topic.comments }} ответов</span><span>♡ {{ topic.likes }}</span></div></div>
      </article>
      <div v-if="!filteredTopics.length" class="empty-state card">По вашему запросу ничего не найдено.</div>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
const category = ref('Все темы'), search = ref(''), showComposer = ref(false), newTitle = ref(''), newText = ref('')
const topics = ref([
  {id:1,tag:'Онкология',date:'18 марта 13:15',title:'Тема: самые большие данные названия темы',text:'Коллеги, предлагаю обсудить современные подходы к диагностике и лечению. Поделитесь практическим опытом, интересными клиническими случаями и полезными источниками.',author:'Фамилия И. О.',initials:'ФИ',comments:8,likes:12},
  {id:2,tag:'Кардиология',date:'18 марта 12:40',title:'Современные методы диагностики сердечно-сосудистых заболеваний',text:'Какие методы диагностики вы чаще используете в ежедневной практике? Давайте обсудим преимущества и ограничения каждого подхода.',author:'Иванов А. П.',initials:'ИА',comments:14,likes:9},
  {id:3,tag:'Терапия',date:'18 марта 11:20',title:'Клинические рекомендации: обмен опытом',text:'Обсудим последние изменения клинических рекомендаций и особенности их применения в работе с пациентами.',author:'Петрова М. С.',initials:'ПМ',comments:5,likes:7},
  {id:4,tag:'Образование',date:'17 марта 16:10',title:'Полезные материалы для подготовки специалистов',text:'Соберём в одной теме полезные образовательные ресурсы, лекции и материалы для самостоятельного изучения.',author:'Сидоров В. Н.',initials:'СВ',comments:21,likes:18},
  {id:5,tag:'Хирургия',date:'17 марта 14:05',title:'Разбор клинического случая',text:'Предлагаю совместно разобрать клинический случай и сравнить возможные варианты ведения пациента.',author:'Фамилия И. О.',initials:'ФИ',comments:3,likes:4},
  {id:6,tag:'Онкология',date:'16 марта 10:30',title:'Профилактика и раннее выявление заболеваний',text:'Какие профилактические программы показывают наилучшие результаты? Буду рад вашим комментариям.',author:'Кузнецова Е. А.',initials:'КЕ',comments:11,likes:15},
  {id:7,tag:'Терапия',date:'16 марта 09:15',title:'Тема: особенности клинической практики',text:'Предлагаю обсудить вопросы диагностики и современные подходы к работе с пациентами.',author:'Фамилия И. О.',initials:'ФИ',comments:6,likes:5},
  {id:8,tag:'Кардиология',date:'15 марта 15:20',title:'Тема: обмен профессиональным опытом',text:'Поделитесь опытом и полезными материалами по данной теме.',author:'Иванов А. П.',initials:'ИА',comments:9,likes:8},
  {id:9,tag:'Образование',date:'15 марта 12:10',title:'Тема: материалы для самостоятельной работы',text:'Соберём полезные источники и рекомендации для подготовки специалистов.',author:'Петрова М. С.',initials:'ПМ',comments:4,likes:6},
  {id:10,tag:'Хирургия',date:'14 марта 16:40',title:'Тема: разбор практического случая',text:'Обсудим возможные варианты решения и особенности каждого подхода.',author:'Сидоров В. Н.',initials:'СВ',comments:13,likes:10},
  {id:11,tag:'Терапия',date:'14 марта 11:30',title:'Тема: актуальные рекомендации',text:'Какие изменения в рекомендациях важно учитывать в ежедневной практике?',author:'Кузнецова Е. А.',initials:'КЕ',comments:7,likes:9},
  {id:12,tag:'Общее',date:'13 марта 10:05',title:'Тема: вопросы и ответы',text:'Задавайте вопросы и делитесь полезными наблюдениями с коллегами.',author:'Фамилия И. О.',initials:'ФИ',comments:2,likes:3}
])
const filteredTopics = computed(() => topics.value.filter(t => (category.value !== 'Мои обсуждения' || t.author === 'Фамилия И. О.') && (category.value !== 'Популярные' || t.likes >= 9) && `${t.title} ${t.text} ${t.tag}`.toLowerCase().includes(search.value.toLowerCase())))
function addTopic(){ if(!newTitle.value.trim()) return; topics.value.unshift({id:Date.now(),tag:'Общее',date:'Только что',title:newTitle.value,text:newText.value || 'Новая тема обсуждения.',author:'Ольга Иванова',initials:'ОИ',comments:0,likes:0}); newTitle.value='';newText.value='';showComposer.value=false }
</script>
