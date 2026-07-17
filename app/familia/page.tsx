import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";
import { AREAS } from "@/lib/areas";

export const metadata: Metadata = {
  title: "Derecho de Familia — RJD Abogados",
  description:
    "Divorcios, pensiones de alimentos, relación directa y regular y tuición en Santiago centro y oriente. Primera asesoría gratuita.",
};

export default function FamiliaPage() {
  return <AreaPage area={AREAS.familia} />;
}
