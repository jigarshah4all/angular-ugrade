import { Component, OnInit, Input, ViewChild, ElementRef } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { Constants } from "@constant/app.constants";
import { Router } from "@angular/router";
import { CustomValidator } from "@components/Common/Validator/CustomValidator";
import { MseriesSampleInformationService } from "@components/MSeriesSampleInformation/mseries-sample-information.service";

@Component({
    selector: "app-verify-mseries-designation-modal",
    templateUrl: "./verify-mseries-designation-modal.component.html",
    standalone: false
})
export class VerifyMseriesDesignationModalComponent implements OnInit {
  @Input() message = "Does the sample have a designation?";
  @Input() header = "M Series Designation?";
  @Input() Id;
  @ViewChild("btnClose", { static: false }) btnClose: ElementRef;

  public designationFlag;
  selectedWellDesignation;
  wellDoesntExist = false;
  totalItems = 0;
  verifyForm: UntypedFormGroup;
  wellNumber;
  wellDesignation: string;
  appConstant = new Constants();
  verifiedMsIndexKey: string;
  invalidNumber: boolean = false;
  constructor(
    public router: Router,
    public formBuilder: UntypedFormBuilder,
    public service: MseriesSampleInformationService
  ) {}

  ngOnInit() {
    this.verifyForm = this.formBuilder.group({
      txtWellNo: [
        "",
        [Validators.required, CustomValidator.mseriesWellValidator]
      ],
      verifyOption: ["no"]
    });
    this.formControlValueChanged();
  }

  navigateToPage() {
    if (
      this.verifyForm.get("txtWellNo").hasError("invalidWellName") &&
      this.verifyForm.get("txtWellNo").touched
    ) {
      this.btnClose.nativeElement.click();
      return;
    }
    if (this.verifyForm.get("verifyOption").value == "no") {
      if (this.Id == "mseriesVerifyDesignationModal") {
        this.router.navigate(["TemporaryMseriesSampleInformation"]);
      }
      this.btnClose.nativeElement.click();
      // this.router.navigate(['BoreholeInformation', 1, 2]);
    } else {
      this.wellDesignation = this.verifyForm.get("txtWellNo").value;
      if (
        this.wellDesignation &&
        this.wellDesignation.toUpperCase().includes(Constants.mSeriesNbrPrefix)
      ) {
        const mseriesNbr = this.wellDesignation
          .toUpperCase()
          .replace(Constants.mSeriesNbrPrefix, "");
        this.service
          .getMseriesSampleInfromationByMSeriesNbr(mseriesNbr)
          .then(response => {
            if (response) {
              this.verifiedMsIndexKey = response.verifiedMsIndexKey;
              this.btnClose.nativeElement.click();
              this.router.navigate([
                "MSeriesSampleProcessingSummary",
                this.verifiedMsIndexKey
              ]);
            } else {
              this.wellDoesntExist = true;
            }
          });
      } else {
        this.invalidNumber = true;
      }
    }
  }

  formControlValueChanged() {
    this.verifyForm
      .get("verifyOption")
      .valueChanges.subscribe((mode: string) => {
        if (mode === "no") {
          this.verifyForm.get("txtWellNo").clearValidators();
          this.verifyForm.get("txtWellNo").updateValueAndValidity();
          return;
        } else {
          return;
        }
      });
  }

  cancelModal() {
    this.verifyForm.reset();
  }
}
