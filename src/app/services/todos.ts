import { inject, Injectable } from '@angular/core';
import { TodoItem } from '../model/todo.type';
import { HttpClient } from '@angular/common/http';

@Injectable({
  // heißt, dass es überall verwendet werden darf
  providedIn: 'root'
})
export class TodoService {
  http = inject(HttpClient);

  getTodosFromApi() {
    const url = `https://jsonplaceholder.typicode.com/todos`
    let success = this.http.get<Array<TodoItem>>(url);
    return success;
  }
  
}
