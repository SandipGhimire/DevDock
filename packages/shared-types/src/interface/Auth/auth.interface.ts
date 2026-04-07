export interface UserDetail {
  id?: number;
  uuid: string;
  fullName: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  middleName: string;
  phoneNumber: string;
  permissions?: string[];
  roles?: {
    roleId?: number;
    role?: {
      name?: string;
    };
  }[];
  roleIds?: number[];
}

export interface LoginDetails {
  email: string;
  password: string;
}
