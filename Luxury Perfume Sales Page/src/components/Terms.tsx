import { ArrowLeft, FileText } from "lucide-react";
import { Button } from "./ui/button";
import { Footer } from "./Footer";

interface TermsProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export function Terms({ onBack, onNavigate }: TermsProps) {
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
            <FileText className="w-16 h-16 mx-auto mb-4 text-yellow-600" />
            <h1 className="text-5xl text-stone-900 mb-4">Términos y Condiciones</h1>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-amber-600 mx-auto mb-4 rounded-full" />
            <p className="text-stone-600">Última actualización: Enero 2025</p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-stone-300 space-y-8">
            <section>
              <h2 className="text-3xl text-stone-900 mb-4">1. Aceptación de los Términos</h2>
              <p className="text-stone-700 leading-relaxed">
                Al acceder y utilizar el sitio web de LUXURY, usted acepta cumplir con estos términos y condiciones. 
                Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestro sitio web.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">2. Productos y Precios</h2>
              <p className="text-stone-700 leading-relaxed mb-3">
                Todos los productos ofrecidos en LUXURY son auténticos y provienen de distribuidores oficiales autorizados. 
                Nos reservamos el derecho de:
              </p>
              <ul className="list-disc list-inside text-stone-700 space-y-2 ml-4">
                <li>Modificar precios sin previo aviso</li>
                <li>Limitar la cantidad de productos por pedido</li>
                <li>Descontinuar productos en cualquier momento</li>
                <li>Rechazar pedidos que consideremos fraudulentos o inusuales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">3. Proceso de Compra</h2>
              <p className="text-stone-700 leading-relaxed mb-3">
                Al realizar un pedido en LUXURY:
              </p>
              <ul className="list-disc list-inside text-stone-700 space-y-2 ml-4">
                <li>Confirma que tiene la capacidad legal para celebrar contratos vinculantes</li>
                <li>Proporciona información precisa y completa de contacto y pago</li>
                <li>Acepta pagar el precio total del pedido, incluidos impuestos y costos de envío</li>
                <li>Autoriza el cargo a su método de pago designado</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">4. Envíos y Entregas</h2>
              <p className="text-stone-700 leading-relaxed mb-3">
                LUXURY se compromete a entregar sus productos de manera segura:
              </p>
              <ul className="list-disc list-inside text-stone-700 space-y-2 ml-4">
                <li>Los tiempos de entrega estimados son aproximados y no garantizados</li>
                <li>No somos responsables por retrasos causados por el servicio de mensajería</li>
                <li>Es responsabilidad del cliente proporcionar una dirección de entrega correcta</li>
                <li>Todos los envíos requieren firma de recepción</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">5. Devoluciones y Reembolsos</h2>
              <p className="text-stone-700 leading-relaxed mb-3">
                Aceptamos devoluciones dentro de los 30 días posteriores a la recepción del producto, sujeto a:
              </p>
              <ul className="list-disc list-inside text-stone-700 space-y-2 ml-4">
                <li>El producto debe estar sin usar, sin abrir y en su embalaje original</li>
                <li>Los perfumes abiertos no son elegibles para devolución por razones de higiene</li>
                <li>Los relojes deben devolverse con todos los accesorios y documentación</li>
                <li>El cliente es responsable de los costos de envío de devolución</li>
                <li>Los reembolsos se procesarán dentro de 7-10 días hábiles</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">6. Garantías</h2>
              <p className="text-stone-700 leading-relaxed">
                Todos los relojes vendidos incluyen la garantía del fabricante. Las condiciones específicas varían según 
                la marca y se proporcionarán con el producto. Los perfumes están garantizados como auténticos y en 
                perfectas condiciones al momento de la entrega.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">7. Propiedad Intelectual</h2>
              <p className="text-stone-700 leading-relaxed">
                Todo el contenido del sitio web de LUXURY, incluyendo textos, imágenes, logos y diseños, está protegido 
                por derechos de autor y marcas registradas. No se permite su uso sin autorización expresa.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">8. Limitación de Responsabilidad</h2>
              <p className="text-stone-700 leading-relaxed">
                LUXURY no será responsable por daños indirectos, incidentales, especiales o consecuentes que surjan 
                del uso o la imposibilidad de usar nuestros productos o servicios.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">9. Modificaciones</h2>
              <p className="text-stone-700 leading-relaxed">
                Nos reservamos el derecho de modificar estos términos y condiciones en cualquier momento. 
                Las modificaciones entrarán en vigor inmediatamente después de su publicación en el sitio web.
              </p>
            </section>

            <section>
              <h2 className="text-3xl text-stone-900 mb-4">10. Contacto</h2>
              <p className="text-stone-700 leading-relaxed">
                Para preguntas sobre estos términos y condiciones, contáctenos en:
                <br />
                <span className="text-yellow-600">info@luxury.com</span>
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
