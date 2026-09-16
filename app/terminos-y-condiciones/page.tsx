import type { Metadata } from "next";
import Link from "next/link";
import Documento from "@/componentes/Documento";
import { sitio } from "@/contenido/sitio";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Términos y condiciones de uso del sitio de Gren y de la relación de servicio de recolección de residuos no peligrosos.",
  alternates: { canonical: "/terminos-y-condiciones" },
  robots: { index: true, follow: true },
};

export default function Terminos() {
  return (
    <Documento titulo="Términos y condiciones" actualizado="15 de septiembre de 2026">
      <p>
        Estos términos rigen el uso de este sitio y describen las condiciones
        generales del servicio que presta {sitio.razonSocial} ({sitio.nombre}), con
        domicilio en {sitio.domicilio.completo}. Al usar el sitio aceptas lo que
        aquí se dice.
      </p>

      <h2>1. Qué es este sitio</h2>
      <p>
        Este sitio es informativo. Describe los servicios de Gren y permite pedir
        una cotización. Nada de lo publicado aquí constituye una oferta vinculante
        ni un contrato: las condiciones concretas de cada servicio —precio,
        frecuencia, contenedores, bonificaciones— se acuerdan por escrito después de
        valorar el caso.
      </p>

      <h2>2. La solicitud de cotización</h2>
      <p>
        Al enviar el formulario nos autorizas a contactarte por teléfono, WhatsApp o
        correo para atender tu solicitud. Te comprometes a que la información que
        proporciones sea veraz: el volumen y el tipo de residuo determinan la
        propuesta, y un dato equivocado puede hacerla inviable.
      </p>
      <p>
        Enviar una solicitud no garantiza la prestación del servicio. Gren puede no
        aceptarla, por ejemplo cuando el domicilio queda fuera de las rutas, cuando
        el volumen no alcanza para una ruta fija o cuando los residuos no
        corresponden a los que manejamos.
      </p>

      <h2>3. Qué residuos manejamos y cuáles no</h2>
      <p>
        Gren recolecta <strong>residuos no peligrosos</strong>: sólidos urbanos y de
        manejo especial, incluidos los materiales valorizables que se describen en
        este sitio.
      </p>
      <p>
        <strong>
          Gren no recolecta residuos peligrosos ni residuos peligrosos
          biológico-infecciosos.
        </strong>{" "}
        Eso incluye, sin limitarse a ello, solventes, aceites usados, pinturas,
        pilas y baterías, medicamentos caducos, material de curación, residuos
        punzocortantes y cualquier residuo con las características de corrosividad,
        reactividad, explosividad, toxicidad o inflamabilidad que define la
        normativa aplicable.
      </p>
      <p>
        El generador es responsable de no entregar este tipo de residuos mezclados
        con los que sí se recolectan. Si se detectan, Gren puede rechazar la carga en
        el momento y el generador responderá por los daños, costos de manejo y
        sanciones que se deriven.
      </p>

      <h2>4. Contenedores en comodato</h2>
      <p>
        Los contenedores y tambos que Gren coloca en las instalaciones del cliente se
        entregan <strong>en comodato</strong>: son préstamo gratuito y siguen siendo
        propiedad de Gren. No se venden, no se rentan y no forman parte del precio
        del servicio.
      </p>
      <p>
        Mientras estén en sus instalaciones, el cliente es responsable de su
        resguardo y de darles un uso razonable. Al terminar la relación, Gren pasa a
        recogerlos dentro de los días hábiles siguientes. La pérdida o el daño que
        exceda el desgaste normal de uso corre por cuenta del cliente.
      </p>

      <h2>5. Recolección y disposición final</h2>
      <p>
        La recolección se hace en ruta fija, el día y la hora que se acuerden. Gren
        avisará con anticipación razonable cuando por caso fortuito, fuerza mayor,
        restricciones viales, clima o instrucción de la autoridad no pueda cumplir
        una visita, y la repondrá lo antes posible.
      </p>
      <p>
        La disposición final se realiza en centros autorizados. A solicitud del
        cliente, Gren entrega el respaldo documental correspondiente a las entregas
        efectuadas.
      </p>

      <h2>6. Compra de materiales valorizables</h2>
      <p>
        Cuando el servicio incluye compra de material, éste se pesa en cada visita y
        el importe se aplica como bonificación en la factura del servicio. Los
        precios de los materiales valorizables dependen del mercado y pueden cambiar;
        el precio aplicable es el vigente el día de la recolección y se hace del
        conocimiento del cliente.
      </p>
      <p>
        Para que el material se considere valorizable debe estar separado por tipo y
        libre de basura, líquidos o residuos peligrosos. Gren puede no bonificar el
        material que llegue contaminado o mezclado.
      </p>

      <h2>7. Propiedad intelectual</h2>
      <p>
        La marca Gren, su logotipo y los textos de este sitio son propiedad de{" "}
        {sitio.razonSocial}. Puedes leer, imprimir y compartir el contenido para uso
        personal o para valorar la contratación del servicio, pero no reproducirlo
        con fines comerciales sin autorización por escrito.
      </p>

      <h2>8. Disponibilidad del sitio</h2>
      <p>
        Procuramos que el sitio esté siempre disponible y que la información sea
        correcta y esté al día, pero no garantizamos que funcione sin interrupciones
        ni que esté libre de errores. Podemos modificar o retirar contenido en
        cualquier momento. Gren no responde por daños derivados del uso o de la
        imposibilidad de usar el sitio.
      </p>

      <h2>9. Datos personales</h2>
      <p>
        El tratamiento de los datos que nos proporcionas se rige por el{" "}
        <Link href="/aviso-de-privacidad">aviso de privacidad</Link>, que forma parte
        de estos términos.
      </p>

      <h2>10. Cambios a estos términos</h2>
      <p>
        Podemos actualizar estos términos. La versión vigente es siempre la publicada
        en esta dirección, con su fecha de actualización al principio. El uso del
        sitio después de una actualización implica que aceptas la versión nueva.
      </p>

      <h2>11. Ley aplicable y jurisdicción</h2>
      <p>
        Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para
        cualquier controversia, las partes se someten a la jurisdicción de los
        tribunales competentes de Guadalajara, Jalisco, y renuncian a cualquier otro
        fuero que pudiera corresponderles.
      </p>

      <h2>12. Contacto</h2>
      <p>
        Para cualquier duda sobre estos términos, escríbenos a{" "}
        <a href={`mailto:${sitio.correo}`}>{sitio.correo}</a> o llámanos al{" "}
        {sitio.telefono.visible}.
      </p>
    </Documento>
  );
}
