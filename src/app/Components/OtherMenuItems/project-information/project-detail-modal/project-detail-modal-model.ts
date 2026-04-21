import { Util } from '@util/app.util';
export class ProjectDetailModel {
  projectName: string;
  fgsPrincipalName: string;
  projectId: string;
  startYearNbr: string;
  projectEndYearNbr: string;
  deliveredToName: string;
  deliveryYearNbr: string;
  fgsGrantNbr: string;
  ongoingProjectInd: boolean;
  fgsProgramAreaKey: string;
  agencyName: string;
  projectPubAssoc: any;
  cooperatingAgency: any;
  internalPublicationKey: string;
  shortName: string;
  publicationArray: any[];
  bhPublicationAssocKey: any;
  publicationType: any;
  comments: string;
  internalProjectInd;
  cooperatingAgencyKey: string;

  constructor(data?) {
    this.projectName = data ? (data.projectName ? data.projectName : '') : '';
    this.internalPublicationKey = data
      ? data.internalPublicationKey
        ? data.internalPublicationKey
        : ''
      : '';
    this.fgsPrincipalName = data
      ? data.fgsPrincipalName
        ? data.fgsPrincipalName
        : ''
      : '';
    this.projectId = data ? (data.projectId ? data.projectId : '') : '';
    this.startYearNbr = data
      ? data.startYearNbr
        ? data.startYearNbr
        : ''
      : '';
    this.projectEndYearNbr = data
      ? data.projectEndYearNbr
        ? data.projectEndYearNbr
        : ''
      : '';
    this.deliveredToName = data
      ? data.deliveredToName
        ? data.deliveredToName
        : ''
      : '';
    this.ongoingProjectInd = data
      ? data.ongoingProjectInd
        ? data.ongoingProjectInd == 'Y' || data.ongoingProjectInd == true
        : false
      : false;
    this.deliveryYearNbr = data
      ? data.deliveryYearNbr
        ? data.deliveryYearNbr
        : ''
      : '';
    this.fgsGrantNbr = data ? (data.fgsGrantNbr ? data.fgsGrantNbr : '') : '';
    this.fgsProgramAreaKey = data
      ? data.fgsProgramAreaKey
        ? data.fgsProgramAreaKey
        : ''
      : '';
    this.agencyName = data ? (data.agencyName ? data.agencyName : '') : '';
    this.shortName = data ? (data.shortName ? data.shortName : '') : '';
    this.publicationArray = [];
    this.bhPublicationAssocKey = data
      ? data.bhPublicationAssocKey
        ? data.bhPublicationAssocKey
        : ''
      : '';
    this.publicationType = data
      ? data.publicationType
        ? data.publicationType
        : ''
      : '';
    this.comments = data ? (data.commentText ? data.data.commentText : '') : '';
    this.internalProjectInd = data
      ? data.internalProjectInd
        ? data.internalProjectInd == 'Y'
        : true
      : false;
    this.cooperatingAgencyKey = data
      ? data.cooperatingAgencyKey
        ? data.cooperatingAgencyKey
        : ''
      : '';
  }
}
