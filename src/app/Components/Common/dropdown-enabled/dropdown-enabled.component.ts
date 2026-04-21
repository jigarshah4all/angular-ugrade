import {
  Component,
  Input,
  forwardRef,
  ViewChild,
  Output,
  EventEmitter,
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { DropdownEnabledOptionConfig } from '@components/Common/dropdown-enabled/dropdown-enabled';
import { CommonService } from '@components/Common/common.service';
import { TouchSequence } from 'selenium-webdriver';

const noop = () => {};

export const DROPDOWN_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DropdownEnabledComponent),
  multi: true,
};

@Component({
    selector: 'app-dropdown-enabled',
    templateUrl: './dropdown-enabled.component.html',
    styleUrls: [],
    providers: [DROPDOWN_VALUE_ACCESSOR],
    standalone: false
})
export class DropdownEnabledComponent implements ControlValueAccessor {
  @Input() optionConfig: DropdownEnabledOptionConfig;
  /* @Input() */ dataList: any[];
  /* @Input() defaultText: string; */
  /* @Input() bgClass: string; */
  /* @Input() disabled: string; */
  @Output() selectedText = new EventEmitter();
  @ViewChild('dropDown_enabled', { static: false })
  public dropDown_enabled: any;
  public displayName: any;
  public SelectedItem = '';
  public innerValue: any = '';
  public onChangeCallback: (_: any) => void = noop;
  public onTouchedCallback: () => void = noop;
  private selectUndefinedOptionValue:any;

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
    this.optionConfig = new DropdownEnabledOptionConfig(
      newData.optionConfig.currentValue
    );
    if (this.optionConfig.optionalParameterFlag) {
      return;
    }
    // if (this.optionConfig.controller == "" || this.optionConfig.method == "")
    //   throw new Error("Controller and method is required");
    else this.fetchData();
  }

  get value(): any {
    // if (this.dataList &&this.optionConfig.selectedValue!="") {
    //     this.innerValue=this.dataList[this.optionConfig.selectedValue];
    //        // this.dropDown.nativeElement.value = this.optionConfig.selectedValue;
    // }

    // if (this.dataList) {
    //   if (this.dataList[this.dropDown_enabled.nativeElement.selectedIndex - 1]) {
    //     this.dropDown_enabled.nativeElement.title = this.dataList[
    //       this.dropDown_enabled.nativeElement.selectedIndex - 1
    //     ].displayName;
    //     this.selectedText.emit(this.dropDown_enabled.nativeElement.title);
    //   } else {
    //     this.dropDown_enabled.nativeElement.title = '';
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
        } else this.dataList = response;
      });
  }

  // changeEvent(param){

  //   param.target.title = this.dataList[param.target.selectedIndex-1].displayName;
  // }
}
