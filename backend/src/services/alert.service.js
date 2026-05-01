import { P0Alert } from '../patterns/alert/p0.alert.js';
import { P2Alert } from '../patterns/alert/p2.alert.js';

export const alertService = {
  trigger(signal) {
    let strategy;

    
    if (signal.severity === 'high') {
      strategy = new P0Alert();
    } else {
      strategy = new P2Alert();
    }

    strategy.send(signal.component_id, signal);
  }
};