import React from "react";
import MainLayout from "../../layouts/MainLayout";

export default function PatientPage() {
    return (
        <MainLayout activeMenu="patient">
            <div>
                <h1 className="text-2xl font-bold mb-4">Patient Management</h1>
                <p>Patient list and details will go here.</p>
            </div>
        </MainLayout>
    );
}
