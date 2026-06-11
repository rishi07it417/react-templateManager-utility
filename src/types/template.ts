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
  template: any;
}

export interface UpdateTemplatePayload {
  template: any;
}
