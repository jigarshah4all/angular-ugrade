import {
  Component,
  Input,
  forwardRef,
  ViewChild,
  Output,
  EventEmitter,
  OnChanges,
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

const noop = () => {};
export const DROPDOWN_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DualListBoxComponent),
  multi: true,
};

@Component({
    selector: 'app-dual-list-box',
    templateUrl: './dual-list-box.component.html',
    providers: [DROPDOWN_VALUE_ACCESSOR],
    standalone: false
})
export class DualListBoxComponent implements ControlValueAccessor {
  @Input() reorderable;
  @Input() dataList: any[];
  @Input() defaultText: string;
  @Input() listTitle = 'Type:';
  @Input() listIdentifiedTitle = 'Type Identified:';
  @Input() prePopList;
  public selectedList: any = [];

  public SelectedItem = [];
  public innerValue: any = [];
  public removedValue: any = [];
  public onChangeCallback: (_: any) => void = noop;
  public onTouchedCallback: () => void = noop;

  ngOnChanges() {
    this.selectedList = [];
    if (
      this.prePopList &&
      this.prePopList.length &&
      this.dataList &&
      this.dataList.length
    ) {
      for (var j = 0; j < this.prePopList.length; j++) {
        for (var i = 0; i < this.dataList.length; i++) {
          if (this.dataList[i].id == this.prePopList[j]) {
            this.selectedList.push(this.dataList[i]);
          }
        }
      }
      this.dataList = this.dataList.filter(
        (entry) => !this.prePopList.includes(entry.id)
      );
    }
  }

  moveUp() {
    if (this.innerValue.length > 0) {
      let value = this.innerValue[0];
      let index = 0;
      for (var i = 0; i < this.selectedList.length; i++) {
        if (value == this.selectedList[i].id) {
          index = i;
        }
      }
      if (index > 0) {
        let item = this.selectedList[index];
        this.selectedList.splice(index, 1);
        this.selectedList.splice(index - 1, 0, item);
      }
    }
  }

  moveDown() {
    if (this.innerValue.length > 0) {
      let value = this.innerValue[0];
      let index = 0;
      for (var i = 0; i < this.selectedList.length; i++) {
        if (value == this.selectedList[i].id) {
          index = i;
        }
      }
      if (index < this.selectedList.length - 1) {
        let item = this.selectedList[index];
        this.selectedList.splice(index, 1);
        this.selectedList.splice(index + 1, 0, item);
      }
    }
  }

  get value(): any {
    return this.innerValue;
  }

  //set accessor including call the onchange callback
  set value(v: any) {
    if (v !== this.innerValue) {
      this.innerValue = v;
      this.onChangeCallback(v);
    }
  }

  //Set touched on blur
  onBlur() {
    this.onTouchedCallback();
  }

  //From ControlValueAccessor interface
  writeValue(value: any) {
    if (value !== this.innerValue) {
      this.innerValue = value;
    }
  }

  //From ControlValueAccessor interface
  registerOnChange(fn: any) {
    this.onChangeCallback = fn;
  }

  //From ControlValueAccessor interface
  registerOnTouched(fn: any) {
    this.onTouchedCallback = fn;
  }

  addList() {
    // this.value = this.value.merge(this.removedValue);
    // this.value=this.extend(this.value,this.removedValue);
    // this.value = this.removedValue.merge(...this.value);
    this.selectedList = this.selectedList.concat(
      this.dataList.filter(
        (v) => this.removedValue.indexOf(v.id.toString()) != -1
      )
    );
    this.dataList = this.dataList.filter(
      (v) => this.removedValue.indexOf(v.id.toString()) == -1
    );
    this.removedValue = [];
    this.value = this.selectedList.map((item) => item.id.toString());
  }
  removeList() {
    this.dataList = this.dataList.concat(
      this.selectedList.filter((v) => this.value.indexOf(v.id.toString()) != -1)
    );
    this.selectedList = this.selectedList.filter(
      (v) => this.value.indexOf(v.id.toString()) == -1
    );
    this.value = this.selectedList.map((item) => item.id.toString());
  }
  extend(obj, src) {
    for (var key in src) {
      if (src.hasOwnProperty(key)) obj[key] = src[key];
    }
    return obj;
  }

  clearList() {
    this.selectedList = [];
  }

  addListByValue(removedValue) {
    this.removedValue = removedValue;
    // this.value = this.value.merge(this.removedValue);
    // this.value=this.extend(this.value,this.removedValue);
    // this.value = this.removedValue.merge(...this.value);
    this.selectedList = this.selectedList.concat(
      this.dataList.filter(
        (v) => this.removedValue.indexOf(v.id.toString()) != -1
      )
    );
    this.dataList = this.dataList.filter(
      (v) => this.removedValue.indexOf(v.id.toString()) == -1
    );
    this.removedValue = [];
    this.value = this.selectedList.map((item) => item.id.toString());
  }
}
