<template>
  <div class="page task-page">
    <div class="page-title-row">
      <div><h1>Задача</h1><span class="tag">Вернуться</span></div>
    </div>
    <section class="task-content">
      <div class="task-meta"><b>Название задачи</b><time>18 марта 13:15</time></div>
      <p v-for="i in 3" :key="i">Сайт представляет возможность предоставлять актуальную информацию, получать знания, общаться и делиться опытом. В рамках задания необходимо внимательно ознакомиться с представленным материалом, проанализировать ситуацию и выбрать наиболее подходящий вариант ответа.</p>
      <div class="answer-list">
        <label v-for="(answer,i) in answers" :key="answer" class="answer-option">
          <input type="radio" name="answer" :value="i" v-model="selected">
          <span class="radio-ui"></span>{{ answer }}
        </label>
      </div>
      <div class="editor">
        <div class="editor-toolbar">
          <button v-for="tool in tools" :key="tool" type="button">{{ tool }}</button>
        </div>
        <div class="editor-area" contenteditable="true" aria-label="Поле ответа"></div>
        <div class="editor-actions"><span v-if="sent">Ответ добавлен</span><button class="btn-primary" @click="submit">Добавить ответ</button></div>
      </div>
    </section>
  </div>
</template>
<script setup>
import { ref } from 'vue'
const selected = ref(null)
const sent = ref(false)
const answers = ['Вариант 1', 'Вариант 2', 'Вариант 3', 'Вариант 4']
const tools = ['B','I','U','S','↶','↷','≡','☷','•','1.','🔗','▣','▤','A','⌄']
function submit(){ if(selected.value !== null) sent.value = true }
</script>
