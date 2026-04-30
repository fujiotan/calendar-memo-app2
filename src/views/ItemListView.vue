<template>
  <div class="app-bottom">
    <ItemAll
      :filterd-sort-items="filterdSortItems"
      :sort-type="sortType"
      @edit="onEdit"
      @delete="onDelete"
      @sort-date-order="sortDateOrder"
      @sort-todo-select="sortTodoSelect"
    />
  </div>
</template>