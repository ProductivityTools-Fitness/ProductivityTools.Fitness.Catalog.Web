import { TestBed } from '@angular/core/testing';
import { BackendConfigService, PROD_BACKEND_OPTIONS } from './backend-config.service';
import { environment } from '../../environments/environment';

describe('BackendConfigService (Catalog.Web)', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should default to environment.apiUrl when nothing is stored', () => {
    const service = TestBed.inject(BackendConfigService);
    expect(service.apiUrl()).toBe(environment.apiUrl);
  });

  it('should expose all 3 catalog backends', () => {
    const service = TestBed.inject(BackendConfigService);
    const urls = service.options.map((o) => o.url);
    for (const opt of PROD_BACKEND_OPTIONS) {
      expect(urls).toContain(opt.url);
    }
  });

  it('should persist selected backend in localStorage and reset to default', () => {
    const service = TestBed.inject(BackendConfigService);
    const ubuntuUrl = 'https://fitness-catalog-api-ubuntu.productivitytools.top/api';

    expect(service.selectBackend(ubuntuUrl)).toBe(true);
    expect(service.apiUrl()).toBe(ubuntuUrl);
    expect(service.selectedOption().id).toBe('ubuntu');
    expect(localStorage.getItem('pt_fitness_catalog_api_url')).toBe(ubuntuUrl);

    expect(service.selectBackend(ubuntuUrl)).toBe(false);

    service.resetToDefault();
    expect(service.apiUrl()).toBe(environment.apiUrl);
    expect(localStorage.getItem('pt_fitness_catalog_api_url')).toBeNull();
  });
});
