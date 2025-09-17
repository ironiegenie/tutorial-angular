import { Pipe, PipeTransform } from '@angular/core';
import { TodoItem } from '../model/todo.type';

@Pipe({
  name: 'filterTodos'
})
export class FilterTodosPipe implements PipeTransform {
  /**
   * Filtert die Todos nach dem eingegebenen Text
   * 
   * @param todos Array der vorhandenen Todos, die durchsucht werden sollen
   * @param searchTerm der Text, der gesucht wird
   * @returns Array von Todos, die den gesuchten Text enthalten
   */
  transform(todos: TodoItem[], searchTerm: string): TodoItem[] {
    if (!searchTerm) {
      return todos;
    }

    const text = searchTerm.toLowerCase();
    return todos.filter(todo => {
      return todo.title.toLowerCase().includes(text);
    });
  }

}
