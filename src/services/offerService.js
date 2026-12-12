import offersData from '../data/offers.json';

const SIMULATED_DELAY_MS = 550;

export async function fetchOffers({ simulateError = false } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (simulateError) {
        reject(new Error('Unable to load supermarket offers. Please check your connection and try again.'));
        return;
      }
      resolve(offersData);
    }, SIMULATED_DELAY_MS);
  });
}
