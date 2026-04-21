import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';
import moment from 'moment';
@Pipe({
    name: 'dateFormatPipe',
    standalone: false
})
export class dateFormatPipe implements PipeTransform {
  transform(value: string) {
    if (value) {
      console.log('dateFormatPipe', value);
      var now = moment(value, 'MM/DD/YYYY HH:mm:ss');
      var datetime = now.month() + 1 + '/' + now.date() + '/' + now.year();
      datetime += ' ' + now.hour() + ':' + now.minute() + ':' + now.second();
      return datetime;
    }
  }
}
