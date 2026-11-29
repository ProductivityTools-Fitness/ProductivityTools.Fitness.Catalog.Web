import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { DebugBarComponent } from './debug-bar.component';
import { BackendConfigService } from '../core/backend-config.service';
import { CatalogService } from '../catalog/catalog.service';

describe('DebugBarComponent (Catalog.Web)', () => {
  let component: DebugBarComponent;
  let fixture: ComponentFixture<DebugBarComponent>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [DebugBarComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    const catalogService = TestBed.inject(CatalogService);
    vi.spyOn(catalogService, 'getServerName').mockReturnValue(of('fitness-catalog-api'));

    fixture = TestBed.createComponent(DebugBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create and display server name', () => {
    expect(component).toBeTruthy();
    expect(component.serverName()).toBe('fitness-catalog-api');
  });

  it('should switch catalog backend and trigger reload', () => {
    const backendConfig = TestBed.inject(BackendConfigService);
    const reloadSpy = vi
      .spyOn(component as unknown as { reloadPage: () => void }, 'reloadPage')
      .mockImplementation(() => {});

    const ubuntuUrl = 'https://fitness-catalog-api-ubuntu.productivitytools.top/api';
    component.onBackendChange(ubuntuUrl);
    fixture.detectChanges();

    expect(backendConfig.apiUrl()).toBe(ubuntuUrl);
    expect(component.isBackupSelected()).toBe(true);
    expect(reloadSpy).toHaveBeenCalledTimes(1);
  });
});
