import { AlertStrategy } from './base.alert.js';

export class P0Alert extends AlertStrategy {
  send(component, signal) {
    console.log(` P0 ALERT: CRITICAL issue in ${component}`);
    console.log('Details:', signal);
  }
}