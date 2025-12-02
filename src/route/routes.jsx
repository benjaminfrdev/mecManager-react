import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PATH } from "../constants/paths";
import { Suspense } from "react";
import Loading from "../components/loading/Loading";
import Login from "../pages/login/Login";
import RegisterPage from "../pages/register/Register";
import PrescriptionPage from "../pages/prescription/Prescription";
import HomePage from "../pages/HomePage";
import PatientPage from "../pages/patient/Patient";
import ProtectedRoute from "../components/common/ProtectedRoute";
import PublicRoute from "../components/common/PublicRoute";
import DoctorsPage from "../pages/doctors/Doctors";
import MedicinesPage from "../pages/inventory/Medicines";
import MedicinePage from "../pages/inventory/Medicine";
import CategoryPage from "../pages/inventory/Category";
import ReportsPage from "../pages/reports/Reports";

export default function MyRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path={PATH.LOGIN}
          element={
            <PublicRoute>
              <Suspense fallback={<Loading />}>
                <Login />
              </Suspense>
            </PublicRoute>
          }
        />{" "}
        <Route
          path={PATH.SIGNUP}
          element={
            <PublicRoute>
              <Suspense fallback={<Loading />}>
                <RegisterPage />
              </Suspense>
            </PublicRoute>
          }
        />

        {/* Protected Routes */}
        <Route
          path={PATH.PRESCRIPTION}
          element={
            <ProtectedRoute>
              <Suspense fallback={<Loading />}>
                <PrescriptionPage />
              </Suspense>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path={PATH.DASHBOARD}
          element={
            <ProtectedRoute>
              <Suspense fallback={<Loading />}>
                <HomePage />
              </Suspense>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path={PATH.PATIENT}
          element={
            <ProtectedRoute>
              <Suspense fallback={<Loading />}>
                <PatientPage />
              </Suspense>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path={PATH.DOCTORS}
          element={
            <ProtectedRoute>
              <Suspense fallback={<Loading />}>
                <DoctorsPage />
              </Suspense>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/medicines"
          element={
            <ProtectedRoute>
              <Suspense fallback={<Loading />}>
                <MedicinesPage />
              </Suspense>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path={PATH.INVENTORY_MEDICINE}
          element={
            <ProtectedRoute>
              <Suspense fallback={<Loading />}>
                <MedicinePage />
              </Suspense>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path={PATH.INVENTORY_CATEGORY}
          element={
            <ProtectedRoute>
              <Suspense fallback={<Loading />}>
                <CategoryPage />
              </Suspense>
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path={PATH.REPORTS}
          element={
            <ProtectedRoute>
              <Suspense fallback={<Loading />}>
                <ReportsPage />
              </Suspense>
            </ProtectedRoute>
          }
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}
