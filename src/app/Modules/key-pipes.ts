// import { NgModule } from '@angular/core';
// import { CommonModule } from '@angular/common';
import { PipeTransform, Pipe } from '@angular/core';

@Pipe({
    name: 'keys',
    standalone: false
})
export class KeyPipes implements PipeTransform {

  transform(value, args: string[]): any {
    let keys = [];
    for (let key in value) {
      keys.push(key);
    }
    let isfound = false;
    const index = keys.indexOf('Reports');
    if (index !== -1) {
      isfound = true;
      keys.splice(index, 1);
    }
    if (isfound) {
      keys.push('Reports');
    }
    return keys;
  }
}
