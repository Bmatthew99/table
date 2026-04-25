// Single switching point for the data backend.
// Default: localStorage (works out of the box, no setup needed).
// To switch to Firebase: fill src/firebase.js, then change the line below.
// To switch to your own DB: implement the same interface in a new file
//   ({ list, create, update, remove }) and import it here.

import { localOrdersService } from './localOrdersService';
// import { firebaseOrdersService } from './firebaseOrdersService';

export const ordersService = localOrdersService;
// export const ordersService = firebaseOrdersService;
