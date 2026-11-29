import { ServiceDetail, serviceMetadata } from "@/components/ServiceDetail";

export const metadata = serviceMetadata("transport");

export default function Page() {
  return <ServiceDetail slug="transport" />;
}
