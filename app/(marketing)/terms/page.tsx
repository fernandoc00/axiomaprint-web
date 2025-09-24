import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Términos y Condiciones | Axiomaprint",
  description: "Términos y condiciones de uso del servicio Axiomaprint.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-8">
          Términos y Condiciones
        </h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-600 mb-8">
            Última actualización: {new Date().toLocaleDateString('es-ES')}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Aceptación de los términos
            </h2>
            <p className="text-gray-600 mb-4">
              Al acceder y utilizar Axiomaprint, aceptas cumplir con estos términos y condiciones.
              Si no estás de acuerdo con alguna parte de estos términos, no debes usar nuestro servicio.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Descripción del servicio
            </h2>
            <p className="text-gray-600 mb-4">
              Axiomaprint es una plataforma de gestión empresarial para imprentas que incluye
              facturación, gestión de clientes, inventario y análisis de datos.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Suscripción y pagos
            </h2>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Los planes de suscripción se facturan mensual o anualmente</li>
              <li>Los pagos se procesan de forma segura a través de Stripe</li>
              <li>Puedes cancelar tu suscripción en cualquier momento</li>
              <li>No se realizan reembolsos por períodos parciales</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Uso aceptable
            </h2>
            <p className="text-gray-600 mb-4">
              Te comprometes a utilizar el servicio solo para fines legales y de acuerdo con
              estos términos. No debes usar el servicio de manera que pueda dañar, desactivar,
              sobrecargar o perjudicar el servicio.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Propiedad intelectual
            </h2>
            <p className="text-gray-600 mb-4">
              Todo el contenido, características y funcionalidad de Axiomaprint son propiedad
              exclusiva de Axiomaprint y están protegidos por las leyes de propiedad intelectual.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Limitación de responsabilidad
            </h2>
            <p className="text-gray-600 mb-4">
              Axiomaprint no será responsable por daños indirectos, incidentales, especiales,
              consecuentes o punitivos, incluida la pérdida de beneficios, datos o uso.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              7. Modificaciones
            </h2>
            <p className="text-gray-600 mb-4">
              Nos reservamos el derecho de modificar estos términos en cualquier momento.
              Te notificaremos sobre cambios importantes por correo electrónico.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              8. Contacto
            </h2>
            <p className="text-gray-600">
              Para cualquier pregunta sobre estos términos, contáctanos en:
              <br />
              Email: legal@axiomaprint.com
              <br />
              Dirección: Calle Innovación 123, 08001 Barcelona, España
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}