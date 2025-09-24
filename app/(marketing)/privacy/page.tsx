import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de Privacidad | Axiomaprint",
  description: "Información sobre cómo recopilamos, usamos y protegemos tus datos personales.",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-8">
          Política de Privacidad
        </h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-600 mb-8">
            Última actualización: {new Date().toLocaleDateString('es-ES')}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Información que recopilamos
            </h2>
            <p className="text-gray-600 mb-4">
              Recopilamos información que nos proporcionas directamente, como tu nombre,
              dirección de correo electrónico, información de pago y cualquier otra información
              que elijas proporcionar.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Cómo usamos tu información
            </h2>
            <p className="text-gray-600 mb-4">
              Utilizamos la información que recopilamos para proporcionar, mantener y mejorar
              nuestros servicios, procesar transacciones, enviar notificaciones y responder a
              tus consultas.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Protección de datos
            </h2>
            <p className="text-gray-600 mb-4">
              Implementamos medidas de seguridad técnicas y organizativas apropiadas para
              proteger tu información personal contra el acceso no autorizado, alteración,
              divulgación o destrucción.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Tus derechos
            </h2>
            <p className="text-gray-600 mb-4">
              Tienes derecho a acceder, actualizar, eliminar o restringir el procesamiento
              de tu información personal. Para ejercer estos derechos, contáctanos en
              privacy@axiomaprint.com.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Contacto
            </h2>
            <p className="text-gray-600">
              Si tienes preguntas sobre esta política de privacidad, contáctanos en:
              <br />
              Email: privacy@axiomaprint.com
              <br />
              Dirección: Calle Innovación 123, 08001 Barcelona, España
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}