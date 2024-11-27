import { AppConfigService } from './app-config.service';

export const AppConfigServiceFactory = () => {
  // Create env
  const env:any = new AppConfigService();

  // Read environment variables from browser window
  const browserWindow:any = window || {};
  const browserWindowEnv:any = browserWindow['__env'] || {};

  // Assign environment variables from browser window to env
  // In the current implementation, properties from env.js overwrite defaults from the EnvService.
  // If needed, a deep merge can be performed here to merge properties instead of overwriting them.
  for (const key in browserWindowEnv) {
    if (browserWindowEnv.hasOwnProperty(key)) {
      env[key] = (window as any)['__env'][key];
    }
  }

  return env;
};


export const AppConfigServiceProvider = {
  provide: AppConfigService,
  useFactory: AppConfigServiceFactory,
  deps: [],
};
