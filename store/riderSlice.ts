import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialRiderJobs, initialRiderProfile } from "@rider/data/mockData";
import { RiderJob, RiderJobStatus, RiderProfile } from "@rider/types";

export interface RiderState {
  jobs: RiderJob[];
  activeJobId: string | null;
  profile: RiderProfile;
  isOnline: boolean;
}

const initialState: RiderState = {
  jobs: initialRiderJobs,
  activeJobId: null,
  profile: initialRiderProfile,
  isOnline: true,
};

const riderSlice = createSlice({
  name: "rider",
  initialState,
  reducers: {
    setRiderOnline(state, action: PayloadAction<boolean>) {
      state.isOnline = action.payload;
    },
    acceptRiderJob(state, action: PayloadAction<string>) {
      const job = state.jobs.find((item) => item.id === action.payload);
      if (job) {
        job.status = "accepted";
        state.activeJobId = job.id;
      }
    },
    updateRiderJobStatus(state, action: PayloadAction<{ jobId: string; status: RiderJobStatus }>) {
      const job = state.jobs.find((item) => item.id === action.payload.jobId);
      if (job) {
        job.status = action.payload.status;
      }
      if (action.payload.status === "delivered") {
        state.activeJobId = null;
      }
    },
    updateRiderProfile(state, action: PayloadAction<RiderProfile>) {
      state.profile = action.payload;
    },
  },
});

export const {
  setRiderOnline,
  acceptRiderJob,
  updateRiderJobStatus,
  updateRiderProfile,
} = riderSlice.actions;

export default riderSlice.reducer;
