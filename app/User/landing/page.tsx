import type { Metadata } from "next";
import LandingContent from "./components/LandingContent";
import "./landing.css";

export const metadata: Metadata = {
  title: "الرئيسية",
  description: "تسوق أحدث تشكيلات الملابس والأحذية والإكسسوارات من UrbanFit",
};

export default function LandingPage() {
  return <LandingContent />;
}
