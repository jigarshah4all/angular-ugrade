import {
  Component,
  OnInit,
  Input,
  EventEmitter,
  ViewChild,
  Output,
  ElementRef,
} from '@angular/core';
import {Constants} from '@constant/app.constants';
import {BoreholeInformationService} from '@components/BoreholeInformation/borehole-information.service';
import {MyDatePickerModule} from 'mydatepicker';
import {SampleRecoveryModel} from './sample-recovery-detail-model';
import {SampleRecoveryBoxModel} from '@components/BoreholeInformation/sampling-detail-modal/sample-recovery-box-detail-model';
import {Util} from '@util/app.util';
import {ToastrService} from 'ngx-toastr';

@Component({
    selector: 'app-sampling-detail-modal',
    templateUrl: './sampling-detail-modal.component.html',
    styles: [],
    standalone: false
})
export class SamplingDetailModalComponent implements OnInit {
  @Input() sampleRecoveryKey = 0;
  @Input() wellNumber = 0;
  @Input() boreHoleNumber = 0;
  @ViewChild('okcancelMOkConfirmModal', { static: false }) verifyRepoConfirmModal: ElementRef;
  public appConstant = new Constants();
  public sampleRecoveryModel = new SampleRecoveryModel();
  public SampleRecoveryBoxModel = new SampleRecoveryBoxModel();
  public DatePickerOptions: MyDatePickerModule = this.appConstant
    .GobalDatePickerConfig;
  public ReBoxDatePickerOptions: MyDatePickerModule = this.appConstant
    .GobalDatePickerConfig;
  washStatusList: any[];
  boxConditionList: any[];
  sampleConditionList: any[];
  roomList: any[];
  objSampleRecoveryBox: any = {};
  boxDetailIndex: number = -1;
  tempIndex: number;
  objbhSample: any = {};
  boxCnt: string;
  boxRangeText: string;
  public onInvalidDateMsg = '';
  public onInvalidDateFlag = false;
  objSampleRecoveryBoxErrorMessageFrom: string = '';
  objSampleRecoveryBoxErrorMessageTo1: string = '';
  objSampleRecoveryBoxErrorMessageTo2: string = '';
  @Output() refreshSignal = new EventEmitter();
  @ViewChild('btnClose', { static: false }) btnClose: ElementRef;
  @ViewChild('closeBoxTypeModal', { static: false }) closeBoxTypeModal: ElementRef;
  btnSaveClick: boolean = false;
  btnaddSaveClick: boolean = false;
  public isEditMode = false;
  boxTypeList = [];
  boxTypeTotalItems;
  selectedBoxTypeDisplay = '';

  srchText;
  orderBy;
  orderByItem;
  currentPage;

  recoveryGridList = [];
  orderByItemInitialSampleRecovery;
  orderByInitialSampleRecovery;
  recoveryType;
  lastSampleRecoveryKey;

  geologistSuggestionList = ['foo', 'bar', 'bat', 'baaaaz'];
  filteredValues = [];
  autoSuggestCursorIndex = 0;
  MAX_AUTOSUGGEST_RESULTS = 6;
  lastMouseX = 0;
  lastMouseY = 0;

  constructor(
    public service: BoreholeInformationService,
    public toastrService: ToastrService
  ) {
  }

  ngOnInit() {
    this.currentPage = 1;
    this.boxTypeList = [];
    this.resetData();
    this.sampleRecoveryModel = new SampleRecoveryModel();

    this.sampleRecoveryModel.bhInventory = [];
    this.getwashStatusList();
    this.getBoxCondition();
    this.getSampleCondition();
    this.getRoom();
    this.btnSaveClick = false;
    this.btnaddSaveClick = false;
    this.selectDropdownDefault();
    this.fetchBoxTypeList();
    this.service.getGeologists().then((res: any) => {
      this.geologistSuggestionList = res.contents.map((item) => item.name);
    });
  }

  validateOnDate(date) {
    this.onInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.onInvalidDateFlag = true;
    } else {
      this.onInvalidDateFlag = false;
    }
  }

  setProcessedBy(item) {
    this.sampleRecoveryModel.sampleVerifiedBy = item;
    this.filteredValues = [];
    this.autoSuggestCursorIndex = 0;
  }

  handleAutosuggestKeypress(e) {
    if (e.keyCode == 40) {
      if (this.autoSuggestCursorIndex < this.MAX_AUTOSUGGEST_RESULTS - 1) {
        this.autoSuggestCursorIndex++;
      }
    } else if (e.keyCode == 38) {
      if (this.autoSuggestCursorIndex > 0) {
        this.autoSuggestCursorIndex--;
      }
    } else if (e.keyCode == 13) {
      let item = this.filteredValues[this.autoSuggestCursorIndex];
      if (item) {
        this.setProcessedBy(item);
      }
    }
  }

  handleMouseMove(e) {
    this.lastMouseX = e.clientX;
    this.lastMouseY = e.clientY;
  }

  handleAutosuggestMouseover(e, index) {
    if (e.clientX == this.lastMouseX && e.clientY == this.lastMouseY) {
      return;
    } else {
      this.autoSuggestCursorIndex = index;
    }
  }

  filterValues(search) {
    if (!search) {
      this.filteredValues = [];
      return [];
    }
    console.log(search);
    console.log(this.geologistSuggestionList);
    this.filteredValues = this.geologistSuggestionList.filter(
      (value) => value.indexOf(search.toUpperCase()) != -1
    );
    return this.geologistSuggestionList.filter(
      (value) => value.indexOf(search.toUpperCase()) != -1
    );
  }

  ResetBoxTypeList() {
  }

  fetchBoxTypeList() {
    this.service
      .getBoxTypesPaginated({
        searchText: this.srchText ? this.srchText : '',
        orderByItem: this.orderByItem,
        orderBy: this.orderBy,
        pageNumber: this.currentPage,
        recordPerPage: 15,
      })
      .then((res) => {
        this.boxTypeList = res['contents'];
        this.boxTypeTotalItems = res['totalItems'];
      });
  }

  confirmVerifyRepo() {
    let checkBox = <HTMLInputElement>(
      document.getElementById('verifiedInRepository')
    );
    if (this.sampleRecoveryModel.warehouseVerifiedInd) {
      checkBox.checked = true;
      this.verifyRepoConfirmModal.nativeElement.click();
    } else {
      checkBox.checked = true;
    }
  }

  changedVerifiedRepo() {
    if (this.sampleRecoveryModel.warehouseVerifiedInd) {
      this.sampleRecoveryModel.warehouseVerifiedInd = false;
      this.sampleRecoveryModel.sampleVerifiedBy = '';
      this.sampleRecoveryModel.sampleVerifiedDate = '';
    }
  }

  clearSearch() {
    this.srchText = '';
    this.service
      .getBoxTypesPaginated({
        searchText: '',
        orderByItem: this.orderByItem,
        orderBy: this.orderBy,
        pageNumber: this.currentPage,
        recordPerPage: 15,
      })
      .then((res) => {
        this.boxTypeList = res['contents'];
        this.boxTypeTotalItems = res['totalItems'];
      });
  }

  boxTypePageChanged(e) {
    this.fetchBoxTypeList();
  }

  selectBoxType(index) {
    if (this.boxTypeList[index]) {
      this.objSampleRecoveryBox.boxTypeCodeKey = this.boxTypeList[
        index
        ].boxTypeKey;
      this.selectedBoxTypeDisplay = this.boxTypeList[index].boxTypeKey;
    }
    this.closeBoxTypeModal.nativeElement.click();
  }

  CleareBoxType() {
    this.objSampleRecoveryBox.boxTypeCodeKey = '';
    this.selectedBoxTypeDisplay = '';
  }

  resetSharedWith(boxSharedIn) {
    this.objSampleRecoveryBox.sharedWith = (boxSharedIn == false) ? '' : this.objSampleRecoveryBox.sharedWith;
  }


  selectDropdownDefault(): void {
    this.sampleRecoveryModel.recoveryTypeCodeKey = '';
    this.sampleRecoveryModel.sampleUnitName = '';
    this.objSampleRecoveryBox.samplesWashedStatus = '0';
    this.objSampleRecoveryBox.boxTypeCodeKey = '0';
    this.objSampleRecoveryBox.conditionCodeBoxKey = '0';
    this.objSampleRecoveryBox.conditionCodeSampleKey = '0';
    this.objSampleRecoveryBox.fgsRoomLocCodeKey = '0';
  }

  ngOnChanges(newData) {
    this.selectDropdownDefault();
    this.boxDetailIndex = -1;
    //Will call on sampleRecoveryKey change from parent
    if (
      newData.sampleRecoveryKey.currentValue == -1 ||
      newData.sampleRecoveryKey.currentValue == -2
    ) {
      this.sampleRecoveryKey = this.lastSampleRecoveryKey;
      this.getSampleDeatils();
      return;
    }

    if (newData.sampleRecoveryKey.currentValue) {
      if (this.sampleRecoveryKey !== 0) {
        this.lastSampleRecoveryKey = this.sampleRecoveryKey;
        this.getSampleDeatils();
      }
    }

    if (this.sampleRecoveryKey === 0) {
      this.resetData();
    }
  }

  getItemInitialSampleRecovery() {
    let screenName =
      location.href.indexOf('InventoryWell') != -1
        ? 'InventoryWell'
        : 'AdditionalWell';
    this.service
      .getItemInitialSampleRecovery(
        screenName,
        this.wellNumber,
        '1',
        '',
        'asc',
        '-1',
        this.recoveryType
      )
      .then((response2) => {
        this.recoveryGridList = response2.contents;
      });
  }

  getSampleDeatils() {
    this.service.getSampleDetails(this.sampleRecoveryKey).then((response) => {
      this.recoveryType = response.recoveryTypeCodeKey;
      this.boreHoleNumber = response.boreholeNbr;
      let screenName =
        location.href.indexOf('InventoryWell') != -1
          ? 'InventoryWell'
          : 'AdditionalWell';
      // get recovery type records with response.recoveryTypeCodeKey
      this.service
        .getItemInitialSampleRecovery(
          screenName,
          this.wellNumber,
          '1',
          '',
          'asc',
          '-1',
          response.recoveryTypeCodeKey
        )
        .then((response2) => {
          this.recoveryGridList = response2.contents;
        });

      this.sampleRecoveryModel = new SampleRecoveryModel();
      this.sampleRecoveryModel = response;

      this.sampleRecoveryModel.warehouseVerifiedInd = response
        ? response.warehouseVerifiedInd
          ? response.warehouseVerifiedInd == 'Y'
          : true
        : false;
      this.sampleRecoveryModel.samplePhotosInd = response
        ? (response.samplePhotosInd != null || response.samplePhotosInd != 'null')
          ? response.samplePhotosInd == 'Y'
          : true
        : false;
      this.sampleRecoveryModel.sampleDeleteInd = response
        ? response.sampleDeleteInd
          ? response.sampleDeleteInd == 'Y'
          : true
        : false;

      for (let i = 0; i < this.sampleRecoveryModel.bhInventory.length; i++) {
        this.sampleRecoveryModel.bhInventory[i][
          'boxcomments'
          ] = this.sampleRecoveryModel.bhInventory[i]['commentText'];
      }
      this.sampleRecoveryModel.sampleReceivedDate = this.sampleRecoveryModel
        ? this.sampleRecoveryModel.sampleReceivedDate
          ? {
            date: Util.StringToDatePickerMoment(
              this.sampleRecoveryModel.sampleReceivedDate
            ),
          }
          : null
        : null;
      this.sampleRecoveryModel.sampleVerifiedDate = this.sampleRecoveryModel
        ? this.sampleRecoveryModel.sampleVerifiedDate
          ? {
            date: Util.StringToDatePickerMoment(
              this.sampleRecoveryModel.sampleVerifiedDate
            ),
          }
          : null
        : null;
      this.boxCnt = this.sampleRecoveryModel.bhInventory.length.toString();
      if (this.boxCnt !== '0') {
        this.boxRangeText = '1' + '-' + this.boxCnt;
      }
    });
  }

  getBoxCondition() {
    this.service.bindDropdown('conditionCode', 'getIdName').then((response) => {
      this.boxConditionList = response;
    });
  }

  getSampleCondition() {
    this.service.bindDropdown('conditionCode', 'getIdName').then((response) => {
      this.sampleConditionList = response;
    });
  }

  getRoom() {
    this.service
      .bindDropdown('fgsRoomLocCode', 'getIdName')
      .then((response) => {
        this.roomList = response;
      });
  }

  getwashStatusList() {
    this.service.bindDropdown('util', 'getBooleanValue').then((response) => {
      this.washStatusList = response;
    });
  }

  getTextById(list: any[], key: any) {
    const obj = list.filter((x) => x.id === key);
    if (obj && obj[0] && obj[0].displayName) {
      return obj[0].displayName;
    }
    return '';
  }

  validateAddBox() {
    this.btnaddSaveClick = true;
    this.objSampleRecoveryBoxErrorMessageFrom = '';
    this.objSampleRecoveryBoxErrorMessageTo1 = '';
    this.objSampleRecoveryBoxErrorMessageTo2 = '';
    if (
      this.objSampleRecoveryBox.topDepthStartNbr === null ||
      this.objSampleRecoveryBox.topDepthStartNbr === '' ||
      !this.objSampleRecoveryBox.bottomDepthEndNbr ||
      !this.objSampleRecoveryBox.boxNbr ||
      (this.objSampleRecoveryBox.boxSharedIn &&
        !this.objSampleRecoveryBox.sharedWith)
    ) {
      return false;
    }
    if (
      Util.getFalseIfNot(this.objSampleRecoveryBox.topDepthStartNbr) &&
      Util.getFalseIfNot(this.objSampleRecoveryBox.bottomDepthEndNbr)
    ) {
      if (
        parseInt(this.sampleRecoveryModel.sampleTopInFeetNbr) >
        parseInt(this.objSampleRecoveryBox.topDepthStartNbr)
      ) {
        this.objSampleRecoveryBoxErrorMessageFrom =
          '* Depth From should not be less than Depth Interval From';
      }
      if (
        parseInt(this.objSampleRecoveryBox.bottomDepthEndNbr) <
        parseInt(this.objSampleRecoveryBox.topDepthStartNbr)
      ) {
        this.objSampleRecoveryBoxErrorMessageTo1 =
          '* Depth To should be greater than Depth From';
      }

      if (
        parseInt(this.sampleRecoveryModel.bottomFootageNbr) <
        parseInt(this.objSampleRecoveryBox.bottomDepthEndNbr)
      ) {
        this.objSampleRecoveryBoxErrorMessageTo2 =
          '* Depth To should not be greater than Depth Interval To';
      }
      if (
        Util.getFalseIfNot(this.objSampleRecoveryBoxErrorMessageFrom) ||
        Util.getFalseIfNot(this.objSampleRecoveryBoxErrorMessageTo1) ||
        Util.getFalseIfNot(this.objSampleRecoveryBoxErrorMessageTo2)
      ) {
        return false;
      }
    }

    return true;
  }

  getBoxTypeDetail() {
  }

  addBoxDetails(boxDetails: SampleRecoveryBoxModel) {
    if (!this.validateAddBox()) {
      return;
    }
    if (boxDetails.samplesWashedStatus) {
      boxDetails.samplesWashedtxt =
        boxDetails.samplesWashedStatus.toUpperCase() === 'Y' ? 'Yes' : 'No';
    }
    boxDetails.boxSharedInd = boxDetails.boxSharedIn ? 'Y' : 'N';
    boxDetails.multiSampleBoxInd = boxDetails.multiSampleBoxIn ? 'Y' : 'N';
    if (boxDetails.boxTypeCodeKey) {
      boxDetails.boxTypeCode = this.selectedBoxTypeDisplay;
    }
    boxDetails.reboxDate = boxDetails.reboxDate ?
      boxDetails.reboxDate.date ? Util.DatePickerMomentToString(boxDetails.reboxDate.date) : null
      : null;

    if (boxDetails.conditionCodeBoxKey) {
      boxDetails.conditionCodeBox = this.getTextById(
        this.boxConditionList,
        boxDetails.conditionCodeBoxKey
      );
    }
    if (boxDetails.conditionCodeSampleKey) {
      boxDetails.conditionCodeSample = this.getTextById(
        this.sampleConditionList,
        boxDetails.conditionCodeSampleKey
      );
    }
    if (boxDetails.fgsRoomLocCodeKey) {
      boxDetails.fgsRoomLocCode = this.getTextById(
        this.roomList,
        boxDetails.fgsRoomLocCodeKey
      );
    }
    if (!this.sampleRecoveryModel.bhInventory) {
      this.sampleRecoveryModel.bhInventory = [];
    }
    if (this.boxDetailIndex > -1) {
      this.sampleRecoveryModel.bhInventory.splice(this.boxDetailIndex, 1);
      this.sampleRecoveryModel.bhInventory.splice(
        this.boxDetailIndex,
        0,
        boxDetails
      );
      this.boxDetailIndex = -1;
    } else {
      this.sampleRecoveryModel.bhInventory.push(boxDetails);
    }
    this.boxCnt = this.sampleRecoveryModel.bhInventory.length.toString();
    if (this.boxCnt !== '0') {
      this.boxRangeText = '1' + '-' + this.boxCnt;
    }
    this.objSampleRecoveryBox = {};
    this.objSampleRecoveryBox.reboxDate = null;
    this.btnaddSaveClick = false;
    this.isEditMode = false;
  }

  editBoxDetails(boxDetails: SampleRecoveryBoxModel, index: number) {
    this.isEditMode = true;
    this.boxDetailIndex = index;
    if (boxDetails.multiSampleBoxInd) {
      boxDetails.multiSampleBoxIn =
        boxDetails.multiSampleBoxInd.toUpperCase() === 'Y' ? true : false;
    }
    if (boxDetails.boxSharedInd) {
      boxDetails.boxSharedIn =
        boxDetails.boxSharedInd.toUpperCase() === 'Y' ? true : false;
    }


    boxDetails.reboxDate = boxDetails.reboxDate ? {date: Util.StringToDatePickerMoment(boxDetails.reboxDate)} : null;
    console.log(boxDetails.reboxDate);

    this.objSampleRecoveryBox = Object.assign({}, boxDetails);
  }

  deleteBoxDetails() {
    if (this.tempIndex >= 0) {
      this.sampleRecoveryModel.bhInventory.splice(this.tempIndex, 1);
    }
  }

  addSampleInfo(): void {
    if (this.SampleRecoveryBoxModel) {
      this.sampleRecoveryModel.bhInventory.push(this.SampleRecoveryBoxModel);
    }
  }

  confirmDeleteModal(index) {
    this.tempIndex = index;
  }

  validateData() {
    this.btnSaveClick = true;
    if (
      this.sampleRecoveryModel.sampleTopInFeetNbr === null ||
      this.sampleRecoveryModel.sampleTopInFeetNbr === '' ||
      !this.sampleRecoveryModel.bottomFootageNbr ||
      !this.sampleRecoveryModel.recoveryTypeCodeKey ||
      (this.sampleRecoveryModel.samplePhotosInd &&
        !this.sampleRecoveryModel.sampleCommentText)
    ) {
      return false;
    }
    if (
      this.sampleRecoveryModel.recoveryTypeCodeKey !== 'CCR' &&
      this.sampleRecoveryModel.recoveryTypeCodeKey !== 'VBC' &&
      this.sampleRecoveryModel.recoveryTypeCodeKey !== 'RTS' &&
      !this.sampleRecoveryModel.sampleCnt
    ) {
      return false;
    }
    if (
      this.sampleRecoveryModel.warehouseVerifiedInd &&
      !this.sampleRecoveryModel.sampleVerifiedDate
    ) {
      return false;
    }
    if (
      this.sampleRecoveryModel.warehouseVerifiedInd &&
      !this.sampleRecoveryModel.sampleVerifiedBy
    ) {
      return false;
    }

    if (
      this.sampleRecoveryModel.sampleTopInFeetNbr >=
      this.sampleRecoveryModel.bottomFootageNbr
    ) {
      return false;
    }
    return true;
  }

  saveSampleDetail(): void {
    if (!this.validateData()) {
      return;
    }
    const bhInvetory = [];
    if (
      this.sampleRecoveryModel.bhInventory &&
      this.sampleRecoveryModel.bhInventory.length > 0
    ) {
      for (let i = 0; i < this.sampleRecoveryModel.bhInventory.length; i++) {
        const obj = {
          boxNbr: this.sampleRecoveryModel.bhInventory[i].boxNbr,
          topDepthStartNbr: this.sampleRecoveryModel.bhInventory[i]
            .topDepthStartNbr,
          bottomDepthEndNbr: this.sampleRecoveryModel.bhInventory[i]
            .bottomDepthEndNbr,
          boxTypeCode: {
            boxTypeKey: this.sampleRecoveryModel.bhInventory[i].boxTypeCodeKey,
          },
          trackingNbr: this.sampleRecoveryModel.bhInventory[i].trackingNbr,
          conditionCodeBox: {
            conditionKey: this.sampleRecoveryModel.bhInventory[i]
              .conditionCodeBoxKey,
          },
          conditionCodeSample: {
            conditionKey: this.sampleRecoveryModel.bhInventory[i]
              .conditionCodeSampleKey,
          },
          fgsRoomLocCode: {
            fgsRoomLocKey: this.sampleRecoveryModel.bhInventory[i]
              .fgsRoomLocCodeKey,
          },
          warehouseShelfRowNbr: this.sampleRecoveryModel.bhInventory[i]
            .warehouseShelfRowNbr,
          warehouseShelfColumnNbr: this.sampleRecoveryModel.bhInventory[i]
            .warehouseShelfColumnNbr,
          warehouseShelfNbr: this.sampleRecoveryModel.bhInventory[i]
            .warehouseShelfNbr,
          unwashedSampleCnt: this.sampleRecoveryModel.bhInventory[i]
            .unwashedSampleCnt,
          washedSampleCnt: this.sampleRecoveryModel.bhInventory[i]
            .washedSampleCnt,
          photoFileText: this.sampleRecoveryModel.bhInventory[i].photoFileText,
          reboxDate: this.sampleRecoveryModel.bhInventory[i].reboxDate
            ? this.sampleRecoveryModel.bhInventory[i].reboxDate.formatted ?
              Util.DateFormatForDBWithSlash(
                this.sampleRecoveryModel.bhInventory[i].reboxDate
              ) : this.sampleRecoveryModel.bhInventory[i].reboxDate
            : '',
          multiSampleBoxInd: this.sampleRecoveryModel.bhInventory[i]
            .multiSampleBoxInd,
          boxSharedInd: this.sampleRecoveryModel.bhInventory[i].boxSharedInd,
          createUserName: localStorage.getItem('userID'),
          samplesWashedStatus: this.sampleRecoveryModel.bhInventory[i]
            .samplesWashedStatus,
          commentText: this.sampleRecoveryModel.bhInventory[i].boxcomments,
          sharedWith: this.sampleRecoveryModel.bhInventory[i].sharedWith,
        };
        if (
          !this.sampleRecoveryModel.bhInventory[i].boxTypeCodeKey ||
          this.sampleRecoveryModel.bhInventory[i].boxTypeCodeKey == '0'
        ) {
          delete obj.boxTypeCode;
        }
        if (
          !this.sampleRecoveryModel.bhInventory[i].conditionCodeBoxKey ||
          this.sampleRecoveryModel.bhInventory[i].conditionCodeBoxKey == '0'
        ) {
          delete obj.conditionCodeBox;
        }

        if (
          !this.sampleRecoveryModel.bhInventory[i].conditionCodeSampleKey ||
          this.sampleRecoveryModel.bhInventory[i].conditionCodeSampleKey == '0'
        ) {
          delete obj.conditionCodeSample;
        }
        if (
          !this.sampleRecoveryModel.bhInventory[i].fgsRoomLocCodeKey ||
          this.sampleRecoveryModel.bhInventory[i].fgsRoomLocCodeKey == '0'
        ) {
          delete obj.fgsRoomLocCode;
        }
        bhInvetory.push(obj);
      }
    }
    this.objbhSample = {};
    if (this.sampleRecoveryKey > 0) {
      this.objbhSample.bhSampleKey = this.sampleRecoveryKey;
      this.objbhSample.createTs = Util.getSysCreateTs();
      this.objbhSample.modifyUserName = localStorage.getItem('userID');
    }
    this.objbhSample.verifiedBhIndexe = {verifiedBhIndexKey: this.wellNumber};
    this.objbhSample.sampleTopInFeetNbr = this.sampleRecoveryModel.sampleTopInFeetNbr;
    this.objbhSample.bottomFootageNbr = this.sampleRecoveryModel.bottomFootageNbr;

    if (this.sampleRecoveryModel.recoveryTypeCodeKey) {
      // this.objbhSample.sampleTypeCode = {
      //   sampleTypeKey: this.sampleRecoveryModel.recoveryTypeCodeKey,
      // };
      this.objbhSample.recoveryTypeCode = {
        recoveryTypeKey: this.sampleRecoveryModel.recoveryTypeCodeKey,
      };
    }
    this.objbhSample.sampleReceivedDate = this.sampleRecoveryModel
      .sampleReceivedDate
      ? this.sampleRecoveryModel.sampleReceivedDate.formatted
      : '';
    this.objbhSample.warehouseVerifiedInd = this.sampleRecoveryModel
      .warehouseVerifiedInd
      ? 'Y'
      : 'N';
    this.objbhSample.sampleVerifiedBy = this.sampleRecoveryModel.sampleVerifiedBy;
    this.objbhSample.sampleVerifiedDate = this.sampleRecoveryModel
      .sampleVerifiedDate
      ? Util.DateFormatFromUI(this.sampleRecoveryModel.sampleVerifiedDate)
      : null;
    this.objbhSample.samplePhotosInd = this.sampleRecoveryModel.samplePhotosInd
      ? 'Y'
      : 'N';
    this.objbhSample.sampleDeleteInd = this.sampleRecoveryModel.sampleDeleteInd
      ? 'Y'
      : 'N';
    this.objbhSample.sampleCnt = this.sampleRecoveryModel.sampleCnt;
    this.objbhSample.missingIntervalText = this.sampleRecoveryModel.missingIntervalText;
    this.objbhSample.averageIntervalNbr = this.sampleRecoveryModel.averageIntervalNbr;
    this.objbhSample.sampleCommentText = this.sampleRecoveryModel.sampleCommentText;
    this.objbhSample.createUserName = localStorage.getItem('userID');
    this.objbhSample.sampleUnitName = this.sampleRecoveryModel.sampleUnitName;
    this.objbhSample['summaryRecordInd'] = true;

    const objSave = {
      bhSample: this.objbhSample,
      bhInvetory: bhInvetory,
    };
    this.service.saveSampleDetail(objSave).then(
      (response) => {
        if (response.error) {
          this.toastrService.error(
            response.error.message,
            'Borehole Sample Recovery'
          );
        } else if (response.Status === 'Error') {
          this.toastrService.error(
            response.Message,
            'Borehole Sample Recovery'
          );
        } else if (response.Status === 'Success') {
          this.resetData();

          this.toastrService.success(
            response.Message,
            'Borehole Sample Recovery'
          );
          this.refreshSignal.emit();
          this.btnClose.nativeElement.click();
        }
        this.btnSaveClick = false;
      },
      (error) => {
        this.toastrService.error(this.appConstant.DataSaveFailureMsg);
      }
    );
  }

  resetData(): void {
    this.sampleRecoveryModel = new SampleRecoveryModel();
    this.objSampleRecoveryBox = [];
    this.sampleRecoveryModel.sampleReceivedDate = null;
    this.sampleRecoveryModel.sampleReceivedDate = null;
    this.sampleRecoveryModel.sampleVerifiedDate = null;
    this.objSampleRecoveryBox.reboxDate = null;
    this.boxCnt = '';
    this.boxRangeText = '';
    this.btnSaveClick = false;
    this.btnaddSaveClick = false;
    this.boxDetailIndex = -1;
    this.objSampleRecoveryBoxErrorMessageFrom = '';
    this.objSampleRecoveryBoxErrorMessageTo1 = '';
    this.objSampleRecoveryBoxErrorMessageTo2 = '';
    this.objSampleRecoveryBox = {};
    this.selectDropdownDefault();
    this.isEditMode = false;
  }
}
