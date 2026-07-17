import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";
import { AREAS } from "@/lib/areas";

export const metadata: Metadata = {
  title: "Derecho Laboral — RJD Abogados",
  description:
    "Despidos injustificados, negociación con sindicatos y derecho laboral empresarial en Santiago. Primera asesoría gratuita.",
};

export default function LaboralPage() {
  return <AreaPage area={AREAS.laboral} />;
}
