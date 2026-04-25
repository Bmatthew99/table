// Firestore implementation of the orders service.
// To enable: fill src/firebase.js with your config, then in src/data/ordersService.js
// swap the export from `localOrdersService` to `firebaseOrdersService`.

import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  orderBy,
  query,
} from 'firebase/firestore';
import { db } from '../firebase';

const COL = 'orders';

export const firebaseOrdersService = {
  async list() {
    const q = query(collection(db, COL), orderBy('id', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ ...d.data(), _docId: d.id }));
  },
  async create(order) {
    const ref = await addDoc(collection(db, COL), order);
    return { ...order, _docId: ref.id };
  },
  async update(id, patch) {
    // expects patch._docId or that we look up by id field
    if (patch._docId) {
      await updateDoc(doc(db, COL, patch._docId), patch);
      return patch;
    }
    throw new Error('Need _docId to update Firestore document');
  },
  async remove(docId) {
    await deleteDoc(doc(db, COL, docId));
  },
};
