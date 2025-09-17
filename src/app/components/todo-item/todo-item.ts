import { Component, input, output } from '@angular/core';
import { TodoItem } from '../../model/todo.type';
import { HighlightCompletedTodo } from '../../directives/highlight-completed-todo';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-todo-item',
  imports: [HighlightCompletedTodo, UpperCasePipe],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.scss'
})
export class TodoItemComponent {
  todo = input.required<TodoItem>();
  todoToggled = output<TodoItem>();

  todoClicked() {
    this.todoToggled.emit(this.todo());
  }
}
