import { config } from 'dotenv';
import { environment as localEnv } from './environment.local';
import { environment as prodEnv } from './environment.prod';

// โหลดค่า .env
config();

// อ่าน profile จาก ENV_PROFILE
export const profile_env = process.env['ENV_PROFILE'];

export const environment = profile_env === 'prod' ? prodEnv : localEnv;
