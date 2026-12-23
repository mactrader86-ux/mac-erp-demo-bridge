import { createFileRoute } from "@tanstack/react-router";
import { ChatWidget } from "@/components/site/ChatWidget";
import { Clients } from "@/components/site/Clients";
import { DemoForm } from "@/components/site/DemoForm";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Internships } from "@/components/site/Internships";
import { Navbar } from "@/components/site/Navbar";
import { Process } from "@/components/site/Process";
import { Solutions } from "@/components/site/Solutions";
import { Stats } from "@/components/site/Stats";
import { SchoolClients } from "@/components/site/SchoolClients";
import { TechStack } from "@/components/site/TechStack";

const TITLE = "Mac ERP Technologies — School ERP, AI Automation & IoT Solutions";
const DESCRIPTION =
  "School, College & University ERP, Bulk SMS, AI workflows, RFID attendance and GPS tracking for institutions and enterprises. Book a free demo.";

export const Route = createFileRoute("/")({
  validateSearch: (search): { cat?: string } => {
    const cat = search["cat"];
    return typeof cat === "string" && cat ? { cat } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <Stats />
        <SchoolClients />
        <Clients />
        <TechStack />
        <Process />
        <Internships />
        <DemoForm />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
