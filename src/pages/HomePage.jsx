import React from "react";
import MainLayout from "../layouts/MainLayout"

export default function HomePage() {
  return (
    <>
      <MainLayout activeMenu="dashboard">
        <div>
          <h1 className="text-black">
            HomePage contain chart of information
          </h1>
        </div>
      </MainLayout>
    </>
  )
}
