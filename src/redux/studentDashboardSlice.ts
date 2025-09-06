import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '../api/client';

export interface StudentPerformanceData {
  studyTimeThisWeek: number;
  targetStudyHours: number;
  weeklyProgress: number;
  assignmentsCompleted: number;
  totalAssignments: number;
  completionPercentage: number;
  overallPerformance: number;
  gradeLetterr: string;
  averageGrade: number;
}

export interface StudentEngagement {
  currentStreak: number;
  longestStreak: number;
  badgesEarned: number;
  totalBadgesAvailable: number;
}

export interface LearningInsight {
  id: number;
  type: 'achievement' | 'recommendation' | 'warning' | 'encouragement' | 'tip';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
  isRead: boolean;
  createdAt: string;
  relatedCourse?: string;
}

export interface StudySession {
  id: number;
  date: string;
  startTime: string;
  endTime: string;
  hoursStudied: number;
  course?: string;
  topicsCovered: string;
  sessionType: 'reading' | 'practice' | 'assignment' | 'review' | 'research';
  notes?: string;
}

export interface StudentAnalytics {
  weeklyStudyHours: number[];
  performanceTrend: number[];
  coursePerformances: Record<string, {
    averageGrade: number;
    assignmentsCompleted: number;
    totalAssignments: number;
  }>;
  skillAssessment: Record<string, number>;
  accuracyRates: number[];
}

interface StudentDashboardState {
  performance: StudentPerformanceData | null;
  engagement: StudentEngagement | null;
  learningInsights: LearningInsight[];
  studySessions: StudySession[];
  analytics: StudentAnalytics | null;
  loading: boolean;
  error: string | null;
}

const initialState: StudentDashboardState = {
  performance: null,
  engagement: null,
  learningInsights: [],
  studySessions: [],
  analytics: null,
  loading: false,
  error: null,
};

// Async thunks for API calls
export const fetchStudentDashboardData = createAsyncThunk(
  'studentDashboard/fetchDashboardData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/api/student/dashboard/');
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch dashboard data');
    }
  }
);

export const fetchStudentPerformance = createAsyncThunk(
  'studentDashboard/fetchPerformance',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/api/student/performance/');
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch performance data');
    }
  }
);

export const fetchStudentEngagement = createAsyncThunk(
  'studentDashboard/fetchEngagement',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/api/student/engagement/');
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch engagement data');
    }
  }
);

export const fetchLearningInsights = createAsyncThunk(
  'studentDashboard/fetchLearningInsights',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/api/student/learning-insights/');
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch learning insights');
    }
  }
);

export const fetchStudySessions = createAsyncThunk(
  'studentDashboard/fetchStudySessions',
  async (params: { limit?: number; days?: number } = {}, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams();
      if (params.limit) queryParams.append('limit', params.limit.toString());
      if (params.days) queryParams.append('days', params.days.toString());
      
      const response = await axiosInstance.get(`/api/student/study-sessions/?${queryParams}`);
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch study sessions');
    }
  }
);

export const fetchStudentAnalytics = createAsyncThunk(
  'studentDashboard/fetchAnalytics',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/api/student/analytics/');
      return response.data;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch analytics data');
    }
  }
);

export const markInsightAsRead = createAsyncThunk(
  'studentDashboard/markInsightAsRead',
  async (insightId: number, { rejectWithValue }) => {
    try {
      await axiosInstance.patch(`/api/student/learning-insights/${insightId}/`, { isRead: true });
      return insightId;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to mark insight as read');
    }
  }
);

const studentDashboardSlice = createSlice({
  name: 'studentDashboard',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    markInsightRead: (state, action: PayloadAction<number>) => {
      const insight = state.learningInsights.find(insight => insight.id === action.payload);
      if (insight) {
        insight.isRead = true;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch dashboard data
      .addCase(fetchStudentDashboardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudentDashboardData.fulfilled, (state, action) => {
        state.loading = false;
        state.performance = action.payload.performance || null;
        state.engagement = action.payload.engagement || null;
        state.learningInsights = action.payload.learningInsights || [];
        state.studySessions = action.payload.studySessions || [];
        state.analytics = action.payload.analytics || null;
      })
      .addCase(fetchStudentDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch performance
      .addCase(fetchStudentPerformance.fulfilled, (state, action) => {
        state.performance = action.payload;
      })
      // Fetch engagement
      .addCase(fetchStudentEngagement.fulfilled, (state, action) => {
        state.engagement = action.payload;
      })
      // Fetch learning insights
      .addCase(fetchLearningInsights.fulfilled, (state, action) => {
        state.learningInsights = action.payload;
      })
      // Fetch study sessions
      .addCase(fetchStudySessions.fulfilled, (state, action) => {
        state.studySessions = action.payload;
      })
      // Fetch analytics
      .addCase(fetchStudentAnalytics.fulfilled, (state, action) => {
        state.analytics = action.payload;
      })
      // Mark insight as read
      .addCase(markInsightAsRead.fulfilled, (state, action) => {
        const insight = state.learningInsights.find(insight => insight.id === action.payload);
        if (insight) {
          insight.isRead = true;
        }
      });
  },
});

export const { clearError, markInsightRead } = studentDashboardSlice.actions;
export default studentDashboardSlice.reducer;
