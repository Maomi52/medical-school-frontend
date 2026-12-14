import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from './views/DashboardView.vue'
import ScheduleView from './views/ScheduleView.vue'
import ApplicationsView from './views/ApplicationsView.vue'
import TasksView from './views/TasksView.vue'
import StatusView from './views/StatusView.vue'
import TopicView from './views/TopicView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: DashboardView, meta: { title: 'О центре' } },
    { path: '/schedule', component: ScheduleView, meta: { title: 'Форум' } },
    { path: '/applications', component: ApplicationsView, meta: { title: 'Архив задач' } },
    { path: '/tasks', component: TasksView, meta: { title: 'Задачи' } },
    { path: '/status', component: StatusView, meta: { title: 'Состояние системы' } },
    { path: '/topic/:id?', component: TopicView, meta: { title: 'Тема' } },
    { path: '/about', redirect: '/' }
  ],
  scrollBehavior: () => ({ top: 0 })
})
