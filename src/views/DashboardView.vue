<template>
  <section class="welcome-layout">
    <div class="welcome-copy">
      <div class="eyebrow"><span class="eyebrow-dot"></span> ОБРАЗОВАТЕЛЬНАЯ ПЛАТФОРМА</div>
      <h1>О центре <span>Medical School</span></h1>
      <p class="lead">Современная образовательная среда для медицинских специалистов.</p>
      <p>Наш центр объединяет преподавателей, практикующих врачей и студентов для обмена знаниями и опытом. Здесь вы можете изучать актуальные материалы, участвовать в обсуждениях, выполнять задания и следить за образовательным процессом.</p>
      <p>Мы создаём пространство, в котором качественное медицинское образование становится доступнее, а профессиональное развитие — непрерывным.</p>
      <div class="welcome-actions"><router-link to="/schedule" class="btn-primary">Перейти к форуму <span>→</span></router-link><router-link to="/tasks" class="btn-quiet">Мои задачи</router-link></div>
      <div class="stats-row"><div><b>24<span>+</span></b><small>Образовательных темы</small></div><div><b>1 250</b><small>Участников платформы</small></div><div><b>98<span>%</span></b><small>Успешных решений</small></div></div>
    </div>
    <div class="welcome-art">
      <div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div>
      <div class="art-card art-card-top"><span>✚</span><div><b>Знания</b><small>Каждый день</small></div></div>
      <div class="art-card art-card-side"><span>♡</span><div><b>Забота</b><small>О здоровье</small></div></div>
      <svg class="doctor-illustration" viewBox="0 0 440 390" role="img" aria-label="Иллюстрация медицинских специалистов">
        <circle cx="220" cy="190" r="145" fill="#eaf5f0"/>
        <circle cx="220" cy="190" r="112" fill="#d7ece3"/>
        <path d="M75 310c8-65 39-98 92-105l53 23 54-23c55 10 82 45 91 105" fill="#4ba286"/>
        <path d="M165 210l55 58 55-58 24 100H141z" fill="#fff"/>
        <path d="M194 240l26 28 26-28-12 70h-28z" fill="#d7ece3"/>
        <circle cx="220" cy="124" r="48" fill="#f2cbb5"/>
        <path d="M172 124c-4-48 18-68 53-68 39 0 58 27 49 69-9-13-19-24-32-31-18 17-42 26-70 30z" fill="#164f43"/>
        <path d="M185 128c5 9 13 13 21 13m26 0c8 0 15-4 20-13" fill="none" stroke="#9d6659" stroke-width="3" stroke-linecap="round"/>
        <path d="M204 166c10 8 22 8 32 0" fill="none" stroke="#bd8170" stroke-width="3" stroke-linecap="round"/>
        <path d="M161 222l-38 44 38 39m118-83 38 44-38 39" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M205 275v36m30-36v36" stroke="#4ba286" stroke-width="4" stroke-linecap="round"/>
        <circle cx="95" cy="117" r="17" fill="#fff" stroke="#9bcfba" stroke-width="3"/><path d="M95 108v18m-9-9h18" stroke="#4ba286" stroke-width="3"/>
        <circle cx="347" cy="183" r="20" fill="#fff" stroke="#9bcfba" stroke-width="3"/><path d="M347 172v22m-11-11h22" stroke="#4ba286" stroke-width="3"/>
        <path d="M85 250l18-18 18 18-18 18z" fill="#f1c9ba"/><path d="M335 75l15-15 15 15-15 15z" fill="#f1c9ba"/>
      </svg>
      <div class="art-note"><span class="note-check">✓</span><div><b>Развивайтесь вместе с нами</b><small>Учитесь · Общайтесь · Практикуйтесь</small></div></div>
    </div>
  </section>
  <section class="feature-grid">
    <router-link to="/schedule" class="feature-card"><span class="feature-icon">▦</span><div><b>Форум и обсуждения</b><p>Обменивайтесь опытом с коллегами и задавайте вопросы.</p></div><span class="feature-arrow">↗</span></router-link>
    <router-link to="/tasks" class="feature-card"><span class="feature-icon">☷</span><div><b>Учебные задания</b><p>Закрепляйте знания и отслеживайте свой прогресс.</p></div><span class="feature-arrow">↗</span></router-link>
    <router-link to="/status" class="feature-card"><span class="feature-icon">⌁</span><div><b>Материалы курса</b><p>Полезные публикации и актуальная информация.</p></div><span class="feature-arrow">↗</span></router-link>
  </section>
</template>
