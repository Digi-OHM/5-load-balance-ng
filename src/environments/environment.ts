import { I_Environment } from './i-environment';
import { environment as local } from './environment.local';

export const environment: I_Environment = {
  profile: local.profile,
  apiUrl: local.apiUrl,
  isDocker: local.isDocker,
};
