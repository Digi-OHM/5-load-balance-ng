export interface I_Environment {
  profile: 'prod' | 'local';
  apiUrl: string;
  isDocker: boolean;
}
