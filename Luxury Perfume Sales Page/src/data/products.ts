export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: "Perfume" | "Reloj";
  subcategory: "Hombre" | "Mujer" | "Unisex";
  brand: string;
  image: string;
  stock: number;
  isNew?: boolean;
  isOnSale?: boolean;
  isTrending?: boolean;
  characteristics?: string[];
  details?: string;
  fragranceFamily?: string; // Para perfumes: Oriental, Cítrico, Floral, Amaderado, etc.
}

export const products: Product[] = [
  // Perfumes
  {
    id: 1,
    name: "Elegance Noir",
    description: "Fragancia intensa con notas de madera de sándalo y ámbar",
    price: 189,
    category: "Perfume",
    subcategory: "Unisex",
    brand: "Chanel",
    image: "https://images.unsplash.com/photo-1761659760494-32b921a2449f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlfGVufDF8fHx8MTc2MTY3NDc5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 15,
    isTrending: true,
    fragranceFamily: "Amaderado",
    characteristics: [
      "Notas de salida: Bergamota, limón",
      "Notas de corazón: Madera de sándalo, cedro",
      "Notas de fondo: Ámbar, almizcle",
      "Duración: 8-10 horas",
      "Concentración: Eau de Parfum"
    ],
    details: "Elegance Noir es una fragancia sofisticada que combina la calidez de la madera de sándalo con el misterio del ámbar. Perfecta para ocasiones especiales tanto de día como de noche."
  },
  {
    id: 2,
    name: "Royal Gold",
    description: "Esencia exclusiva con toques de vainilla y jazmín",
    price: 225,
    originalPrice: 280,
    category: "Perfume",
    subcategory: "Mujer",
    brand: "Dior",
    image: "https://images.unsplash.com/photo-1737920459846-2d0318700658?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZSUyMGdvbGR8ZW58MXx8fHwxNzYxNzczNzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 8,
    isOnSale: true,
    isNew: true,
    fragranceFamily: "Floral",
    characteristics: [
      "Notas de salida: Rosa, pera",
      "Notas de corazón: Jazmín, iris",
      "Notas de fondo: Vainilla, pachulí",
      "Duración: 10-12 horas",
      "Concentración: Parfum"
    ],
    details: "Royal Gold es la esencia de la feminidad moderna. Una fragancia que evoca elegancia y sofisticación con su blend único de flores blancas y vainilla cremosa."
  },
  {
    id: 3,
    name: "Midnight Oud",
    description: "Sofisticada mezcla de oud y especias orientales",
    price: 299,
    category: "Perfume",
    subcategory: "Hombre",
    brand: "Tom Ford",
    image: "https://images.unsplash.com/photo-1624798956425-ef88fc12b540?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMGZyYWdyYW5jZXxlbnwxfHx8fDE3NjE3NzM3NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 12,
    isTrending: true,
    fragranceFamily: "Oriental",
    characteristics: [
      "Notas de salida: Cardamomo, azafrán",
      "Notas de corazón: Oud, rosa de Damasco",
      "Notas de fondo: Sándalo, ámbar gris",
      "Duración: 12+ horas",
      "Concentración: Eau de Parfum Intense"
    ],
    details: "Midnight Oud es una experiencia olfativa única. Su rica composición de oud auténtico y especias orientales crea una fragancia inolvidable y distintiva."
  },
  {
    id: 4,
    name: "Amber Rose",
    description: "Delicada combinación de rosa búlgara y ámbar gris",
    price: 165,
    category: "Perfume",
    subcategory: "Mujer",
    brand: "Guerlain",
    image: "https://images.unsplash.com/photo-1659450013573-b2d6b39f916a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NjE3NzM3NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 20,
    fragranceFamily: "Floral",
    characteristics: [
      "Notas de salida: Mandarina, grosella negra",
      "Notas de corazón: Rosa búlgara, peonía",
      "Notas de fondo: Ámbar gris, musgo de roble",
      "Duración: 6-8 horas",
      "Concentración: Eau de Toilette"
    ],
    details: "Amber Rose captura la esencia de un jardín de rosas al amanecer. Fresca, romántica y elegante, perfecta para el uso diario."
  },
  {
    id: 5,
    name: "Velvet Musk",
    description: "Aroma sensual con almizque blanco y cedro",
    price: 195,
    originalPrice: 240,
    category: "Perfume",
    subcategory: "Unisex",
    brand: "Jo Malone",
    image: "https://images.unsplash.com/photo-1590156576841-033939aa8c43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb3NtZXRpY3N8ZW58MXx8fHwxNzYxNjY0OTkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 10,
    isOnSale: true,
    fragranceFamily: "Amaderado",
    characteristics: [
      "Notas de salida: Lavanda, neroli",
      "Notas de corazón: Cedro, vetiver",
      "Notas de fondo: Almizque blanco, tonka",
      "Duración: 8-10 horas",
      "Concentración: Cologne Intense"
    ],
    details: "Velvet Musk es una fragancia versátil y sensual. Su suavidad aterciopelada la hace perfecta tanto para hombres como mujeres que buscan algo único."
  },
  {
    id: 6,
    name: "Citrus Imperial",
    description: "Frescura cítrica con bergamota y vetiver",
    price: 149,
    category: "Perfume",
    subcategory: "Hombre",
    brand: "Hermès",
    image: "https://images.unsplash.com/photo-1761659760494-32b921a2449f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlfGVufDF8fHx8MTc2MTY3NDc5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 25,
    isNew: true,
    fragranceFamily: "Cítrico",
    characteristics: [
      "Notas de salida: Bergamota, pomelo",
      "Notas de corazón: Vetiver, geranio",
      "Notas de fondo: Cedro, almizcle",
      "Duración: 6-7 horas",
      "Concentración: Eau de Toilette"
    ],
    details: "Citrus Imperial es la definición de frescura elegante. Ideal para el día a día, ofrece una experiencia cítrica vibrante con un toque amaderado."
  },
  // Relojes
  {
    id: 7,
    name: "Royal Time Chronograph",
    description: "Reloj suizo de lujo con cronógrafo de precisión",
    price: 3450,
    category: "Reloj",
    subcategory: "Hombre",
    brand: "Rolex",
    image: "https://images.unsplash.com/photo-1730757679771-b53e798846cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzYxNzAzNTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 3,
    isTrending: true,
    isNew: true,
    characteristics: [
      "Caja de acero inoxidable 42mm",
      "Movimiento automático suizo",
      "Resistente al agua hasta 100m",
      "Cristal de zafiro antirreflejos",
      "Garantía internacional 5 años"
    ],
    details: "El Royal Time Chronograph es una obra maestra de la relojería suiza. Con su movimiento automático de alta precisión y diseño atemporal, es la elección perfecta para el hombre distinguido."
  },
  {
    id: 8,
    name: "Diamond Classic",
    description: "Elegante reloj con diamantes en bisel de oro blanco",
    price: 5890,
    originalPrice: 6500,
    category: "Reloj",
    subcategory: "Mujer",
    brand: "Cartier",
    image: "https://images.unsplash.com/photo-1742631193849-acc045ea5890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHdhdGNoJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjE3OTEyMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 2,
    isOnSale: true,
    isTrending: true,
    characteristics: [
      "Caja de oro blanco 18k 32mm",
      "46 diamantes en bisel (0.8ct)",
      "Movimiento de cuarzo suizo",
      "Resistente al agua hasta 30m",
      "Correa de piel genuina"
    ],
    details: "Diamond Classic representa la máxima expresión de elegancia. Sus diamantes finamente engastados y su diseño refinado lo convierten en una joya atemporal."
  },
  {
    id: 9,
    name: "Sport Master Pro",
    description: "Reloj deportivo de lujo con múltiples funciones",
    price: 2890,
    category: "Reloj",
    subcategory: "Hombre",
    brand: "TAG Heuer",
    image: "https://images.unsplash.com/photo-1702865053958-71ec751c4118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2xleCUyMHdhdGNoJTIwbHV4dXJ5fGVufDF8fHx8MTc2MTc5MTIzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 7,
    isNew: true,
    characteristics: [
      "Caja de titanio 44mm",
      "Cronógrafo táquimetro",
      "Resistente al agua hasta 300m",
      "Correa de caucho deportivo",
      "Movimiento automático certificado"
    ],
    details: "Sport Master Pro combina rendimiento deportivo con lujo refinado. Diseñado para los amantes de la aventura que no renuncian al estilo."
  },
  {
    id: 10,
    name: "Heritage Automatic",
    description: "Reloj clásico con movimiento visible",
    price: 4200,
    category: "Reloj",
    subcategory: "Hombre",
    brand: "Omega",
    image: "https://images.unsplash.com/photo-1730757679771-b53e798846cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzYxNzAzNTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 5,
    isTrending: true,
    characteristics: [
      "Caja de acero y oro rosa 40mm",
      "Fondo transparente con movimiento visible",
      "Reserva de marcha 48 horas",
      "Cristal de zafiro ambos lados",
      "Correa de piel de cocodrilo"
    ],
    details: "Heritage Automatic es un tributo a la tradición relojera. Su diseño clásico y movimiento visible lo convierten en una pieza de colección."
  },
  {
    id: 11,
    name: "Moonlight Elegance",
    description: "Reloj femenino con fase lunar y madreperla",
    price: 3750,
    originalPrice: 4200,
    category: "Reloj",
    subcategory: "Mujer",
    brand: "Patek Philippe",
    image: "https://images.unsplash.com/photo-1742631193849-acc045ea5890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHdhdGNoJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjE3OTEyMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 4,
    isOnSale: true,
    characteristics: [
      "Esfera de madreperla blanca",
      "Indicador de fase lunar",
      "Caja de acero 36mm",
      "12 diamantes en índices",
      "Movimiento automático"
    ],
    details: "Moonlight Elegance captura la magia de las fases lunares en un diseño sofisticado. Perfecta para la mujer que aprecia los detalles únicos."
  },
  {
    id: 12,
    name: "Carbon Elite",
    description: "Reloj ultra moderno con caja de fibra de carbono",
    price: 3200,
    category: "Reloj",
    subcategory: "Unisex",
    brand: "Hublot",
    image: "https://images.unsplash.com/photo-1702865053958-71ec751c4118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2xleCUyMHdhdGNoJTIwbHV4dXJ5fGVufDF8fHx8MTc2MTc5MTIzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stock: 6,
    isNew: true,
    isTrending: true,
    characteristics: [
      "Caja de fibra de carbono 45mm",
      "Movimiento esqueleto visible",
      "Resistente al agua hasta 100m",
      "Correa de caucho premium",
      "Diseño futurista ultraligero"
    ],
    details: "Carbon Elite representa la vanguardia del diseño relojero. Su construcción en fibra de carbono y diseño esqueleto lo hacen único e inconfundible."
  }
];

export const brands = [
  "Chanel",
  "Dior",
  "Tom Ford",
  "Guerlain",
  "Jo Malone",
  "Hermès",
  "Rolex",
  "Cartier",
  "TAG Heuer",
  "Omega",
  "Patek Philippe",
  "Hublot"
];

export const fragranceFamilies = [
  "Oriental",
  "Cítrico",
  "Floral",
  "Amaderado"
];