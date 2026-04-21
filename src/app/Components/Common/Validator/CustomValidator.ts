import { UntypedFormGroup } from "@angular/forms";

export class CustomValidator {
// Validates URL
static wellValidator(wellName): any {

    if (wellName.pristine) {
        return null;
     }
   const URL_REGEXP = /^W-\d+$/;
   const URL_REGEXPS= /^WGI-\d+$/;
   wellName.markAsTouched();
   if (URL_REGEXP.test(wellName.value.toUpperCase())|| URL_REGEXPS.test(wellName.value.toUpperCase())) {
    return null;
   }
   if (wellName.value != "") {
     return {
       invalidWellName: true
     };
   } else {
     return null;
   }
  }

static inventoryWellValidator(wellName): any {

  if (wellName.pristine) {
    return null;
  }
  const URL_REGEXP = /^W-\d+$/;

  wellName.markAsTouched();
  if (URL_REGEXP.test(wellName.value.toUpperCase())) {
    return null;
  }
  if (wellName.value != "") {
    return {
      invalidWellName: true
    };
  } else {
    return null;
  }
}

static validateValueGreaterThan(registrationFormGroup: UntypedFormGroup) {
    let sampleTopInFeetNbr = registrationFormGroup.controls.sampleTopInFeetNbr;
    let bottomFootageNbr = registrationFormGroup.controls.bottomFootageNbr;
    if (sampleTopInFeetNbr.pristine && bottomFootageNbr.pristine) {
        return null;
     }
    if (bottomFootageNbr.value != "" &&  sampleTopInFeetNbr.value !="") {
        if ( (+bottomFootageNbr.value) > (+sampleTopInFeetNbr.value)) {
            return null;
        }else{
            return {
                invalidValue: true
             };
        }
    }else{
        return null;
    }
}

static mseriesWellValidator(wellName): any {
    if (wellName.pristine) {
      return null;
    }
    const URL_REGEXP = /^M-\d+$/;
    wellName.markAsTouched();
    if (URL_REGEXP.test(wellName.value.toUpperCase())) {
      return null;
    }
    return {
      invalidWellName: true
    };
  }
}
