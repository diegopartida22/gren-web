import Hero from "@/componentes/Hero";
import Servicios from "@/componentes/Servicios";
import ComoFunciona from "@/componentes/ComoFunciona";
import Materiales from "@/componentes/Materiales";
import Municipios from "@/componentes/Municipios";
import PorQue from "@/componentes/PorQue";
import Preguntas from "@/componentes/Preguntas";
import Cotizar from "@/componentes/Cotizar";
import DatosEstructurados from "@/componentes/DatosEstructurados";

export default function Inicio() {
  return (
    <>
      <DatosEstructurados />
      <Hero />
      <Servicios />
      <ComoFunciona />
      <Materiales />
      <Municipios />
      <PorQue />
      <Preguntas />
      <Cotizar />
    </>
  );
}
