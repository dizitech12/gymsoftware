import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { TopNav } from "./components/TopNav";
import { DashboardPage } from "./components/dashboard/DashboardPage";
import { MembersPage } from "./components/members/MembersPage";
import { AttendancePage } from "./components/attendance/AttendancePage";
import { PaymentsPage } from "./components/payments/PaymentsPage";
import { ReportsPage } from "./components/reports/ReportsPage";
import { TrainersPage } from "./components/trainers/TrainersPage";
import { MarketingPage } from "./components/marketing/MarketingPage";
import { SettingsPage } from "./components/settings/SettingsPage";
import { Toaster } from "./components/ui/sonner";
import PrivacyPolicyPage from "./components/support/PrivacyPolicyPage";
import { TermsAndConditionsPage } from "./components/support/TermsAndConditionsPage";
import {ContactUsPage } from "./components/support/ContactUsPage";


export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />;
      case "members":
        return <MembersPage />;
      case "attendance":
        return <AttendancePage />;
      case "payments":
        return <PaymentsPage />;
      case "reports":
        return <ReportsPage />;
      case "trainers":
        return <TrainersPage />;
      case "marketing":
        return <MarketingPage />;
      case "settings":
        return <SettingsPage />;
      case "privacy":
        return <PrivacyPolicyPage />;
      case "terms":
        return <TermsAndConditionsPage />;
      case "contact":
        return <ContactUsPage />;
        default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 overflow-visible">

      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-visible">

        <TopNav />

        <main className="flex-1 p-8 overflow-y-auto">
          {renderPage()}
        </main>

        <footer className="bg-white border-t border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <p>© 2024 GymFlow. All rights reserved.</p>
            <div className="flex items-center gap-6 ml-8 relative overflow-visible">

                            <button
                onClick={() => setCurrentPage("contact")}
                className="hover:text-gray-900 transition-colors"
              >
                Contact Us
              </button>
                           <button
                onClick={() => setCurrentPage("terms")}
                className="hover:text-gray-900 transition-colors"
              >
                Terms & Conditions
              </button>
              <button
                onClick={() => setCurrentPage("privacy")}
                href="#"
                className="hover:text-gray-900 transition-colors"
              >
                Privacy
              </button>
            </div>
          </div>
        </footer>
      </div>

      <Toaster />
    </div>
  );
}