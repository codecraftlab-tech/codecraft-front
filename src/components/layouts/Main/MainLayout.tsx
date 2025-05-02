import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { Outlet } from "react-router-dom";

export function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
