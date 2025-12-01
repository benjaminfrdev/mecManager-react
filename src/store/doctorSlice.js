// store/doctorSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";

export const submitDoctorRegistration = createAsyncThunk(
  "doctor/submitRegistration",
  async (doctorData, { rejectWithValue, getState }) => {
    try {
      // Get userId and registerToken from auth state
      const { auth } = getState();
      console.log("🔍 Doctor Form - Full auth state:", auth);
      console.log("🔍 Doctor Form - User object:", auth.user);
      console.log("🔍 Doctor Form - User ID:", auth.user?.id);
      console.log("🔍 Doctor Form - Register Token:", auth.registerToken);

      const userId = auth.user?.id;
      const registerToken = auth.registerToken;

      if (!userId) {
        return rejectWithValue("User ID not found. Please login again.");
      }

      // Create doctor info object (will be sent as JSON blob)
      const doctorInfo = {
        userId: userId,
        fullName: doctorData.fullName,
        dob: doctorData.birthDate?.format ? doctorData.birthDate.format("YYYY-MM-DDTHH:mm:ss.SSS[Z]") : doctorData.birthDate,
        phone: doctorData.phoneNumber,
        cccd: doctorData.citizenId,
        cccdIssueDate: doctorData.issueDate?.format ? doctorData.issueDate.format("YYYY-MM-DDTHH:mm:ss.SSS[Z]") : doctorData.issueDate,
        cccdIssuePlace: doctorData.issuePlace,
        currentAddress: doctorData.currentAddress || "",
        email: doctorData.email,
        practiceCertificateNo: doctorData.medicalRecordNumber,
        practiceCertificateIssueDate: doctorData.recordIssueDate?.format ? doctorData.recordIssueDate.format("YYYY-MM-DDTHH:mm:ss.SSS[Z]") : doctorData.recordIssueDate,
        practiceCertificateIssuePlace: doctorData.recordIssuePlace,
        licenseNo: doctorData.practiceNumber,
        licenseIssueDate: doctorData.practiceIssueDate?.format ? doctorData.practiceIssueDate.format("YYYY-MM-DDTHH:mm:ss.SSS[Z]") : doctorData.practiceIssueDate,
        licenseIssuePlace: doctorData.practiceIssuePlace,
      };

      // Create FormData for multipart upload
      const formData = new FormData();

      // Add doctorInfo as JSON blob
      formData.append("doctorInfo", new Blob([JSON.stringify(doctorInfo)], { type: "application/json" }));

      // Add files if they exist (matching Java API parameter names)
      if (doctorData.practiceDocumentFile) {
        formData.append("practiceCertificate", doctorData.practiceDocumentFile);
      }

      if (doctorData.licenseDocumentFile) {
        formData.append("license", doctorData.licenseDocumentFile);
      }

      // Prepare headers with registerToken if available
      const headers = {
        "Content-Type": "multipart/form-data",
      };

      if (registerToken) {
        headers["Authorization"] = `Bearer ${registerToken}`;
        console.log("🔍 Doctor Form - Using registerToken in Authorization header");
      }

      // Send to API as FormData with PUT method and userId in URL
      const response = await api.put(`/doctors/${userId}`, formData, { headers });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Gửi hồ sơ thất bại"
      );
    }
  }
);


export const fetchDoctors = createAsyncThunk(
  "doctor/fetchDoctors",
  async (_, { rejectWithValue }) => {
    try {
      // Keep API call as requested
      try {
        const response = await api.get("/doctors");
        console.log("🔍 fetchDoctors API Response:", response.data);
      } catch (err) {
        console.warn("API call failed, using mock data", err);
      }

      // Return mock data
      return [
        {
          id: 1,
          fullName: "Nguyễn Văn A",
          phone: "0901234567",
          email: "nguyenvana@example.com",
          practiceCertificateNo: "CCHN-001",
          licenseNo: "GP-001",
          status: "APPROVED",
        },
        {
          id: 2,
          fullName: "Trần Thị B",
          phone: "0912345678",
          email: "tranthib@example.com",
          practiceCertificateNo: "CCHN-002",
          licenseNo: "GP-002",
          status: "PENDING",
        },
        {
          id: 3,
          fullName: "Lê Văn C",
          phone: "0987654321",
          email: "levanc@example.com",
          practiceCertificateNo: "CCHN-003",
          licenseNo: "GP-003",
          status: "REJECTED",
        },
        {
          id: 4,
          fullName: "Phạm Thị D",
          phone: "0998877665",
          email: "phamthid@example.com",
          practiceCertificateNo: "CCHN-004",
          licenseNo: "GP-004",
          status: "PENDING",
        },
        {
          id: 5,
          fullName: "Hoàng Văn E",
          phone: "0933445566",
          email: "hoangvane@example.com",
          practiceCertificateNo: "CCHN-005",
          licenseNo: "GP-005",
          status: "APPROVED",
        },
      ];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch doctors"
      );
    }
  }
);

export const deleteDoctor = createAsyncThunk(
  "doctor/deleteDoctor",
  async (doctorId, { rejectWithValue }) => {
    try {
      await api.delete(`/doctors/${doctorId}`);
      return doctorId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to delete doctor"
      );
    }
  }
);

const doctorSlice = createSlice({
  name: "doctor",
  initialState: {
    doctors: [],
    doctorInfo: null,
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Submit Registration
      .addCase(submitDoctorRegistration.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(submitDoctorRegistration.fulfilled, (state, action) => {
        state.loading = false;
        state.doctorInfo = null;
        state.successMessage = "Gửi hồ sơ thành công!";
      })
      .addCase(submitDoctorRegistration.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Doctors
      .addCase(fetchDoctors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        state.loading = false;
        state.doctors = action.payload;
      })
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete Doctor
      .addCase(deleteDoctor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteDoctor.fulfilled, (state, action) => {
        state.loading = false;
        state.doctors = state.doctors.filter((doc) => doc.id !== action.payload);
        state.successMessage = "Xóa bác sĩ thành công!";
      })
      .addCase(deleteDoctor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearSuccess } = doctorSlice.actions;
export default doctorSlice.reducer;
