import { GeneralTabModel } from '@components/BoreholeInformation/general-tab/general-tab-model';
import { LocationTabModel } from '@components/BoreholeInformation/location-tab/location-tab-model';
import { DrillingTabModel } from '@components/BoreholeInformation/drilling-tab/drilling-tab-model';
import { LogsTabModel } from '@components/BoreholeInformation/logs-tab/logs-tab-model';
import { Util } from '@util/app.util';
import { TemporaryBoreholeInformationGeneralTabModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-general-tab/temporary-borehole-information-general-tab.model';
import { TemporaryBoreholeInformationLocationTabModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-location-tab/temporary-borehole-information-location-tab.model';
import { TemproryBoreholeInformationDrillingTabModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-drilling-tab/temporary-borehole-information-drilling-tab.model';

// This model is used for General, Location and Drilling borehole Information Tab
export class TemporaryBoreholeInformationModel {
  public generalTab: TemporaryBoreholeInformationGeneralTabModel;
  public locationTab: TemporaryBoreholeInformationLocationTabModel;
  public drillingTab: TemproryBoreholeInformationDrillingTabModel;
  public boreholeNbr: string;
  public logsTab: LogsTabModel;
  fgsDrillOpsInd: string;
  drillCompanyCodeKey: string;
  createTs: string;
  modifyTs: string;
  createUserName: string;
  modifyUserName: string;
  quadrangleMapKey: string;
  locAccuracyKey: string;
  locVerMethodKey: string;
  locationSourceText: string;
  bhDataConfidentialInd: boolean;
  confidentialityExpireDate: any;
  deliveries: any[];
  hasGPL = false;
  saveGPL = false;
  hasCounty = false;
  stgBhIndexKey;
  public stgBhQueueKey: number;
  constructor(data?) {
    this.generalTab = new TemporaryBoreholeInformationGeneralTabModel(
      data ? data : null
    );
    this.locationTab = new TemporaryBoreholeInformationLocationTabModel(
      data ? data : null
    );
    this.drillingTab = new TemproryBoreholeInformationDrillingTabModel(
      data ? data : null
    );
    this.logsTab = new LogsTabModel(data ? data : null);
    this.boreholeNbr = data ? (data.boreholeNbr ? data.boreholeNbr : '') : '';

    this.createTs = data
      ? data.createTs
        ? data.createTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.modifyUserName = data
      ? data.modifyUserName
        ? data.modifyUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.modifyTs = data
      ? data.modifyTs
        ? data.modifyTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();

    this.quadrangleMapKey = data
      ? data.quadrangleMapKey
        ? data.quadrangleMapKey
        : ''
      : '';
    this.locAccuracyKey = data
      ? data.locAccuracyKey
        ? data.locAccuracyKey
        : ''
      : '';
    this.locVerMethodKey = data
      ? data.locVerMethodKey
        ? data.locVerMethodKey
        : ''
      : '';

    this.locationSourceText = data
      ? data.locationSourceText
        ? data.locationSourceText
        : ''
      : '';
    this.stgBhQueueKey = data
      ? data.stgBhQueueKey
        ? data.stgBhQueueKey
        : 0
      : 0;
    this.stgBhIndexKey = data
      ? data.stgBhIndexKey
        ? data.stgBhIndexKey
        : 0
      : 0;
    this.bhDataConfidentialInd = data
      ? data.bhDataConfidentialInd
        ? data.bhDataConfidentialInd == 'Y' ||
          data.bhDataConfidentialInd == true
        : true
      : false;
    this.confidentialityExpireDate = data
      ? data.confidentialityExpireDate
        ? {
            date: Util.StringToDatePickerMoment(data.confidentialityExpireDate),
          }
        : null
      : null;

    if (data && data.deliveries) {
      this.deliveries = data.deliveries;
    }
  }
}
