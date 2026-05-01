import { AlertStrategy } from './base.alert.js';

export class P2Alert extends AlertStrategy {
  send(component, signal) {
    console.log(` P2 ALERT: Minor issue in ${component}`);
  }
}