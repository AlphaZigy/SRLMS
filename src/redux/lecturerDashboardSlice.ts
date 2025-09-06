import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '../api/client';

export interface CourseTeaching {
  id: number;
  code: string;
  name: string;
  students: number;
  assignments: number;
  avgGrade: number;
  description?: string;
}

export interface RecentSubmission {
  id: number;
  student: string;
  studentId: number;
  assignment: string;
  assignmentId: number;
  course: string;
  courseCode: string;
  submitted: string;
  grade: number | null;
  isGraded: boolean;
}

export interface StudentNeedingAttention {
  id: number;
  name: string;
  studentId: number;
  course: string;
  courseCode: string;
  issue: string;
  issueType: string;
  priority: 'low' | 'medium' | 'high';
  lastActive: string;
}

export interface PendingGrading {
  id: number;
  assignment: string;
  course: string;
  courseCode: string;
  submissions: number;
  deadline: string;
  dueDate: string;
}

export interface LecturerAnalytics {
  totalCourses: number;
  totalStudents: number;
  totalAssignments: number;
  averageGrade: number;
  pendingGradingCount: number;
  studentsNeedingAttentionCount: number;
  submissionRate: number;
  completionRate: number;
}

interface LecturerDashboardState {
  coursesTeaching: CourseTeaching[];
  recentSubmissions: RecentSubmission[];
  studentsNeedingAttention: StudentNeedingAttention[];
  pendingGrading: PendingGrading[];
  analytics: LecturerAnalytics | null;
  loading: boolean;
  error: string | null;
}

const initialState: LecturerDashboardState = {
  coursesTeaching: [],
  recentSubmissions: [],
  studentsNeedingAttention: [],
  pendingGrading: [],
  analytics: null,
  loading: false,
  error: null,
};

// Async thunks for API calls
export const fetchLecturerDashboardData = createAsyncThunk(
  'lecturerDashboard/fetchDashboardData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/api/lecturer/dashboard/');
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch dashboard data');
    }
  }
);

export const fetchCoursesTeaching = createAsyncThunk(
  'lecturerDashboard/fetchCoursesTeaching',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/api/lecturer/courses/');
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch courses');
    }
  }
);

export const fetchRecentSubmissions = createAsyncThunk(
  'lecturerDashboard/fetchRecentSubmissions',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/api/lecturer/recent-submissions/');
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch recent submissions');
    }
  }
);

export const fetchStudentsNeedingAttention = createAsyncThunk(
  'lecturerDashboard/fetchStudentsNeedingAttention',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/api/lecturer/students-alerts/');
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch student alerts');
    }
  }
);

export const fetchPendingGrading = createAsyncThunk(
  'lecturerDashboard/fetchPendingGrading',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/api/lecturer/pending-grading/');
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch pending grading');
    }
  }
);

const lecturerDashboardSlice = createSlice({
  name: 'lecturerDashboard',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    updateStudentAlert: (state, action: PayloadAction<{ studentId: number; resolved: boolean }>) => {
      const { studentId, resolved } = action.payload;
      const alertIndex = state.studentsNeedingAttention.findIndex(
        alert => alert.studentId === studentId
      );
      if (alertIndex !== -1 && resolved) {
        state.studentsNeedingAttention.splice(alertIndex, 1);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch dashboard data
      .addCase(fetchLecturerDashboardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLecturerDashboardData.fulfilled, (state, action) => {
        state.loading = false;
        state.coursesTeaching = action.payload.coursesTeaching || [];
        state.recentSubmissions = action.payload.recentSubmissions || [];
        state.studentsNeedingAttention = action.payload.studentsNeedingAttention || [];
        state.pendingGrading = action.payload.pendingGrading || [];
        state.analytics = action.payload.analytics || null;
      })
      .addCase(fetchLecturerDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch courses teaching
      .addCase(fetchCoursesTeaching.fulfilled, (state, action) => {
        state.coursesTeaching = action.payload;
      })
      // Fetch recent submissions
      .addCase(fetchRecentSubmissions.fulfilled, (state, action) => {
        state.recentSubmissions = action.payload;
      })
      // Fetch students needing attention
      .addCase(fetchStudentsNeedingAttention.fulfilled, (state, action) => {
        state.studentsNeedingAttention = action.payload;
      })
      // Fetch pending grading
      .addCase(fetchPendingGrading.fulfilled, (state, action) => {
        state.pendingGrading = action.payload;
      });
  },
});

export const { clearError, updateStudentAlert } = lecturerDashboardSlice.actions;
export default lecturerDashboardSlice.reducer;
