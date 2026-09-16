import Hero from "@/componentes/Hero";
import Servicios from "@/componentes/Servicios";
import Comodato from "@/componentes/Comodato";
import Sectores from "@/componentes/Sectores";
import ComoFunciona from "@/componentes/ComoFunciona";
import Materiales from "@/componentes/Materiales";
import PorQue from "@/componentes/PorQue";
import Municipios from "@/componentes/Municipios";
import Preguntas from "@/componentes/Preguntas";
import Cotizar from "@/componentes/Cotizar";
import DatosEstructurados from "@/componentes/DatosEstructurados";

/*
  El orden cuenta una historia: qué hacemos, el gancho (los contenedores no se
  pagan), a quién le servimos, cómo es trabajar con nosotros, qué te compramos,
  por qué nosotros, dónde pasamos, las dudas, y hasta abajo el formulario.
*/
export default function Inicio() {
  return (
    <>
      <DatosEstructurados />
      <Hero />
      <Servicios />
      <Comodato />
      <Sectores />
      <ComoFunciona />
      <Materiales />
      <PorQue />
      <Municipios />
      <Preguntas />
      <Cotizar />
    </>
  );
}
