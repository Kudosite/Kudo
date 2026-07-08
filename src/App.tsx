import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";
import ApkDetails from "@/pages/ApkDetails";
import WebsiteDetails from "@/pages/WebsiteDetails";
import AdminLogin from "@/pages/AdminLogin";
import AdminLayout from "@/pages/admin/AdminLayout";
import Overview from "@/pages/admin/Overview";
import Apks from "@/pages/admin/Apks";
import Links from "@/pages/admin/Links";
import Categories from "@/pages/admin/Categories";
import Statistics from "@/pages/admin/Statistics";
import Users from "@/pages/admin/Users";
import Settings from "@/pages/admin/Settings";
import { useKudoStore } from "@/store/useKudoStore";

function SiteEffects() {
  const settings = useKudoStore((state) => state.settings);

  useEffect(() => {
    document.title = settings.siteName;
    document.documentElement.style.setProperty("--color-primary", settings.primaryColor);
    document.documentElement.style.setProperty("--color-secondary", settings.secondaryColor);

    let favicon = document.querySelector("link[rel='icon']") as HTMLLinkElement | null;
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }
    favicon.href = settings.favicon;
  }, [settings]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteEffects />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apk/:slug" element={<ApkDetails />} />
        <Route path="/website/:slug" element={<WebsiteDetails />} />
        <Route path="/kudo-admin-access" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/overview" replace />} />
          <Route path="overview" element={<Overview />} />
          <Route path="apks" element={<Apks />} />
          <Route path="links" element={<Links />} />
          <Route path="categories" element={<Categories />} />
          <Route path="statistics" element={<Statistics />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
