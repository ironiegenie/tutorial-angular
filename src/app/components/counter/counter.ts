import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss'
})
export class Counter {
  counterValue = signal(0);

  increment() {
    // this.counterValue.set(this.counterValue() + 1);
    //besser, weil wir mit dem direkten Wert rechnen
    this.counterValue.update((wert) => wert + 1);
  }

  decrement() {
    this.counterValue.update((wert) => wert - 1);
  }

  reset() {
    this.counterValue.set(0);
  }
}
