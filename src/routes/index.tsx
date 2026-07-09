import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Showcase } from "@/components/landing/Showcase";
import { FeaturedProduct } from "@/components/landing/FeaturedProduct";
import { Process } from "@/components/landing/Process";
import { BookingForm } from "@/components/landing/BookingForm";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Showcase />
      <FeaturedProduct />
      <Process />
      <BookingForm />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
