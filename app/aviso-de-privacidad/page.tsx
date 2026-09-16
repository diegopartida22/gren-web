import type { Metadata } from "next";
import Documento from "@/componentes/Documento";
import { sitio } from "@/contenido/sitio";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description:
    "Aviso de privacidad de Gren conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.",
  alternates: { canonical: "/aviso-de-privacidad" },
  robots: { index: true, follow: true },
};

export default function AvisoDePrivacidad() {
  return (
    <Documento titulo="Aviso de privacidad" actualizado="15 de septiembre de 2026">
      <p>
        Este aviso se emite en cumplimiento de la Ley Federal de Protección de Datos
        Personales en Posesión de los Particulares (LFPDPPP), su Reglamento y los
        Lineamientos del Aviso de Privacidad.
      </p>

      <h2>Quién es responsable de tus datos</h2>
      <p>
        {/* PENDIENTE: confirmar con el cliente si el responsable es la sociedad o
            una persona designada, y a qué correo quiere recibir las solicitudes
            ARCO. Ver PENDIENTES.md. */}
        <strong>{sitio.datosPersonales.responsable}</strong> ({sitio.nombre}), con
        domicilio en {sitio.domicilio.completo}, es responsable del tratamiento de
        los datos personales que nos proporciones a través de este sitio, por
        teléfono, por WhatsApp o por correo electrónico.
      </p>
      <p>
        Para cualquier asunto relacionado con tus datos personales puedes escribir a{" "}
        <a href={`mailto:${sitio.datosPersonales.correoArco}`}>
          {sitio.datosPersonales.correoArco}
        </a>{" "}
        o llamar al {sitio.telefono.visible}.
      </p>

      <h2>Qué datos recabamos</h2>
      <p>
        Cuando llenas el formulario de cotización de este sitio recabamos los
        siguientes datos, todos proporcionados directamente por ti:
      </p>
      <ul>
        <li>Nombre de la persona de contacto.</li>
        <li>Nombre de la empresa, institución o condominio.</li>
        <li>Teléfono.</li>
        <li>Correo electrónico, cuando decides proporcionarlo (es opcional).</li>
        <li>
          Información operativa del servicio que buscas: giro del negocio,
          municipio, frecuencia estimada, materiales que separas y los comentarios
          que escribas.
        </li>
      </ul>
      <p>
        <strong>No recabamos datos personales sensibles</strong> —los que la ley
        define como aquellos que pueden dar origen a discriminación o poner en
        riesgo grave a su titular— ni datos patrimoniales o financieros a través de
        este sitio. Tampoco pedimos datos de tarjetas ni información bancaria.
      </p>

      <h2>Para qué los usamos</h2>
      <p>
        Usamos tus datos para las siguientes finalidades, que son necesarias para
        atender tu solicitud:
      </p>
      <ul>
        <li>Contactarte para responder tu solicitud de cotización.</li>
        <li>
          Elaborar la propuesta de servicio y, en su caso, formalizar y operar el
          contrato de recolección.
        </li>
        <li>Coordinar rutas, visitas y entrega de contenedores en comodato.</li>
        <li>
          Emitir comprobantes de recolección, constancias de disposición final y
          facturación.
        </li>
        <li>
          Cumplir con las obligaciones de registro e información que nos exige la
          normativa ambiental aplicable.
        </li>
      </ul>
      <p>
        De manera adicional, y sólo si no te opones, podemos usar tu correo o
        teléfono para informarte de cambios en el servicio o enviarte información
        sobre otros servicios de Gren. Estas finalidades no son necesarias para
        atenderte: si no quieres que las usemos así, basta con que nos lo digas al
        correo de arriba o nos lo indiques cuando te llamemos. Negarte a estas
        finalidades adicionales no afecta en nada el servicio que contrates.
      </p>

      <h2>Transferencias</h2>
      <p>
        <strong>No vendemos, rentamos ni comercializamos tus datos personales.</strong>{" "}
        Sólo los compartimos en estos casos:
      </p>
      <ul>
        <li>
          Con autoridades ambientales, fiscales o judiciales cuando exista un
          requerimiento fundado y motivado, o cuando la normativa nos obligue a
          reportar información de los residuos manejados.
        </li>
        <li>
          Con los centros de disposición final autorizados, únicamente los datos
          necesarios para identificar al generador en la documentación de la
          entrega.
        </li>
      </ul>
      <p>
        Estas transferencias están previstas en el artículo 37 de la LFPDPPP y no
        requieren tu consentimiento. Cualquier otra transferencia te la
        comunicaríamos y te pediríamos tu consentimiento antes de hacerla.
      </p>
      <p>
        Para operar el sitio y el correo utilizamos proveedores de servicios
        tecnológicos que actúan como encargados y no como responsables: alojan o
        transmiten la información por cuenta nuestra, bajo nuestras instrucciones,
        y no pueden usarla para fines propios.
      </p>

      <h2>Tus derechos ARCO</h2>
      <p>
        Tienes derecho a conocer qué datos tuyos tenemos y para qué los usamos
        (<strong>Acceso</strong>), a pedir que corrijamos los que estén equivocados
        o incompletos (<strong>Rectificación</strong>), a que los eliminemos cuando
        consideres que no se ocupan (<strong>Cancelación</strong>) y a oponerte a
        que los usemos para fines específicos (<strong>Oposición</strong>). También
        puedes revocar en cualquier momento el consentimiento que nos hayas dado.
      </p>
      <p>
        Para ejercer cualquiera de estos derechos, manda un correo a{" "}
        <a href={`mailto:${sitio.datosPersonales.correoArco}`}>
          {sitio.datosPersonales.correoArco}
        </a>{" "}
        con lo siguiente:
      </p>
      <ul>
        <li>Tu nombre y un medio para contestarte.</li>
        <li>
          Copia de una identificación oficial (o del poder, si actúas a nombre de
          alguien más).
        </li>
        <li>Una descripción clara de los datos sobre los que quieres ejercer el derecho.</li>
        <li>
          Si se trata de una rectificación, la documentación que respalde el dato
          correcto.
        </li>
      </ul>
      <p>
        Te responderemos en un plazo máximo de 20 días hábiles y, si la solicitud
        procede, la haremos efectiva dentro de los 15 días hábiles siguientes.
      </p>
      <p>
        Ten en cuenta que hay datos que no podemos cancelar de inmediato cuando
        existe una relación contractual vigente o cuando la normativa fiscal y
        ambiental nos obliga a conservar la documentación de las recolecciones
        durante un plazo determinado. En esos casos te explicaremos por qué y por
        cuánto tiempo.
      </p>

      <h2>Cuánto tiempo conservamos tus datos</h2>
      <p>
        Si tu solicitud no deriva en una contratación, conservamos tus datos de
        contacto hasta por doce meses por si retomas el proyecto, y después los
        eliminamos. Si contratas el servicio, los conservamos mientras dure la
        relación y por el plazo que la normativa fiscal y ambiental exija para la
        documentación de las recolecciones.
      </p>

      <h2>Cookies</h2>
      <p>
        Este sitio <strong>no usa cookies de publicidad ni de seguimiento</strong> y
        no tiene instaladas herramientas de analítica de terceros. Tu navegador
        puede guardar información técnica necesaria para mostrar el sitio, y el
        servidor registra de forma temporal la dirección IP desde la que se envía el
        formulario, únicamente para limitar envíos automatizados. Ese registro no se
        usa para identificarte ni se cruza con ninguna otra información.
      </p>

      <h2>Cambios a este aviso</h2>
      <p>
        Si modificamos este aviso, publicaremos la versión nueva en esta misma
        dirección con la fecha de actualización al principio. Cuando el cambio sea
        de fondo —por ejemplo, una finalidad o una transferencia nueva— y tengamos
        tu correo, te lo avisaremos por ese medio.
      </p>

      <h2>Si no estás conforme</h2>
      <p>
        Si consideras que tu derecho a la protección de datos personales fue
        vulnerado, puedes acudir ante la autoridad garante en materia de protección
        de datos personales que corresponda conforme a la legislación vigente.
      </p>
    </Documento>
  );
}
