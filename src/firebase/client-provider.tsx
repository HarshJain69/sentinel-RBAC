'use client';

import { PropsWithChildren } from 'react';
import { initializeFirebase } from '.';
import { FirebaseProvider } from './provider';

const { firebaseApp, firestore, auth } = initializeFirebase();

export function FirebaseClientProvider({ children }: PropsWithChildren) {
  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      firestore={firestore}
      auth={auth}
    >
      {children}
    </FirebaseProvider>
  );
}
