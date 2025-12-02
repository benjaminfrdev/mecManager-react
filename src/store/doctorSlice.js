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
        workplace: doctorData.workplace || "",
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

export const updateDoctor = createAsyncThunk(
  "doctor/updateDoctor",
  async (doctorData, { rejectWithValue }) => {
    try {
      console.log("🔍 Update Doctor - Doctor Data:", doctorData);

      const doctorId = doctorData.id;

      if (!doctorId) {
        return rejectWithValue("Doctor ID not found.");
      }

      // Create doctor info object (will be sent as JSON blob)
      const doctorInfo = {
        userId: doctorData.userId,
        fullName: doctorData.fullName,
        dob: doctorData.birthDate?.format ? doctorData.birthDate.format("YYYY-MM-DDTHH:mm:ss.SSS[Z]") : doctorData.birthDate,
        phone: doctorData.phoneNumber || doctorData.phone,
        cccd: doctorData.citizenId || doctorData.cccd,
        cccdIssueDate: doctorData.issueDate?.format ? doctorData.issueDate.format("YYYY-MM-DDTHH:mm:ss.SSS[Z]") : doctorData.cccdIssueDate,
        cccdIssuePlace: doctorData.issuePlace || doctorData.cccdIssuePlace,
        currentAddress: doctorData.currentAddress || "",
        email: doctorData.email,
        practiceCertificateNo: doctorData.medicalRecordNumber || doctorData.practiceCertificateNo,
        practiceCertificateIssueDate: doctorData.recordIssueDate?.format ? doctorData.recordIssueDate.format("YYYY-MM-DDTHH:mm:ss.SSS[Z]") : doctorData.practiceCertificateIssueDate,
        practiceCertificateIssuePlace: doctorData.recordIssuePlace || doctorData.practiceCertificateIssuePlace,
        licenseNo: doctorData.practiceNumber || doctorData.licenseNo,
        licenseIssueDate: doctorData.practiceIssueDate?.format ? doctorData.practiceIssueDate.format("YYYY-MM-DDTHH:mm:ss.SSS[Z]") : doctorData.licenseIssueDate,
        licenseIssuePlace: doctorData.practiceIssuePlace || doctorData.licenseIssuePlace,
        workplace: doctorData.workplace || "",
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

      // Send to API as FormData with PUT method and doctorId in URL
      const response = await api.put(`/doctors/${doctorId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Cập nhật bác sĩ thất bại"
      );
    }
  }
);


export const fetchDoctors = createAsyncThunk(
  "doctor/fetchDoctors",
  async ({ practiceCertificateNo = "", licenseNo = "", page = 0, pageSize = 10 } = {}, { rejectWithValue }) => {
    try {
      const params = {
        page,
        pageSize
      };

      // Only add search params if they have values
      if (practiceCertificateNo) {
        params.practiceCertificateNo = practiceCertificateNo;
      }
      if (licenseNo) {
        params.licenseNo = licenseNo;
      }

      // Use the search endpoint if search params are present, otherwise use the list endpoint
      // OR if the backend supports search params on the main endpoint, use that.
      // Based on user request "get back to doctor for search doctor, it use the /doctors get list and pass fields like doctors/search"
      // It seems the user wants to use GET /doctors with params.

      const response = await api.get("/doctors", { params });
      console.log("🔍 fetchDoctors API Response:", response.data);

      // Handle paginated response structure
      // Response structure: { data: { content: [...], totalElements, page, etc. } }
      if (response.data.data && response.data.data.content) {
        return response.data.data.content;
      }

      // Fallback for non-paginated response
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Lấy danh sách bác sĩ thất bại"
      );
    }
  }
);

export const getDoctorById = createAsyncThunk(
  "doctor/getDoctorById",
  async (doctorId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/doctors/${doctorId}`);
      console.log("🔍 getDoctorById API Response:", response.data);

      // Return the data from API response
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Lấy thông tin bác sĩ thất bại"
      );
    }
  }
);

export const updateDoctorStatus = createAsyncThunk(
  "doctor/updateDoctorStatus",
  async ({ doctor, status }, { rejectWithValue }) => {
    try {
      // Send PUT request to /auth/users/{userId}/{status}
      // Assuming doctor.userId is the correct ID to use here, or doctor.id if they are the same.
      // The user said "/auth/users/{userId}/{status}".
      // In submitDoctorRegistration, we used `userId` from auth state.
      // In fetchDoctors, the returned objects likely have `id` (which might be doctorId) and `userId`.
      // Let's check the doctor object structure from previous logs or context.
      // The user snippet showed "id": 0, "userId": 0.
      // So we should probably use doctor.userId if available, otherwise doctor.id.
      // However, usually doctor management operates on doctor IDs.
      // But the endpoint is /auth/users/..., which suggests User ID.
      // Let's try to use doctor.userId first if it exists, otherwise doctor.id.

      const targetId = doctor.userId || doctor.id;

      const response = await api.put(`/auth/users/${targetId}/status`, { status });
      console.log("🔍 updateDoctorStatus API Response:", response.data);

      // Return the updated doctor object or just the ID and status if API doesn't return full object
      // We return the doctor object passed in, with the updated status
      return { ...doctor, status: status };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Cập nhật trạng thái bác sĩ thất bại"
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
        error.response?.data?.message || error.message || "Xóa bác sĩ thất bại"
      );
    }
  }
);

const doctorSlice = createSlice({
  name: "doctor",
  initialState: {
    doctors: [],
    selectedDoctor: null,
    doctorInfo: null,
    loading: false,
    detailsLoading: false,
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
    clearSelectedDoctor: (state) => {
      state.selectedDoctor = null;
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
      // Update Doctor
      .addCase(updateDoctor.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(updateDoctor.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = "Cập nhật bác sĩ thành công!";

        // Update the doctor in the list if present
        const updatedDoctor = action.payload.data || action.payload;
        const index = state.doctors.findIndex(doc => doc.id === updatedDoctor.id);
        if (index !== -1) {
          state.doctors[index] = updatedDoctor;
        }
      })
      .addCase(updateDoctor.rejected, (state, action) => {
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
      // Get Doctor By ID
      .addCase(getDoctorById.pending, (state) => {
        state.detailsLoading = true;
        state.error = null;
      })
      .addCase(getDoctorById.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.selectedDoctor = action.payload;
      })
      .addCase(getDoctorById.rejected, (state, action) => {
        state.detailsLoading = false;
        state.error = action.payload;
      })

      // Update Doctor Status
      .addCase(updateDoctorStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDoctorStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = "Cập nhật trạng thái bác sĩ thành công!";

        // Update the doctor in the list
        const updatedDoctor = action.payload;
        const index = state.doctors.findIndex(doc => doc.id === updatedDoctor.id);
        if (index !== -1) {
          // If API returns full object, replace it. Otherwise just update status.
          if (updatedDoctor.fullName) {
            state.doctors[index] = updatedDoctor;
          } else {
            state.doctors[index].status = updatedDoctor.status;
          }
        }

        // Also update selectedDoctor if it's the same one
        if (state.selectedDoctor && state.selectedDoctor.id === updatedDoctor.id) {
          if (updatedDoctor.fullName) {
            state.selectedDoctor = updatedDoctor;
          } else {
            state.selectedDoctor.status = updatedDoctor.status;
          }
        }
      })
      .addCase(updateDoctorStatus.rejected, (state, action) => {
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

export const { clearError, clearSuccess, clearSelectedDoctor } = doctorSlice.actions;
export default doctorSlice.reducer;
