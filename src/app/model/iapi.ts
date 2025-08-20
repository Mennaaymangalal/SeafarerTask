export interface ApiResponse {
  Data: IApi[];
}

export interface IApi {
  Id: number;  
  Mobile: string |  string;
  Email: string |  string;
  PassportNumber: string |  string;
  Age: string | number;     KinName:  string;
  KinPhone:  string;
  KinEmail:  string;
  PassPortIssueDate:  string;
  EmpId: number;
  VisaSponsorId: number;
  Remarks: string;
  VisaIssueDate:  string;
  VisaExpiryDate:  string;
  EmployeeName: string;
  SponsorName: string;
  EmployeeCode: number;
  JobName: string;
  Nationality: string;
  BirthDate: string;
  Phone: string;
  NationalId: string;
  EmploymentDate: string;
  InsuranceDate:  string;
  PassportExpireDate:  string;
  EmployeeNameAR:string;
  EmployeeNameEN: string;
  JobNameEN:string;
  JobNameAR: string;
  Salary:number;
  Address: string;
  Gender: string;
  Religion: string;
  InsuranceNumber:  string;
  Area:  string;
  MilitaryServiceExpireDate:  string;
  SyndicateCardNumber:  string;
  SyndicateExpirationDate:  string;
  BusinessPhone:  string;
  BirthPlace:string;
  NationalIdExpiryDate:  string;
  Company:  string;
  PostCategoryLevel:  string;
  Tier: string;
  DrivingLicenseNumber:  string;
  WorkPermit:  string;
  PermitNumber:  string;
  BloodType:  string;
  WorkLocation:  string;
  PermitExpirationDate:  string;
  Notes:  string;
  MedicalInsuranceAmount:  string;
  InsuranceTitle:  string;
  InsuranceOffice:  string;
  MedicalInsuranceNo:  string;
  MedicalInsuranceDate:  string;
  GraduationYear:  string;
  PostGraduateDegree:  string;
  PostGraduateUniversity:  string;
  PostGraduateSpecialty:  string;
  PostGraduateGrade:  string;
  PropationEndDate: string;
  EmpManager: string;
  NameOfSpouse: string;
  NoOfChildren: number;
  BodyWeight: number;
  Height: number;
  VisaUAEIdNO: string;
  NearestAirport: string;
  ResidenceNumber: string;
  SkypeID: string;
  PermanentAddressHomeCountry: string;
  ContactNumberHomeCountry: string;
  ContactNameAndNumberDuringEmergenciesUAE: string;
  ContactNameAndNumberDuringEmergenciesHome: string;
  SeamanBookNO: string;
  SeamanIssueDate:  string;
  SeamanExpiryDate:  string;
  CicpaNO: string;
  CicpaIssueDate:  string;
  CicpaExpiryDate:  string;
  Declaration: string;
  SignedOffFromAShipDueToMedicalReason: boolean ;
  SignedOffFromAShipDueToMedicalReasonComment: string;
  UndergoneAnyMdicalOperation:  string;
  UndergoneAnyMdicalOperationComment:  string;
  DoctorConsultation: boolean ;
  DoctorConsultationComment: string;
  HealthOrDisabilityProblem: boolean ;
  HealthOrDisabilityProblemComment: string;
  InquiryOrInvolvedMaritimeAccident: boolean ;
  InquiryOrInvolvedMaritimeAccidentComment: string;
  LicenseSuspendedOrRevoked: boolean ;
  LicenseSuspendedOrRevokedComment: string;
  ConfirmationInsuranceDate:  string;
  MaritalStatus: string;
  Status: number;
  Basic:  string;
  Advanced:  string;
  FullLicence:  string;
  Maintenance:  string;
}

export interface ColumnDef {
  key: string;
  label: string;
  visible: boolean;
}









export interface SaveSeafarerEntity {
  EmpId: number;

  PassPortIssueDate?: string | null;   
  IDExpiryDate?: string | null;

  SeamanBookNO?: string | null;
  Remarks?: string | null;

  VisaSponsorId?: number | null;       
  VisaIssueDate?: string | null;
  VisaExpiryDate?: string | null;

  NameOfSpouse?: string | null;
  NoOfChildren?: number | null;
  BodyWeight?: number | null;
  Height?: number | null;

  VisaUAEIdNO?: string | null;
  NearestAirport?: string | null;

  ResidenceNumber?: string | null;     
  SkypeID?: string | null;            
  PermanentAddressHomeCountry?: string | null;
  ContactNumberHomeCountry?: string | null;
  ContactNameAndNumberDuringEmergenciesUAE?: string | null;
  ContactNameAndNumberDuringEmergenciesHome?: string | null;

  SeamanIssueDate?: string | null;
  SeamanExpiryDate?: string | null;

  CicpaNO?: string | null;
  CicpaIssueDate?: string | null;      
  CicpaExpiryDate?: string | null;

  Declaration?: string | null;

  SignedOffFromAShipDueToMedicalReason?: boolean | null;
  SignedOffFromAShipDueToMedicalReasonComment?: string | null;

  UndergoneAnyMdicalOperation?: boolean | null;          
  UndergoneAnyMdicalOperationComment?: string | null;

  DoctorConsultation?: boolean | null;
  DoctorConsultationComment?: string | null;

  HealthOrDisabilityProblem?: boolean | null;
  HealthOrDisabilityProblemComment?: string | null;

  InquiryOrInvolvedMaritimeAccident?: boolean | null;
  InquiryOrInvolvedMaritimeAccidentComment?: string | null;

  LicenseSuspendedOrRevoked?: boolean | null;
  LicenseSuspendedOrRevokedComment?: string | null;
}

export interface SaveSeafarerBody {
  entity: SaveSeafarerEntity;
}

export interface SaveSeafarerResponse {
  Result: boolean;
  ErrorMessage?: string;
}
