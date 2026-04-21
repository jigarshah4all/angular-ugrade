import { DropdownOptionConfig } from '@components/Common/dropdown/dropdown';
import { MyDatePickerModule } from 'mydatepicker';
export class Constants {
  public static networkPath =
    '\\\\192.168.5.55\\Dev_FileTransfer_Only\\Uploads\\';
  public static globalDateFormatForDatePicker = 'mm/dd/yyyy';
  get globalDateFormatText() {
    return 'MM/dd/yyyy';
  }
  public static globalDateTimeFormatText = 'MM/dd/yyyy HH:mm';
  public static pollingPendingCommandMessage =
    'Use this option to revive a DEAD site or to force any' +
    ' pending commands to be sent to the site as soon as possible.' +
    ' You can also use this option to force a' +
    ' test call to a LIVE site to verify communication.';
  public static initialPageNumber = 1;

  public static orderByAsc = 'asc';
  public static orderByDesc = 'desc';
  public static wellNumberPrefix = 'W-';
  public static mSeriesNbrPrefix = 'M-';
  public static additinalWellNumberPrefix = 'WGI-';
  public invalidDateMessage = 'The Date is invalid';
  public static oneHourMiliSeconds = 3600000;

  public static deleteConfirmMessage =
    'You are about to permanently delete this record. Are you sure you want to continue?';

  public dateFormatTip = 'MM/DD/YYYY';
  public validation_Msg = 'Only positive numbers are allowed';
  public validation2_0Msg = 'Only 2 digit numbers are allowed. e.g. 99';
  public validation3_0Msg = 'Only 3 digit numbers are allowed. e.g. 999';
  public validation4_0Msg = 'Only 4 digit numbers are allowed. e.g. 9999';
  public validation5_0Msg = 'Only 5 digit numbers are allowed. e.g. 99999';
  public validation8_0Msg = 'Only 8 digit numbers are allowed. e.g. 99999999';
  public validation10_0Msg =
    'Only 10 digit numbers are allowed. e.g. 9999999999';
  public validationLat_DMsg = 'Latitude degree must be less than 90';

  public validationLat_MMsg = 'Latitude minutes must be less than 60';

  public validationLat_SMsg = 'Latitude seconds must be less than 60';

  public validationLong_DMsg = 'Longitude degree must be less than 180';
  public validationLong_MMsg = 'Longitude minutes must be less than 60';
  public validationLong_SMsg = 'Longitude seconds must be less than 60';
  public validationLatLngMsg = 'Only 2 digit numbers are allowed. e.g. 12';
  public validation6_2Msg =
    'Only 6 digit numbers including 2 decimal places are allowed. e.g. 1234.12';
  public validation6_4Msg =
    'Only 6 digit numbers including 4 decimal places are allowed. e.g. 12.1234';
  public validation8_6Msg =
    'Only 8 digit numbers including 6 decimal places are allowed. e.g. 12.123456';
  public validation6_3Msg =
    'Only 6 digit numbers including 3 decimal places are allowed. e.g. 123.123';
  public validation7_2Msg =
    'Only 7 digit numbers including 2 decimal places are allowed. e.g. 12345.12';
  public validation8_2Msg =
    'Only 8 digit numbers including 2 decimal places are allowed. e.g. 123456.12';
  public validation9_3Msg =
    'Only 9 digit numbers including 3 decimal places are allowed. e.g. 123456.123';
  public validation12_6Msg =
    'Only 12 digit numbers including 6 decimal places are allowed. e.g. 123456.123456';
  public validation6_out_2Msg =
    'Only 6 digits and 2 decimals are allowed. e.g. 123456.12';
  public validation8_out_2Msg =
    'Only 8 digits and 2 decimals are allowed. e.g. 12345678.12';

  public add_New_Exposure_Role = [
    'REPOSITORY MANAGER',
    'DATA ENTRY',
    'BUSINESS ADMINISTRATOR',
    'BUSINESS USER',
  ];
  public edit_Exposure_Role = ['ARCHIVIST', 'DB ADMINISTRATOR'];
  public edit_FGS_Publication_Role = ['ARCHIVIST', 'DB ADMINISTRATOR'];
  public delete_FGS_Publication_Role = ['DB ADMINISTRATOR'];
  public add_FGS_Publication_Role = ['ARCHIVIST', 'DB ADMINISTRATOR'];

  get NoDataFoundMsg() {
    return 'No records returned';
  }

  get requiredFieldErrorMsg() {
    return 'is required';
  }
  get isInvalidDate() {
    return 'or invalid';
  }
  get yearFormatMsg() {
    return 'should be in YYYY format.';
  }
  get DataSaveSucessMsg() {
    return 'Data Saved Successfully';
  }

  get DataSaveFailureMsg() {
    return 'Data Saved Failed';
  }

  get DataDeleteFailureMsg() {
    return 'Data Deletion Failed';
  }

  get DataDeletedSucessMsg() {
    return 'Data Deleted Successfully';
  }

  get minDateErrorMsg() {
    return 'should be greater than';
  }

  get notMorethan999() {
    return 'should be less than 999';
  }

  get recordsPerPage() {
    return 15;
  }

  get minRecordsPerPage() {
    return 10;
  }

  get wellNumberAssignedSuccess() {
    return 'well No. assigned successfully.';
  }

  get mNumberAssignedSuccess() {
    return 'M No. assigned successfully.';
  }

  public GobalDatePickerConfig: MyDatePickerModule = {
    dateFormat: Constants.globalDateFormatForDatePicker,
    height: '30px',
    disableSince: {
      year: new Date().getFullYear(),
      month: new Date().getMonth() + 1,
      day: new Date().getDate() + 1,
    },
    disableUntil: {
      year: 1799,
      month: 12,
      day: 31,
    },
  };

  public globaldatePickerConfig = {
    disableUntil: {
      year: 1799,
      month: 12,
      day: 31,
    },
    dateFormat: 'mm/dd/yyyy',
  };

  public static pageLimitList = [
    { id: 5, displayName: 5 },
    { id: 10, displayName: 10 },
    { id: 25, displayName: 25 },
    { id: 50, displayName: 50 },
    { id: -1, displayName: 'All' },
  ];

  /* public static weekDaysList = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  public static monthList = {
      'January': 1,
      'February': 2,
      'March': 3,
      'April': 4,
      'May': 5,
      'June': 6,
      'July': 7,
      'August': 8,
      'September': 9,
      'October': 10,
      'November': 11,
      'December': 12,
      '01': 'January',
      '02': 'February',
      '03': 'March',
      '04': 'April',
      '05': 'May',
      '06': 'June',
      '07': 'July',
      '08': 'August',
      '09': 'September',
      '10': 'October',
      '11': 'November',
      '12': 'December'
  }; */

  public static monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  public static quaMonList = [
    { id: '1st Quarter', displayName: '1st Quarter' },
    { id: '2nd Quarter', displayName: '2nd Quarter' },
    { id: '3rd Quarter', displayName: '3rd Quarter' },
    { id: '4th Quarter', displayName: '4th Quarter' },
    { id: 'Year', displayName: 'Year' },
    { id: 'January', displayName: 'January' },
    { id: 'February', displayName: 'February' },
    { id: 'March', displayName: 'March' },
    { id: 'April', displayName: 'April' },
    { id: 'May', displayName: 'May' },
    { id: 'June', displayName: 'June' },
    { id: 'July', displayName: 'July' },
    { id: 'August', displayName: 'August' },
    { id: 'September', displayName: 'September' },
    { id: 'October', displayName: 'October' },
    { id: 'November', displayName: 'November' },
    { id: 'December', displayName: 'December' },
  ];

  public static monthArrList = [
    { id: 'January', displayName: 'January' },
    { id: 'February', displayName: 'February' },
    { id: 'March', displayName: 'March' },
    { id: 'April', displayName: 'April' },
    { id: 'May', displayName: 'May' },
    { id: 'June', displayName: 'June' },
    { id: 'July', displayName: 'July' },
    { id: 'August', displayName: 'August' },
    { id: 'September', displayName: 'September' },
    { id: 'October', displayName: 'October' },
    { id: 'November', displayName: 'November' },
    { id: 'December', displayName: 'December' },
  ];

  /////////////////////////////////// DropDown Config////////////////////////////////////////////

  public LatitudeConfig: DropdownOptionConfig = {
    controller: 'util',
    method: 'getLatitudeDirectionList',
    controlLabel: 'Direction',
  };
  public LatitudeConfigDisabled: DropdownOptionConfig = {
    controller: 'util',
    method: 'getLatitudeDirectionList',
    controlLabel: 'Direction',
    disabled: 'true',
  };
  public LongitudeConfig: DropdownOptionConfig = {
    controller: 'util',
    method: 'getLongitudeDirectionList',
    controlLabel: 'Direction',
  };
  public LongitudeConfigDisabled: DropdownOptionConfig = {
    controller: 'util',
    method: 'getLongitudeDirectionList',
    controlLabel: 'Direction',
    disabled: 'true',
  };
  public QuadConfig: DropdownOptionConfig = {
    controller: 'quarterCode',
    method: 'getIdName',
    controlLabel: 'Quarters',
  };
  public HorizDatum: DropdownOptionConfig = {
    controller: 'fgsDatumCode',
    method: 'getHorizontalIdName',
    controlLabel: 'Horizontal Datum',
  };
  public HorizDatum2: DropdownOptionConfig = {
    controller: 'fgsDatumCode',
    method: 'getHorizontalIdName',
    controlLabel: 'Horizontal Datum',
    isRequired: true,
  };
  public VertDatum: DropdownOptionConfig = {
    controller: 'fgsDatumCode',
    method: 'getVerticalIdName',
    controlLabel: 'Vertical Datum',
  };

  public VertDatum2: DropdownOptionConfig = {
    controller: 'fgsDatumCode',
    method: 'getVerticalIdName',
    controlLabel: 'Vertical Datum',
    isRequired: true,
  };

  public SampleTypeConfig: DropdownOptionConfig = {
    controller: 'sampleTypeCode',
    method: 'getIdName',
    controlLabel: 'Sample Type',
  };

  public SampleTypeConfig2: DropdownOptionConfig = {
    controller: 'sampleTypeCode',
    method: 'getIdName',
    controlLabel: 'Sample Type',
    isRequired: true,
  };

  public AnalysisCategoryCodeConfig: DropdownOptionConfig = {
    controller: 'analysisCategoryCode',
    method: 'getIdName',
    controlLabel: 'Analysis Category',
  };

  public AnalysisTypeCodeConfig: DropdownOptionConfig = {
    controller: 'analysisTypeCode',
    method: 'getIdNameByAnalysisCategoryKey',
    controlLabel: 'Analysis Type',
    optionalParameterFlag: true,
  };

  public TypeConfig: DropdownOptionConfig = {
    controller: 'altCoordSysCode',
    method: 'getIdName',
    controlLabel: 'Type',
  };

  public DatumConfig: DropdownOptionConfig = {
    controller: 'fgsDatumCode',
    method: 'getVerticalIdName',
    controlLabel: 'Vertical Datum',
  };

  public WaterManagementConfig: DropdownOptionConfig = {
    controller: 'waterMgmtDistrictCode',
    method: 'getIdName',
    controlLabel: 'Water Management District',
  };

  public WellTypeConfig: DropdownOptionConfig = {
    controller: 'bhTypeCode',
    method: 'getIdName',
    controlLabel: 'Borehole Type',
  };

  public WellTypeConfigWithRequired: DropdownOptionConfig = {
    controller: 'bhTypeCode',
    method: 'getIdName',
    controlLabel: 'Borehole Type',
    isRequired: true,
  };

  public WellUseConfig: DropdownOptionConfig = {
    controller: 'bhUsageCode',
    method: 'getIdNameByBhTypeKey',
    optionalParameterFlag: true,
    controlLabel: 'Borehole Use',
  };

  public WellUseConfig2: DropdownOptionConfig = {
    controller: 'bhUsageCode',
    method: 'getIdNameByBhTypeKey',
    optionalParameterFlag: true,
    controlLabel: 'Borehole Use',
  };

  public WellStatusConfig: DropdownOptionConfig = {
    controller: 'bhStatusCode',
    method: 'getIdName',
    controlLabel: 'Well Status',
  };

  public WellStatusConfig2: DropdownOptionConfig = {
    controller: 'bhStatusCode',
    method: 'getIdName',
    controlLabel: 'Borehole Status',
  };
  public FgsProgramConfig: DropdownOptionConfig = {
    controller: 'FgsProgramAreaCode',
    method: 'getIdName',
    controlLabel: 'Program Area',
    isRequired: true,
  };

  public StateConfig: DropdownOptionConfig = {
    controller: 'apiStateCode',
    method: 'getIdName',
    controlLabel: ' State/Territory',
  };

  public County250Config: DropdownOptionConfig = {
    controller: 'apiCountyCode',
    method: 'getIdNameByApiStateKey',
    controlLabel: 'County / 250K Quad',
    optionalParameterFlag: true,
  };

  public County250Config2: DropdownOptionConfig = {
    controller: 'apiCountyCode',
    method: 'getIdNameByApiStateKey',
    controlLabel: 'County',
    optionalParameterFlag: true,
  };

  public Quad24KConfig: DropdownOptionConfig = {
    controller: 'quadrangleMapCode',
    method: 'getIdNameByApiCountKeyNoExpiry',
    optionalParameterFlag: true,
    controlLabel: 'USGS 24K Quad',
  };
  public Quad24KNoExpiryConfig: DropdownOptionConfig = {
    controller: 'quadrangleMapCode',
    method: 'getIdNameByApiCountKeyNoExpiry',
    optionalParameterFlag: true,
    controlLabel: 'USGS 24K Quad',
  };
  public Quad24KIndicatorConfig: DropdownOptionConfig = {
    controller: 'quadrangleMapCode',
    method: 'getIdNameByApiCountKeyWithIndicator',
    optionalParameterFlag: true,
    controlLabel: 'USGS 24K Quad',
  };

  public CountryConfig: DropdownOptionConfig = {
    controller: 'countryCode',
    method: 'getIdName',
    controlLabel: 'Country',
    isRequired: true,
  };

  public CountybyWmdconfig: DropdownOptionConfig = {
    // controller: 'waterMgmtDistrictCode',
    // method: 'getIdNameByWaterMgmtDistrictKey',
    controller: 'apiCountyCode',
    method: 'getIdNameByWaterMgmtDistrictCode',
    optionalParameterFlag: true,
    controlLabel: 'County',
  };

  public Quad100KConfig: DropdownOptionConfig = {
    controller: 'quadrangleMapCode',
    method: 'getUsgs100kSheetName',
    controlLabel: 'USGS 100k Quadrangle',
    optionalParameterFlag: true,
  };
  public Quad100KConfigAll: DropdownOptionConfig = {
    controller: 'quadrangleMapCode',
    method: 'getUsgs100kSheetName',
    controlLabel: 'USGS 100k Quadrangle',
    // optionKey: 'quadrangleMapKey',
    // optionValue: 'usgs100kSheetName',
  };

  public HorDatumConfig: DropdownOptionConfig = {
    controller: 'fgsDatumCode',
    method: 'getHorizontalIdName',
    controlLabel: 'Horizontal Datum',
  };

  public HorDatumConfigReq: DropdownOptionConfig = {
    controller: 'fgsDatumCode',
    method: 'getHorizontalIdName',
    controlLabel: 'Horizontal Datum',
    isRequired: true,
  };

  public HorDatumConfigDisabled: DropdownOptionConfig = {
    controller: 'fgsDatumCode',
    method: 'getHorizontalIdName',
    controlLabel: 'Horizontal Datum',
    disabled: 'true',
  };

  //

  public HorDatumConfigReqired: DropdownOptionConfig = {
    controller: 'acqMethodCode',
    method: 'getHorizontalIdName',
    controlLabel: 'Horizontal Datum',
    isRequired: true,
  };

  public HorDatumConfigReqired2: DropdownOptionConfig = {
    controller: 'fgsDatumCode',
    method: 'getHorizontalIdName',
    controlLabel: 'Horizontal Datum',
  };

  public RefPointConfig: DropdownOptionConfig = {
    controller: 'elevationRefCode',
    method: 'getIdName',
    controlLabel: 'Reference Point',
  };

  public HorizontalMethodConfig: DropdownOptionConfig = {
    controller: 'acqMethodCode',
    method: 'getHorizontalIdName',
    controlLabel: 'Horizontal Method',
  };

  public DrillMaterialConfig: DropdownOptionConfig = {
    controller: 'DrillMaterialCode',
    method: 'getIdNameByActivityKey',
    controlLabel: 'Material',
    optionalParameterFlag: true,
  };
  public DrillActivityConfig: DropdownOptionConfig = {
    controller: 'DrillActivityCode',
    method: 'getIdName',
    controlLabel: 'Activity',
    isRequired: true,
  };

  // public VerticalMethodConfig: DropdownOptionConfig = {
  //   controller: "acqMethodCode",
  //   method: "getVerticalIdName",
  //   controlLabel: "Vertical"
  // };

  public VerticalMethodConfig: DropdownOptionConfig = {
    controller: 'acqMethodCode',
    method: 'getVerticalIdName',
    controlLabel: 'Vertical Method',
  };

  public ConflictConfig: DropdownOptionConfig = {
    controller: 'inventoryQaTypeCode',
    method: 'getIdName',
    controlLabel: 'Conflict Type',
  };
  public FileLocationConfig: DropdownOptionConfig = {
    controller: 'fileStorePathCode',
    method: 'getIdName',
    controlLabel: 'File Location',
  };
  public FileLocationConfig2: DropdownOptionConfig = {
    controller: 'fileStorePathCode',
    method: 'getIdName',
    controlLabel: 'File Location',
  };
  // drill activity type code table is not given
  public ActivityTypeConfig: DropdownOptionConfig = {
    controller: 'util',
    method: 'getDrillActivityIdName',
    controlLabel: 'Activity Type',
    isRequired: true,
  };
  public DiameterConfig: DropdownOptionConfig = {
    controller: 'util',
    method: 'getDiameterList',
    controlLabel: '',
  };
  // This is going to be new code table, which is not there in PDM.
  public MaterialConfig: DropdownOptionConfig = {
    controller: 'util',
    method: 'getDrillMaterialIdName',
    controlLabel: 'Material',
  };
  public MaterialConfig2: DropdownOptionConfig = {
    controller: 'util',
    method: 'getDrillMaterialIdName',
    controlLabel: 'Material',
    isRequired: false,
  };
  public MethodConfig: DropdownOptionConfig = {
    controller: 'drillMethodCode',
    method: 'getIdName',
    controlLabel: 'Method',
  };
  public MethodConfig2: DropdownOptionConfig = {
    controller: 'drillMethodCode',
    method: 'getIdName',
    controlLabel: 'Method',
    isRequired: false,
  };
  public RigConfig: DropdownOptionConfig = {
    controller: 'drillEquipmentCode',
    method: 'getIdName',
    controlLabel: 'Rig Used',
  };
  public ImageQualityConfig: DropdownOptionConfig = {
    controller: 'imageQualityCode',
    method: 'getIdName',
    controlLabel: 'Image Quality',
  };
  public ImageQualityConfig2: DropdownOptionConfig = {
    controller: 'imageQualityCode',
    method: 'getIdName',
    controlLabel: 'Image Quality',
    isRequired: true,
  };
  public MediaTypeConfig: DropdownOptionConfig = {
    controller: 'geophysicalLogMediaCode',
    method: 'getIdName',
    controlLabel: 'Media Type',
  };
  public MediaTypeConfig2: DropdownOptionConfig = {
    controller: 'geophysicalLogMediaCode',
    method: 'getIdName',
    controlLabel: 'Media Type',
    isRequired: true,
  };
  public documentConditionConfig: DropdownOptionConfig = {
    controller: 'conditionCode',
    method: 'getIdName',
    controlLabel: 'Document Condition',
  };
  public documentConditionConfig2: DropdownOptionConfig = {
    controller: 'conditionCode',
    method: 'getIdName',
    controlLabel: 'Document Condition',
    isRequired: true,
  };

  public documentTypeConfig: DropdownOptionConfig = {
    controller: 'docTypeCode',
    method: 'getIdName',
    controlLabel: 'Document Type',
    isRequired: false,
  };

  public GeoPhysicalTypeConfig: DropdownOptionConfig = {
    controller: 'geophysicalTypeCode',
    method: 'getIdName',
    controlLabel: 'Type',
    isRequired: true,
  };
  public FCConfig: DropdownOptionConfig = {
    controller: 'util',
    method: 'getFCList',
    controlLabel: 'F/C',
  };

  public locVerificationMethodConfig: DropdownOptionConfig = {
    controller: 'locVerMethodCode',
    method: 'getIdName',
    controlLabel: 'Verification Method',
  };
  public accuracyConfig: DropdownOptionConfig = {
    controller: 'LocAccuracyCode',
    method: 'getIdName',
    controlLabel: 'Confidence Level',
  };

  public accuracyConfig2: DropdownOptionConfig = {
    controller: 'LocAccuracyCode',
    method: 'getIdName',
    controlLabel: 'Confidence Level',
  };
  // public collectionMethodConfig: DropdownOptionConfig = {
  //   controller: 'LocAccuracyCode',
  //   method: 'getIdName',
  //   controlLabel: 'Collection Method',
  // };
  public StickUpReferenceConfig: DropdownOptionConfig = {
    controller: 'VerticalRefCode',
    method: 'getIdName',
    controlLabel: 'Reference',
  };
  public WalStickUpReferenceConfig: DropdownOptionConfig = {
    controller: 'VerticalRefCode',
    method: 'getIdName',
    controlLabel: 'Reference',
  };
  //Home Filter

  public CountyConfig: DropdownOptionConfig = {
    controller: 'apiCountyCode',
    method: 'getIdName',
    controlLabel: 'County',
  };

  public formationConfig: DropdownOptionConfig = {
    controller: 'formationCode',
    method: 'getIdName',
    controlLabel: 'Formation',
  };
  // End Home Filter

  public RecoveryTypeConfig: DropdownOptionConfig = {
    controller: 'recoveryTypeCode',
    method: 'getIdName',
    controlLabel: 'Recovery Type',
    isRequired: true,
  };
  public RecoveryTypeConfigNotReq: DropdownOptionConfig = {
    controller: 'recoveryTypeCode',
    method: 'getIdName',
    controlLabel: 'Recovery Type',
    isRequired: false,
  };
  public RecoveryTypeConfig2: DropdownOptionConfig = {
    controller: 'recoveryTypeCode',
    method: 'getIdName',
    controlLabel: '',
    isRequired: true,
  };
  public ReceivedInConfig: DropdownOptionConfig = {
    controller: 'util',
    method: 'getReceivedInSampleList',
    controlLabel: 'Received In',
    isRequired: true,
  };

  public PreProcessingStorageLocationConfig: DropdownOptionConfig = {
    controller: 'fgsRoomLocCode',
    method: 'getIdName',
    controlLabel: 'Pre-Processing Storage Location',
    isRequired: true,
  };
  public DocumentStorageLocationConfig: DropdownOptionConfig = {
    controller: 'fgsRoomLocCode',
    method: 'getIdName',
    controlLabel: 'Document Storage Location',
    isRequired: true,
  };
  public SortLevel1Config: DropdownOptionConfig = {
    controller: 'recoveryTypeCode',
    method: 'getSortLevelListForBoreholeProcessingLog',
    controlLabel: 'Sort Level 1:',
  };

  public SortLevel2Config: DropdownOptionConfig = {
    controller: 'util',
    method: 'getSortLevelListForBoreholeProcessingLog',
    controlLabel: 'Sort Level 2:',
  };

  public County250ConfigByStateKey: DropdownOptionConfig = {
    controller: 'apiCountyCode',
    method: 'getIdNameByApiStateKey',
    controlLabel: 'County / 250K Quad',
    isRequired: true,
  };
  public sampleWashStatus: DropdownOptionConfig = {
    controller: 'util',
    method: 'getBooleanValue',
    controlLabel: 'Wash Status:',
  };

  public boxType: DropdownOptionConfig = {
    controller: 'boxTypeCode',
    method: 'getIdName',
    controlLabel: 'Box Type',
  };

  public room: DropdownOptionConfig = {
    controller: 'fgsRoomLocCode',
    method: 'getIdName',
    controlLabel: 'Room',
  };

  public BoxCondition: DropdownOptionConfig = {
    controller: 'conditionCode',
    method: 'getIdName',
    controlLabel: 'Box Condition',
  };

  public SampleCondition: DropdownOptionConfig = {
    controller: 'conditionCode',
    method: 'getIdName',
    controlLabel: 'Sample Condition',
  };

  public ReceivedIn: DropdownOptionConfig = {
    controller: 'util',
    method: '/getReceivedInSampleList',
    controlLabel: 'Received In',
  };

  public SizeModeConfig: DropdownOptionConfig = {
    controller: 'grainSizeCode',
    method: 'getIdName',
    controlLabel: '',
  };

  public RockTypeConfig: DropdownOptionConfig = {
    controller: 'rockTypeCode',
    method: 'getIdName',
    controlLabel: 'Rock Type',
  };

  public RockTypeConfig2: DropdownOptionConfig = {
    controller: 'rockTypeCode',
    method: 'getIdName',
    controlLabel: 'Rock Type',
    isRequired: true,
  };

  public SphericityCodeConfig: DropdownOptionConfig = {
    controller: 'sphericityCode',
    method: 'getIdName',
    controlLabel: 'Sphericity',
  };

  public RoundnessCodeConfig: DropdownOptionConfig = {
    controller: 'roundnessCode',
    method: 'getIdName',
    controlLabel: '',
  };

  public AlterationCodeConfig: DropdownOptionConfig = {
    controller: 'alterationCode',
    method: 'getIdName',
    controlLabel: 'Alteration',
  };

  public CrystalinityCodeConfig: DropdownOptionConfig = {
    controller: 'crystalinityCode',
    method: 'getIdName',
    controlLabel: 'Crystallinity',
  };

  public IndurationCodeConfig: DropdownOptionConfig = {
    controller: 'indurationCode',
    method: 'getIdName',
    controlLabel: 'Induration',
  };

  public CementConfig: DropdownOptionConfig = {
    controller: 'cementCode',
    method: 'getIdName',
    controlLabel: '',
  };

  public AccessoryMineralsConfig: DropdownOptionConfig = {
    controller: 'accessoryCode',
    method: 'getIdName',
    controlLabel: 'Accessory Minerals',
  };

  public VerificationMethodConfig: DropdownOptionConfig = {
    controller: 'locVerMethodCode',
    method: 'getIdName',
    controlLabel: 'Verification Method',
    isRequired: true,
  };

  public AccuracyConfig: DropdownOptionConfig = {
    controller: 'LocAccuracyCode',
    method: 'getIdName',
    controlLabel: 'Confidence Level',
    isRequired: true,
  };

  public CollectionMethodConfig: DropdownOptionConfig = {
    controller: 'coordinateMethodCodes',
    method: 'getIdName',
    controlLabel: 'Collection Method',
    isRequired: true,
  };

  public formationCodeConfig: DropdownOptionConfig = {
    controller: 'formationCode',
    method: 'getIdName',
    controlLabel: 'Formation',
  };

  public formationCodeConfig2: DropdownOptionConfig = {
    controller: 'formationCode',
    method: 'getIdName',
    controlLabel: '',
  };

  public ExposureTypeConfig: DropdownOptionConfig = {
    controller: 'geologicExposTypeCode',
    method: 'getIdName',
    controlLabel: 'Exposure Type',
  };

  public ExposureTypeConfig2: DropdownOptionConfig = {
    controller: 'geologicExposTypeCode',
    method: 'getIdName',
    controlLabel: 'Exposure Type',
    isRequired: true,
  };

  public ExposureStatusConfig: DropdownOptionConfig = {
    controller: 'geologicExposStatusCode',
    method: 'getIdName',
    controlLabel: 'Exposure Status',
    isRequired: true,
  };

  public PorosityTypeConfig: DropdownOptionConfig = {
    controller: 'porosityCode',
    method: 'getIdName',
    controlLabel: '',
  };

  public LimestoneTypeConfig: DropdownOptionConfig = {
    controller: 'limestoneTypeCode',
    method: 'getIdName',
    controlLabel: '',
  };

  public quadConfig: DropdownOptionConfig = {
    controller: 'quadrangleMapCode',
    method: 'getIdNameByApiCountKey',
    optionalParameterFlag: true,
    controlLabel: 'USGS Quadrangle',
  };

  public PublicationTypeConfig: DropdownOptionConfig = {
    controller: 'intPubTypeCode',
    method: 'getIdName',
    controlLabel: 'Publication Type',
    isRequired: true,
  };

  public PublicationNoReqTypeConfig: DropdownOptionConfig = {
    controller: 'intPubTypeCode',
    method: 'getIdName',
    controlLabel: 'Publication Type',
  };

  public GeologicTimeConfig: DropdownOptionConfig = {
    controller: 'geologicTimeUnitCode',
    method: 'getIdName',
    controlLabel: '',
  };

  public GetFormationGroupConfig: DropdownOptionConfig = {
    controller: 'formationCode',
    method: 'getFormationGroup',
    controlLabel: '',
  };
  public GetgeologistConfig: DropdownOptionConfig = {
    controller: 'geologist',
    method: 'getIdName',
    controlLabel: '',
  };

  public WacsFacilityConfig: DropdownOptionConfig = {
    controller: 'WacsFacility',
    method: '',
    controlLabel: '',
  };
}
