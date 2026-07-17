import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";
import { AREAS } from "@/lib/areas";

export const metadata: Metadata = {
  title: "Derecho Penal — RJD Abogados",
  description:
    "Defensa penal y representación judicial, incluida la defensa en casos de privación de libertad. Santiago. Primera asesoría gratuita.",
};

export default function PenalPage() {
  return <AreaPage area={AREAS.penal} />;
}
