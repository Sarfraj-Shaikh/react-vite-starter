import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { Skeleton } from "antd";

// NOT FOUND
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => {
  return (
    <>
      <Routes>
        
        {/* MAIN PAGE */}
        <Route path="/" element={<h1>Home Page</h1>} />

        {/* NOT FOUND - 404 */}
        <Route
          path="*"
          element={
            <Suspense fallback={<div className="w-full min-h-dvh p-5"> <Skeleton active /> </div>}>
              <NotFound />
            </Suspense>
          }
        />

      </Routes>
      <Toaster />
    </>
  )
}

export default App
