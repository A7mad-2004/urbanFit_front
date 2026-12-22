import type { Metadata } from "next";
import ProfileContent from "./components/ProfileContent";
import "./profile.css";

export const metadata: Metadata = {
  title: "الملف الشخصي",
  description: "تعديل بياناتك الشخصية وكلمة المرور",
};

export default function ProfilePage() {
  return <ProfileContent />;
}
