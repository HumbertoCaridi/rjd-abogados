import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";
import { AREAS } from "@/lib/areas";

export const metadata: Metadata = {
  title: "Bienes Raíces — RJD Abogados",
  description:
    "Asesoría legal en compraventa, corretaje de propiedades y partición de bienes en Santiago. Primera asesoría gratuita.",
};

export default function BienesRaicesPage() {
  return <AreaPage area={AREAS["bienes-raices"]} />;
}
