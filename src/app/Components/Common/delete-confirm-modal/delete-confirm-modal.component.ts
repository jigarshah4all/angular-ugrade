import { Component, OnInit, Input, Output, EventEmitter } from "@angular/core";
import { Util } from "@util/app.util";
import { boreholeAccessonService } from "@components/BoreholeAccession/borehole-accession.service";
import { ToastrService } from "ngx-toastr";
import { Constants } from "@constant/app.constants";

@Component({
    selector: "app-delete-confirm-modal",
    templateUrl: "./delete-confirm-modal.component.html",
    styles: [],
    standalone: false
})
export class DeleteConfirmModalComponent implements OnInit {
  @Input() message =
    "You are about to delete the record. Do you want to continue?";
  @Input() header = "Delete Confirmation";
  @Input() ID;
  @Input() geophysicalLogIndexKey;
  @Input() modifyUserName;
  @Output() delete = new EventEmitter();
  @Output() cancel = new EventEmitter();
  appConstant = new Constants();
  constructor(
    public service: boreholeAccessonService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {}

  deleteRow() {
    if (this.geophysicalLogIndexKey) {
      const data = {
        geophysicalLogIndexKey: Util.getBlankIfIsNull(
          this.geophysicalLogIndexKey
        ),
        modifyUserName: Util.getBlankIfIsNull(this.modifyUserName)
      };
      this.service.DeleteGeoPhysicalLog(data).then(response => {
        //  if (response.Status == "Delete") {
        this.toastrService.success(this.appConstant.DataDeletedSucessMsg);

        //  }
      });
    }

    this.delete.emit();
  }

  cancelDeleteRow() {
    this.cancel.emit();
  }
}
