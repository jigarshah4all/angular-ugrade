export class DropdownOptionConfig {
  controller: String;
  method: String;
  controlLabel: String;
  defaultText?: String;
  class?: String;
  disabled?: String;
  optionKey?: String;
  optionValue?: String;
  isRequired?: boolean;
  optionalParameter?: any;
  optionalParameterFlag?: boolean;
  optionDisabled?: boolean;
  disableTill?: any;
  removeInactive?: boolean;
  constructor(data?) {
    this.defaultText = data
      ? data.defaultText
        ? data.defaultText
        : 'Please Select'
      : 'Please Select';
    this.class = data ? (data.class ? data.class : '') : '';
    this.disabled = data ? (data.disabled ? data.disabled : null) : null;
    this.optionKey = data ? (data.optionKey ? data.optionKey : 'id') : 'id';
    this.optionValue = data
      ? data.optionValue
        ? data.optionValue
        : 'displayName'
      : 'displayName';
    this.controller = data ? (data.controller ? data.controller : '') : '';
    this.method = data ? (data.method ? data.method : '') : '';
    this.optionalParameter = data
      ? data.optionalParameter
        ? data.optionalParameter
        : {}
      : {};
    this.controlLabel = data
      ? data.controlLabel
        ? data.controlLabel
        : ''
      : '';
    this.isRequired = data
      ? data.isRequired
        ? data.isRequired
        : false
      : false;
    this.optionalParameterFlag = data
      ? data.optionalParameterFlag
        ? data.optionalParameterFlag
        : false
      : false;
    this.optionDisabled = data
      ? data.optionDisabled
        ? data.optionDisabled
        : 'activeInd'
      : 'activeInd';
    this.disableTill = data ? (data.disableTill ? data.disableTill : '') : '';
    this.removeInactive = data
      ? data.removeInactive
        ? data.removeInactive
        : false
      : false;
  }
}
