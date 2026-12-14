<template>
  <div class="page-stack topic-detail-page">
    <div class="page-heading"><div><div class="eyebrow">ФОРУМ / ОБСУЖДЕНИЯ</div><h1>Тема обсуждения</h1><p>Общайтесь с коллегами и делитесь профессиональным опытом.</p></div><router-link to="/schedule" class="btn-outline">← К форуму</router-link></div>
    <article class="card main-post"><div class="post-heading"><span class="topic-tag">Онкология</span><span class="topic-date">18 марта 13:15</span></div><h2>Тема: самые большие данные названия темы</h2><div class="post-author"><span class="avatar">ФИ</span><div><b>Фамилия И. О.</b><small>Автор темы</small></div></div><p v-for="i in 3" :key="i">Сайт представляет возможность обмениваться практическим опытом и обсуждать актуальные вопросы современной медицины. Предлагаю поделиться мнением по данной теме, рассмотреть существующие подходы и обсудить интересные клинические случаи. Буду рад вашим комментариям и рекомендациям.</p><div class="post-actions"><button @click="liked=!liked">{{ liked?'♥':'♡' }} {{ liked?'Вам нравится':'Нравится' }}</button><span>◷ 8 ответов</span></div></article>
    <section class="comments-section"><div class="section-title"><h2>Обсуждение</h2><span>{{ comments.length }} комментария</span></div><article v-for="comment in comments" :key="comment.id" class="comment-card card"><div class="comment-head"><span class="avatar avatar-small">{{ comment.initials }}</span><div><b>{{ comment.name }}</b><small>{{ comment.date }}</small></div><button class="comment-more">•••</button></div><p>{{ comment.text }}</p></article>
      <form class="reply-box card" @submit.prevent="addComment"><h3>Оставить комментарий</h3><textarea v-model="reply" placeholder="Напишите ваш комментарий..." required></textarea><div class="reply-footer"><span>Будьте корректны и уважайте мнение коллег.</span><button class="btn-primary" type="submit">Добавить ответ →</button></div></form>
    </section>
  </div>
</template>
<script setup>
import { ref } from 'vue'
const liked=ref(false),reply=ref('')
const comments=ref([{id:1,initials:'ФИ',name:'Фамилия И. О.',date:'19 марта 16:15',text:'Спасибо за интересную тему. Важно учитывать индивидуальные особенности каждого клинического случая и опираться на актуальные рекомендации.'},{id:2,initials:'ИА',name:'Иванов А. П.',date:'19 марта 16:15',text:'Согласен с коллегами. Предлагаю также обратить внимание на междисциплинарный подход и возможности ранней диагностики.'},{id:3,initials:'ПМ',name:'Петрова М. С.',date:'19 марта 16:15',text:'Благодарю за обсуждение. Будет полезно дополнить тему практическими примерами из повседневной работы.'}])
function addComment(){if(!reply.value.trim())return;comments.value.push({id:Date.now(),initials:'ОИ',name:'Ольга Иванова',date:'Только что',text:reply.value});reply.value=''}
</script>
