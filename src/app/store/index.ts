import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from "redux-persist";

import { persistStorage } from "@/app/store/persist-storage";
import { authReducer } from "@/app/store/slices/auth-slice";
import { preferencesReducer } from "@/app/store/slices/preferences-slice";

const rootReducer = combineReducers({
  auth: authReducer,
  preferences: preferencesReducer,
});

const persistConfig = {
  key: "hubto-fe",
  version: 1,
  storage: persistStorage,
  whitelist: ["auth", "preferences"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
