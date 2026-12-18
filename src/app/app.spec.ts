import { App } from './app';

describe('App', () => {
  let component: App;

  beforeEach(() => {
    // These methods are pure and do not require starting timers or HTTP requests.
    component = Object.create(App.prototype) as App;
    component.units = 'metric';
  });

  it('converts Celsius to Fahrenheit when imperial units are selected', () => {
    component.units = 'imperial';
    expect(component.displayTemp(20)).toBe(68);
  });

  it('keeps temperatures in Celsius when metric units are selected', () => {
    expect(component.displayTemp(20)).toBe(20);
  });

  it('converts wind speed from km/h to mph for imperial units', () => {
    component.units = 'imperial';
    expect(component.displaySpeed(100)).toBe('62 mph');
  });

  it('returns a readable air-quality description', () => {
    expect(component.getAQIDesc(1)).toBe('Good');
    expect(component.getAQIDesc(5)).toBe('Very Poor');
  });
});
