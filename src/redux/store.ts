import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import assignmentsReducer from "./assignmentsSlice";
import lecturerDashboardReducer from "./lecturerDashboardSlice";
import studentDashboardReducer from "./studentDashboardSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    assignments: assignmentsReducer,
    lecturerDashboard: lecturerDashboardReducer,
    studentDashboard: studentDashboardReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;