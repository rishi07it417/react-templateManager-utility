export interface Template {
  templateStoreId: string;
  templateName: string;
  createdBy: string;
  createdDate: string;
  updatedBy: string;
  updatedDate: string;
  template: any;
}

export interface CreateTemplatePayload {
  templateName: string;
  file: File;
  user : string;
}

export interface UpdateTemplatePayload {
 templateName: string;
  file: File;
  user : string;
}
