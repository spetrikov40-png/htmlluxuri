import { ArrowLeft, Shield } from "lucide-react";
import { Button } from "./ui/button";
import { Footer } from "./Footer";

interface PrivacyProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export function Privacy({ onBack, onNavigate }: PrivacyProps) {
  return (
    <div className="min-h-screen bg-stone-100">
      <div className="container mx-auto px-4 py-8">
        <Button
          onClick={onBack}
          variant="outline"
          className="mb-6 border-stone-400 hover:bg-stone-200"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Button>

        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Shield className="w-16 h-16 mx-auto mb-4 text-yellow-600" />
            <h1 className="text-5xl text-stone-900 mb-4">Política de Privacidad</h1>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mb-4 rounded-full" />
            <p className="text-stone-600">Última actualización: Enero 2025</p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-stone-300 space-y-8">
            <section>
              <h2 className="text-3xl text-stone-900 mb-4">1. Introducción</h2>
              <p className="text-stone-700 leading-relaxed">
                En LUXURY, valoramos y respetamos su privacidad. Esta Política de Privacidad describe cómo recopilamos, 
                usamos, compartimos y protegemos su información personal cuando utiliza nuestro sitio web y servicios.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">2. Información que Recopilamos</h2>
              <p className="text-stone-700 leading-relaxed mb-3">
                Recopilamos diferentes tipos de información:
              </p>
              <div className="space-y-4 ml-4">
                <div>
                  <h3 className="text-xl text-stone-800 mb-2">Información Personal</h3>
                  <ul className="list-disc list-inside text-stone-700 space-y-1">
                    <li>Nombre completo y datos de contacto</li>
                    <li>Dirección de correo electrónico</li>
                    <li>Dirección de envío y facturación</li>
                    <li>Número de teléfono</li>
                    <li>Información de pago (procesada de forma segura)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl text-stone-800 mb-2">Información de Uso</h3>
                  <ul className="list-disc list-inside text-stone-700 space-y-1">
                    <li>Historial de navegación y compras</li>
                    <li>Preferencias de productos</li>
                    <li>Interacciones con nuestro sitio web</li>
                    <li>Datos de dispositivo y navegador</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">3. Cómo Usamos su Información</h2>
              <p className="text-stone-700 leading-relaxed mb-3">
                Utilizamos la información recopilada para:
              </p>
              <ul className="list-disc list-inside text-stone-700 space-y-2 ml-4">
                <li>Procesar y completar sus pedidos</li>
                <li>Comunicarnos con usted sobre su compra</li>
                <li>Proporcionar servicio al cliente</li>
                <li>Personalizar su experiencia de compra</li>
                <li>Enviar newsletters y ofertas especiales (con su consentimiento)</li>
                <li>Mejorar nuestros productos y servicios</li>
                <li>Prevenir fraudes y garantizar la seguridad</li>
                <li>Cumplir con obligaciones legales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">4. Compartir Información</h2>
              <p className="text-stone-700 leading-relaxed mb-3">
                No vendemos ni alquilamos su información personal. Podemos compartir información con:
              </p>
              <ul className="list-disc list-inside text-stone-700 space-y-2 ml-4">
                <li>Proveedores de servicios de pago y procesamiento</li>
                <li>Compañías de envío y logística</li>
                <li>Plataformas de análisis y marketing (datos anonimizados)</li>
                <li>Autoridades legales cuando sea requerido por ley</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">5. Seguridad de Datos</h2>
              <p className="text-stone-700 leading-relaxed mb-3">
                Implementamos medidas de seguridad técnicas y organizativas para proteger su información:
              </p>
              <ul className="list-disc list-inside text-stone-700 space-y-2 ml-4">
                <li>Cifrado SSL/TLS para transacciones</li>
                <li>Servidores seguros y protegidos</li>
                <li>Acceso restringido a información personal</li>
                <li>Monitoreo regular de seguridad</li>
                <li>Capacitación del personal en protección de datos</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">6. Cookies y Tecnologías Similares</h2>
              <p className="text-stone-700 leading-relaxed mb-3">
                Utilizamos cookies y tecnologías similares para:
              </p>
              <ul className="list-disc list-inside text-stone-700 space-y-2 ml-4">
                <li>Mantener su sesión activa</li>
                <li>Recordar sus preferencias</li>
                <li>Analizar el tráfico del sitio web</li>
                <li>Personalizar contenido y publicidad</li>
              </ul>
              <p className="text-stone-700 leading-relaxed mt-3">
                Puede configurar su navegador para rechazar cookies, aunque esto puede afectar la funcionalidad del sitio.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">7. Sus Derechos</h2>
              <p className="text-stone-700 leading-relaxed mb-3">
                Usted tiene derecho a:
              </p>
              <ul className="list-disc list-inside text-stone-700 space-y-2 ml-4">
                <li>Acceder a su información personal</li>
                <li>Corregir información inexacta</li>
                <li>Solicitar la eliminación de sus datos</li>
                <li>Oponerse al procesamiento de sus datos</li>
                <li>Solicitar la portabilidad de sus datos</li>
                <li>Retirar su consentimiento en cualquier momento</li>
                <li>Presentar una queja ante la autoridad de protección de datos</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">8. Retención de Datos</h2>
              <p className="text-stone-700 leading-relaxed">
                Conservamos su información personal durante el tiempo necesario para cumplir con los propósitos 
                descritos en esta política, a menos que la ley requiera o permita un período de retención más largo.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">9. Marketing y Comunicaciones</h2>
              <p className="text-stone-700 leading-relaxed">
                Con su consentimiento, le enviaremos comunicaciones de marketing sobre nuestros productos y ofertas. 
                Puede darse de baja en cualquier momento haciendo clic en el enlace de cancelación de suscripción 
                en nuestros correos electrónicos o contactándonos directamente.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">10. Menores de Edad</h2>
              <p className="text-stone-700 leading-relaxed">
                Nuestros servicios no están dirigidos a menores de 18 años. No recopilamos intencionalmente 
                información de menores. Si descubrimos que hemos recopilado información de un menor, 
                la eliminaremos de inmediato.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">11. Cambios a esta Política</h2>
              <p className="text-stone-700 leading-relaxed">
                Podemos actualizar esta Política de Privacidad periódicamente. Le notificaremos sobre cambios 
                significativos publicando la nueva política en nuestro sitio web con una fecha de actualización revisada.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">12. Contacto</h2>
              <p className="text-stone-700 leading-relaxed">
                Para preguntas, solicitudes o inquietudes sobre esta Política de Privacidad o el manejo de 
                sus datos personales, contáctenos en:
                <br />
                <span className="text-yellow-600">info@luxury.com</span>
              </p>
            </section>

            <section className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
              <h3 className="text-2xl text-stone-900 mb-3">Su Privacidad es Importante</h3>
              <p className="text-stone-700">
                En LUXURY, nos comprometemos a proteger su privacidad y manejar sus datos con el más alto nivel 
                de cuidado y seguridad. Si tiene alguna pregunta o inquietud, no dude en contactarnos.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
