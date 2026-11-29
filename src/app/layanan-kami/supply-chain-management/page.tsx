import { ServiceDetail, serviceMetadata } from "@/components/ServiceDetail";

export const metadata = serviceMetadata("supply-chain-management");

export default function Page() {
  return <ServiceDetail slug="supply-chain-management" />;
}
