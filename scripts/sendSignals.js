import axios from 'axios';

async function sendSignals() {
  for (let i = 0; i < 20; i++) {
    await axios.post('http://localhost:3000/signal', {
      component_id: 'CACHE_CLUSTER_01',
      error: 'timeout',
      severity: 'high'
    });
  }

  console.log('✅ Signals sent');
}

sendSignals();