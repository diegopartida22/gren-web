/**
 * Envoltura de los documentos legales.
 *
 * Los textos legales son la única parte del sitio con párrafos largos, así que
 * aquí la columna se angosta a ~65 caracteres y los encabezados y listas llevan
 * su propio ritmo. No se usa un plugin de tipografía: son dos páginas y no vale
 * la pena una dependencia más.
 */
export default function Documento({
  titulo,
  actualizado,
  children,
}: {
  titulo: string;
  actualizado: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
      <h1 className="text-3xl font-semibold sm:text-4xl">{titulo}</h1>
      <p className="mt-3 text-[0.95rem] text-gris">
        Última actualización: {actualizado}
      </p>

      <div
        className="
          mt-10
          [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold sm:[&_h2]:text-2xl
          [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-semibold
          [&_p]:mt-4 [&_p]:text-gris
          [&_ul]:mt-4 [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-gris
          [&_li]:list-disc
          [&_a]:font-medium [&_a]:text-verde [&_a]:underline [&_a]:underline-offset-2
        "
      >
        {children}
      </div>
    </article>
  );
}
