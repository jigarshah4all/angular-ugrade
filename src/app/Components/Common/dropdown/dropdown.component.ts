import {
  Component,
  Input,
  forwardRef,
  ViewChild,
  Output,
  EventEmitter,
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { DropdownOptionConfig } from '@components/Common/dropdown/dropdown';
import { CommonService } from '@components/Common/common.service';
import { TouchSequence } from 'selenium-webdriver';

const noop = () => {};

export const DROPDOWN_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DropdownComponent),
  multi: true,
};

@Component({
    selector: 'app-dropdown',
    templateUrl: './dropdown.component.html',
    styleUrls: [],
    providers: [DROPDOWN_VALUE_ACCESSOR],
    standalone: false
})
export class DropdownComponent implements ControlValueAccessor {
  @Input() optionConfig: DropdownOptionConfig;
  @Input() selectDisabled: boolean;
  /* @Input() */ dataList: any[];
  /* @Input() defaultText: string; */
  /* @Input() bgClass: string; */
  /* @Input() disabled: string; */
  @Output() selectedText = new EventEmitter();
  @ViewChild('dropDown', { static: false })
  public dropDown: any;
  public displayName: any;
  public SelectedItem = '';
  public innerValue: any = '';
  public onChangeCallback: (_: any) => void = noop;
  public onTouchedCallback: () => void = noop;
  private selectUndefinedOptionValue: any;
  public disableTillflag: boolean = true;

  /* ngDoCheck() {
    if(this.dataList && this.dataList.length != 0 && this.dataList[0].displayName == "Default"){
        this.value = this.dataList[0].id;
        this.dataList.splice(0,1);
    }
    } */

  constructor(public service: CommonService) {}

  ngOnInit() {
    // this.optionConfig = new DropdownOptionConfig(this.optionConfig);
    /*   if(this.optionConfig.controller == '' || this.optionConfig.method == '')
            throw new Error("Controller and method is required");
        else
            this.fetchData(); */
  }

  ngOnChanges(newData) {
    if (newData && newData.optionConfig) {
      this.optionConfig = new DropdownOptionConfig(
        newData.optionConfig.currentValue
      );
      if (this.optionConfig.optionalParameterFlag) {
        return;
      }

      // if (this.optionConfig.controller == "" || this.optionConfig.method == "")
      //   throw new Error("Controller and method is required");
      else this.fetchData();
    }
  }

  get value(): any {
    // if (this.dataList &&this.optionConfig.selectedValue!="") {
    //     this.innerValue=this.dataList[this.optionConfig.selectedValue];
    //        // this.dropDown.nativeElement.value = this.optionConfig.selectedValue;
    // }

    // if (this.dataList) {
    //   if (this.dataList[this.dropDown.nativeElement.selectedIndex - 1]) {
    //     this.dropDown.nativeElement.title = this.dataList[
    //       this.dropDown.nativeElement.selectedIndex - 1
    //     ].displayName;
    //     this.selectedText.emit(this.dropDown.nativeElement.title);
    //   } else {
    //     this.dropDown.nativeElement.title = '';
    //   }
    // }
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
    debugger;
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

  fetchData() {
    this.disableTillflag = true;
    this.service
      .getDropDownData(
        this.optionConfig.controller + '/' + this.optionConfig.method,
        this.optionConfig.optionalParameter
      )
      .then((response) => {
        if (this.optionConfig.controller == 'WacsFacility') {
          var options = [];
          for (var i = 0; i < response.length; i++) {
            options.push({
              displayName: response[i].wacsFacilityId,
              id: response[i].wacsFacilityId,
            });
          }
          this.dataList = options;
        } else {
          if (this.optionConfig.disableTill) {
            for (var j = 0; j < response.length; j++) {
              if (this.disableTillflag) {
                response[j].activeInd = 'FALSE';
              }
              if (
                this.optionConfig.disableTill &&
                response[j].id == this.optionConfig.disableTill
              ) {
                this.disableTillflag = false;
              }
            }
            this.dataList = response;
          } else if (this.optionConfig.removeInactive) {
            for (var k = 0; k < response.length; k++) {
              if (response[k].activeInd && response[k].activeInd == 'FALSE') {
                response.splice(k, 1);
              }
            }
            this.dataList = response;
          } else {
            this.dataList = response;
          }
        }
      });
  }

  // changeEvent(param){

  //   param.target.title = this.dataList[param.target.selectedIndex-1].displayName;
  // }
}
