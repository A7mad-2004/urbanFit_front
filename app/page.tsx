import { redirect } from "next/navigation";

// لما يفتح رابط الموقع يروح ع صفحة اللاندينج
export default function Home() {
  redirect("/User/landing");
}
