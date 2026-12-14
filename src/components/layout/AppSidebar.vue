<template>
  <aside class="sidebar">
    <router-link to="/" class="brand"><span class="brand-mark">⚕</span><b>Medical School</b></router-link>

    <section class="side-panel profile-panel">
      <div class="panel-title">Профиль</div>
      <div class="profile-row">
        <span class="avatar">ОИ</span>
        <span class="profile-copy"><b>Фамилия Имя</b><small>Пользователь</small></span>
        <span class="online-dot"></span>
      </div>
      <button class="profile-button">Личный кабинет</button>
    </section>

    <section class="side-panel">
      <div class="panel-title">Информация</div>
      <nav class="side-links">
        <router-link to="/" exact-active-class="active">О центре</router-link>
        <router-link to="/schedule" active-class="active">Форум</router-link>
        <router-link to="/topic/1" active-class="active">Обсуждения</router-link>
        <router-link to="/status" active-class="active">Справка</router-link>
      </nav>
    </section>

    <section class="side-panel">
      <div class="panel-title">Задания</div>
      <nav class="side-links">
        <router-link to="/tasks" active-class="active">Архив задач</router-link>
        <router-link to="/applications" active-class="active">Состояние системы</router-link>
        <router-link to="/tasks" active-class="active">Решения</router-link>
        <router-link to="/tasks" active-class="active">Курсы</router-link>
      </nav>
    </section>

    <section class="side-panel">
      <div class="panel-title">Материалы</div>
      <nav class="side-links">
        <a href="#" @click.prevent>Публикации</a>
        <a href="#" @click.prevent>Статьи</a>
        <a href="#" @click.prevent>Справка</a>
        <a href="#" @click.prevent>Работа в системе</a>
      </nav>
    </section>
  </aside>
</template>
