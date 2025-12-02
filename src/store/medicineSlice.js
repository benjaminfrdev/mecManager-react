import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";

// Fetch all medicines
export const fetchMedicines = createAsyncThunk(
    "medicine/fetchMedicines",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/medicines");
            console.log("🔍 fetchMedicines API Response:", response.data);

            // Handle paginated response structure
            if (response.data.data && response.data.data.content) {
                return response.data.data.content;
            }

            // Fallback for non-paginated response
            return response.data.data || response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message || "Failed to fetch medicines"
            );
        }
    }
);

// Search medicines
export const searchMedicines = createAsyncThunk(
    "medicine/searchMedicines",
    async ({ searchTerm = "", page = 0, pageSize = 10 }, { rejectWithValue }) => {
        try {
            const params = {
                page,
                pageSize
            };

            if (searchTerm) {
                params.searchTerm = searchTerm;
            }

            const response = await api.get("/medicines/search", { params });
            console.log("🔍 searchMedicines API Response:", response.data);

            // Handle paginated response structure
            if (response.data.data && response.data.data.content) {
                return response.data.data.content;
            }

            return response.data.data || response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message || "Failed to search medicines"
            );
        }
    }
);

// Create medicine
export const createMedicine = createAsyncThunk(
    "medicine/createMedicine",
    async (medicineData, { rejectWithValue }) => {
        try {
            const response = await api.post("/medicines", medicineData);
            console.log("🔍 createMedicine API Response:", response.data);
            return response.data.data || response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message || "Failed to create medicine"
            );
        }
    }
);

// Update medicine
export const updateMedicine = createAsyncThunk(
    "medicine/updateMedicine",
    async ({ id, medicineData }, { rejectWithValue }) => {
        try {
            const response = await api.put(`/medicines/${id}`, medicineData);
            console.log("🔍 updateMedicine API Response:", response.data);
            return response.data.data || response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message || "Failed to update medicine"
            );
        }
    }
);

// Delete medicine
export const deleteMedicine = createAsyncThunk(
    "medicine/deleteMedicine",
    async (medicineId, { rejectWithValue }) => {
        try {
            await api.delete(`/medicines/${medicineId}`);
            return medicineId;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message || "Failed to delete medicine"
            );
        }
    }
);

const medicineSlice = createSlice({
    name: "medicine",
    initialState: {
        medicines: [],
        selectedMedicine: null,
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
        clearSelectedMedicine: (state) => {
            state.selectedMedicine = null;
        },
        setSelectedMedicine: (state, action) => {
            state.selectedMedicine = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch Medicines
            .addCase(fetchMedicines.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchMedicines.fulfilled, (state, action) => {
                state.loading = false;
                state.medicines = action.payload;
            })
            .addCase(fetchMedicines.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Search Medicines
            .addCase(searchMedicines.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(searchMedicines.fulfilled, (state, action) => {
                state.loading = false;
                state.medicines = action.payload;
            })
            .addCase(searchMedicines.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Create Medicine
            .addCase(createMedicine.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createMedicine.fulfilled, (state, action) => {
                state.loading = false;
                state.medicines.push(action.payload);
                state.successMessage = "Medicine created successfully!";
            })
            .addCase(createMedicine.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Update Medicine
            .addCase(updateMedicine.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateMedicine.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.medicines.findIndex((m) => m.id === action.payload.id);
                if (index !== -1) {
                    state.medicines[index] = action.payload;
                }
                state.successMessage = "Medicine updated successfully!";
            })
            .addCase(updateMedicine.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Delete Medicine
            .addCase(deleteMedicine.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteMedicine.fulfilled, (state, action) => {
                state.loading = false;
                state.medicines = state.medicines.filter((m) => m.id !== action.payload);
                state.successMessage = "Medicine deleted successfully!";
            })
            .addCase(deleteMedicine.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearError, clearSuccess, clearSelectedMedicine, setSelectedMedicine } = medicineSlice.actions;
export default medicineSlice.reducer;
