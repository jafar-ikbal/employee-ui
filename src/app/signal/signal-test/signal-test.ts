import { Component, computed, signal } from '@angular/core';
import { Childcomponent } from '../childcomponent/childcomponent';

@Component({
  imports: [Childcomponent],
  selector: 'app-signal-test',
  styles: ``,
  templateUrl: './signal-test.html',
})
export class SignalTest {

  heading = signal<string>('Signal Demo');

   
  count = signal<number>(0);
  computedSignal = computed(()=> this.count() * 10);

  incrementUsingSignal(){
    this.count.update(x=> x+1);
  }
   
  decrementUsingSignal(){
    this.count.update(x=> x-1);
  }

  changeHeading(){
    this.heading.set('Signal Demo ' + new Date().toString());
  }
}
