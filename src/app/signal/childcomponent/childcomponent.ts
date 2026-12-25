import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-childcomponent',
  styleUrl: './childcomponent.css',
  templateUrl: './childcomponent.html',
})
export class Childcomponent {

  parentData = input.required<number>();

}
