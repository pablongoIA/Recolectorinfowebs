/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  Camera, 
  Type, 
  Share2, 
  Lightbulb, 
  Palette, 
  Sparkles,
  MapPin,
  Store,
  MessageSquare,
  Copy,
  Send
} from 'lucide-react';
import { cn } from './lib/utils';

type FormData = {
  businessName: string;
  ownerName: string;
  address: string;
  phone: string;
  email: string;
  schedule: string;
  wantsMap: boolean;
  
  photoLogo: boolean;
  photoFacade: boolean;
  photoProducts: boolean;
  photoDecor: boolean;
  photoSupplies: boolean;
  photoTeam: boolean;
  photoOther: string;

  history: string;
  specialty: string;
  productsList: string;
  catchphrase: string;

  instagram: string;
  facebook: string;
  tiktok: string;
  youtube: string;

  inspirationUrl: string;
  inspirationLikes: string;

  colorLikes: string;
  colorDislikes: string;

  featShipping: boolean;
  featPrices: boolean;
  featHolidays: boolean;
  featBlog: boolean;
  featGiftCard: boolean;
  featTestimonials: boolean;
  featWhatsappBtn: boolean;
  featGoogleMap: boolean;
  featGallery: boolean;
  featPdfCatalog: boolean;
  featSearch: boolean;
  featOther: string;
};

const initialData: FormData = {
  businessName: '', ownerName: '', address: '', phone: '', email: '', schedule: '', wantsMap: false,
  photoLogo: false, photoFacade: false, photoProducts: false, photoDecor: false, photoSupplies: false, photoTeam: false, photoOther: '',
  history: '', specialty: '', productsList: '', catchphrase: '',
  instagram: '', facebook: '', tiktok: '', youtube: '',
  inspirationUrl: '', inspirationLikes: '',
  colorLikes: '', colorDislikes: '',
  featShipping: false, featPrices: false, featHolidays: false, featBlog: false, featGiftCard: false, featTestimonials: false, featWhatsappBtn: false, featGoogleMap: false, featGallery: false, featPdfCatalog: false, featSearch: false, featOther: '',
};

const STEPS = [
  { id: 'intro', title: 'INICIO', icon: Store },
  { id: 'basic', title: 'DATOS BÁSICOS', icon: MessageSquare },
  { id: 'photos', title: 'IMÁGENES', icon: Camera },
  { id: 'texts', title: 'TEXTOS', icon: Type },
  { id: 'socials', title: 'REDES', icon: Share2 },
  { id: 'inspo', title: 'INSPIRACIÓN', icon: Lightbulb },
  { id: 'colors', title: 'COLORES', icon: Palette },
  { id: 'extras', title: 'EXTRAS', icon: Sparkles },
  { id: 'finish', title: 'LISTO', icon: CheckCircle },
];

export default function App() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);

  const updateData = (fields: Partial<FormData>) => {
    setData(prev => ({ ...prev, ...fields }));
  };

  const nextStep = () => setStep(s => Math.min(STEPS.length - 1, s + 1));
  const prevStep = () => setStep(s => Math.max(0, s - 1));

  const buildSummaryText = () => {
    return `
--- DATOS BÁSICOS ---
Nombre del Negocio: ${data.businessName}
Tu Nombre: ${data.ownerName}
Dirección: ${data.address}
Teléfono: ${data.phone}
Email: ${data.email}
Horario: ${data.schedule}
Mapa en la página: ${data.wantsMap ? 'Sí' : 'No'}

--- FOTOS ---
Logo: ${data.photoLogo ? 'Sí' : 'No'}
Fachada: ${data.photoFacade ? 'Sí' : 'No'}
Productos: ${data.photoProducts ? 'Sí' : 'No'}
Decoración: ${data.photoDecor ? 'Sí' : 'No'}
Insumos: ${data.photoSupplies ? 'Sí' : 'No'}
Equipo: ${data.photoTeam ? 'Sí' : 'No'}
Otra foto: ${data.photoOther}

--- TEXTOS ---
Historia: ${data.history}
Especialidad: ${data.specialty}
Lista de Productos:
${data.productsList}

Frase Portada: ${data.catchphrase}

--- REDES SOCIALES ---
Instagram: ${data.instagram}
Facebook: ${data.facebook}
TikTok: ${data.tiktok}
YouTube: ${data.youtube}

--- INSPIRACIÓN ---
URL web: ${data.inspirationUrl}
Lo que me gustó: ${data.inspirationLikes}

--- COLORES ---
Colores que me gustan: ${data.colorLikes}
Colores que NO me gustan: ${data.colorDislikes}

--- EXTRAS ---
Envíos: ${data.featShipping ? 'Sí' : 'No'}
Precios visibles: ${data.featPrices ? 'Sí' : 'No'}
Horario festivos: ${data.featHolidays ? 'Sí' : 'No'}
Blog tips: ${data.featBlog ? 'Sí' : 'No'}
Tarjetas regalo: ${data.featGiftCard ? 'Sí' : 'No'}
Testimonios: ${data.featTestimonials ? 'Sí' : 'No'}
Botón WhatsApp: ${data.featWhatsappBtn ? 'Sí' : 'No'}
Mapa Google: ${data.featGoogleMap ? 'Sí' : 'No'}
Galería grande: ${data.featGallery ? 'Sí' : 'No'}
Catálogo PDF: ${data.featPdfCatalog ? 'Sí' : 'No'}
Buscador: ${data.featSearch ? 'Sí' : 'No'}
Otras ideas: ${data.featOther}
`.trim();
  };

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      alert("Error al copiar al portapapeles.");
    }
  };

  const handleSendToN8n = async () => {
    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL || "https://agenteklipo-n8n.af8j8h.easypanel.host/webhook/survey-formulario";
    if (!webhookUrl) {
      alert("La URL de n8n no está configurada. Por favor, añádela en las variables de entorno.");
      return;
    }

    setIsSubmitting(true);
    setSubmitSuccess(null);
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitSuccess(true);
      } else {
        setSubmitSuccess(false);
      }
    } catch (error) {
      console.error(error);
      setSubmitSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  };


  // --- Reusable Brutalist Components ---
  const BrutalInput = ({ label, value, onChange, placeholder, type = 'text', helpText }: any) => (
    <div className="flex flex-col gap-2 mb-6">
      <label className="text-xl font-bold uppercase tracking-wider text-brutal-white">{label}</label>
      {helpText && <span className="text-sm font-mono text-gray-400 -mt-1">{helpText}</span>}
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-brutal-black border-4 border-brutal-white text-brutal-white p-4 font-mono text-lg focus:outline-none focus:border-brutal-red brutal-shadow transition-all"
      />
    </div>
  );

  const BrutalTextarea = ({ label, value, onChange, placeholder, helpText }: any) => (
    <div className="flex flex-col gap-2 mb-6">
      <label className="text-xl font-bold uppercase tracking-wider text-brutal-white">{label}</label>
      {helpText && <span className="text-sm font-mono text-gray-400 -mt-1">{helpText}</span>}
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full bg-brutal-black border-4 border-brutal-white text-brutal-white p-4 font-mono text-lg focus:outline-none focus:border-brutal-purple brutal-shadow transition-all resize-none"
      />
    </div>
  );

  const BrutalCheckbox = ({ label, checked, onChange, name }: any) => (
    <label className="flex items-center gap-4 p-4 border-4 border-transparent hover:border-brutal-white/20 transition-colors cursor-pointer group">
      <input
        type="checkbox"
        className="brutal-checkbox"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        name={name}
      />
      <span className="text-lg font-mono font-bold group-hover:text-brutal-red transition-colors select-none">{label}</span>
    </label>
  );

  // --- Step Renders ---
  const renderStepIntro = () => (
    <div className="flex flex-col items-center text-center space-y-8 py-12">
      <div className="inline-block p-4 border-8 border-brutal-red bg-brutal-purple brutal-shadow text-brutal-black mb-8 rotate-3">
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
          CREA TU VISIÓN
        </h1>
      </div>
      <p className="max-w-2xl text-xl md:text-2xl font-mono leading-relaxed border-l-4 border-brutal-red pl-6 text-left">
        Para poder crear una página web IMPRESIONANTE para tu negocio, necesito que me cuentes un poco sobre ti.
        <br/><br/>
        Olvídate de formularios aburridos. Responde con tus palabras, como si estuviéramos conversando. 🔥
      </p>
      <button 
        onClick={nextStep}
        className="mt-12 bg-brutal-red text-brutal-black border-4 border-brutal-white text-3xl font-black px-12 py-6 uppercase tracking-widest brutal-shadow brutal-shadow-hover transition-all flex items-center gap-4 hover:bg-white active:brutal-shadow-active"
      >
        COMENZAR <ArrowRight size={36} strokeWidth={3} />
      </button>
    </div>
  );

  const renderStepBasic = () => (
    <div className="space-y-6">
      <h2 className="text-4xl font-black mb-8 border-b-4 border-brutal-purple pb-4">DATOS BÁSICOS 📌</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
        <BrutalInput label="Nombre del Negocio" placeholder="Ej: Vivero del Rey Osorno" value={data.businessName} onChange={(v: string) => updateData({ businessName: v })} />
        <BrutalInput label="Tu Nombre" placeholder="Ej: María Pérez" value={data.ownerName} onChange={(v: string) => updateData({ ownerName: v })} helpText="(Dueño/a o encargado/a)" />
        <div className="md:col-span-2">
          <BrutalInput label="Dirección Exacta" placeholder="Calle, número, sector..." value={data.address} onChange={(v: string) => updateData({ address: v })} />
        </div>
        <BrutalInput label="Teléfono / WhatsApp" placeholder="Ej: +56 9 XXXX XXXX" value={data.phone} onChange={(v: string) => updateData({ phone: v })} />
        <BrutalInput label="Correo Electrónico" type="email" placeholder="Ej: contacto@minegocio.com" value={data.email} onChange={(v: string) => updateData({ email: v })} />
        <div className="md:col-span-2">
          <BrutalInput label="Horario de atención" placeholder="Ej: Lunes a sábado 9:00 - 18:00" value={data.schedule} onChange={(v: string) => updateData({ schedule: v })} />
        </div>
      </div>
      <div className="p-6 bg-brutal-white text-brutal-black mt-8 border-4 border-brutal-red font-bold">
        <BrutalCheckbox label="¿Quieres que aparezca un mapa con tu ubicación en la página?" checked={data.wantsMap} onChange={(v: boolean) => updateData({ wantsMap: v })} />
      </div>
    </div>
  );

  const renderStepPhotos = () => (
    <div className="space-y-6">
      <h2 className="text-4xl font-black mb-4 border-b-4 border-brutal-red pb-4">FOTOS E IMÁGENES 📸</h2>
      <p className="font-mono text-lg mb-8 text-gray-300">
        Las fotos son lo más importante. La gente quiere ver lo que ofreces. No te preocupes si no son profesionales, las del celular sirven. 
        <br/><span className="text-brutal-red font-bold">Marca lo que tienes listo para enviarme:</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#111] p-8 border-4 border-brutal-purple">
        <BrutalCheckbox label="Logo del negocio" checked={data.photoLogo} onChange={(v: boolean) => updateData({ photoLogo: v })} />
        <BrutalCheckbox label="Foto del local/fachada" checked={data.photoFacade} onChange={(v: boolean) => updateData({ photoFacade: v })} />
        <BrutalCheckbox label="Fotos de productos (Plantas/Flores)" checked={data.photoProducts} onChange={(v: boolean) => updateData({ photoProducts: v })} />
        <BrutalCheckbox label="Decoración o complementos" checked={data.photoDecor} onChange={(v: boolean) => updateData({ photoDecor: v })} />
        <BrutalCheckbox label="Insumos (Tierra, abonos, etc)" checked={data.photoSupplies} onChange={(v: boolean) => updateData({ photoSupplies: v })} />
        <BrutalCheckbox label="Foto tuya o del equipo" checked={data.photoTeam} onChange={(v: boolean) => updateData({ photoTeam: v })} />
      </div>
      
      <div className="mt-6">
        <BrutalInput label="Otra foto que quieras añadir" placeholder="Ej: Mascota del local..." value={data.photoOther} onChange={(v: string) => updateData({ photoOther: v })} />
      </div>
    </div>
  );

  const renderStepTexts = () => (
    <div className="space-y-6">
      <h2 className="text-4xl font-black mb-8 border-b-4 border-brutal-white pb-4 text-brutal-red">TEXTOS PARA LA PÁGINA 📝</h2>
      <p className="font-mono text-lg mb-8">Cuéntame con tus palabras. No necesitas escribir formal, ¡como si estuviéramos conversando! ☕</p>

      <BrutalTextarea 
        label="Historia del Negocio" 
        helpText="¿Cómo empezó? ¿Por qué haces lo que haces? Ej: 'Empecé con 10 maceteros en mi patio...'"
        placeholder="Escribe tu historia aquí..." 
        value={data.history} 
        onChange={(v: string) => updateData({ history: v })} 
      />
      
      <BrutalTextarea 
        label="¿Qué te hace especial?" 
        helpText="¿Qué te diferencia de otros? ¿Ofreces cosas difíciles de conseguir? ¿Envíos? ¿Asesorías?"
        placeholder="Lo que me hace diferente es..." 
        value={data.specialty} 
        onChange={(v: string) => updateData({ specialty: v })} 
      />

      <BrutalTextarea 
        label="Productos que vendes (Lista)" 
        helpText="Haz una lista sencilla de categorías. Ej: Suculentas, Árboles, Maceteros..."
        placeholder="- Producto 1&#10;- Producto 2" 
        value={data.productsList} 
        onChange={(v: string) => updateData({ productsList: v })} 
      />

      <BrutalInput 
        label="Frase para la portada" 
        helpText="Una frase corta que te guste. Ej: 'La naturaleza en tu hogar'"
        placeholder="Tu frase aquí..." 
        value={data.catchphrase} 
        onChange={(v: string) => updateData({ catchphrase: v })} 
      />
    </div>
  );

  const renderStepSocials = () => (
    <div className="space-y-6">
      <h2 className="text-4xl font-black mb-8 px-4 bg-brutal-white text-brutal-black inline-block -rotate-2">REDES SOCIALES 📱</h2>
      <div className="flex flex-col gap-8 max-w-2xl">
        <BrutalInput label="Instagram" placeholder="Ej: @minegocio" value={data.instagram} onChange={(v: string) => updateData({ instagram: v })} />
        <BrutalInput label="Facebook" placeholder="Ej: /MiNegocioOficial" value={data.facebook} onChange={(v: string) => updateData({ facebook: v })} />
        <BrutalInput label="TikTok" placeholder="Ej: @minegocio" value={data.tiktok} onChange={(v: string) => updateData({ tiktok: v })} />
        <BrutalInput label="YouTube" placeholder="Enlace a tu canal..." value={data.youtube} onChange={(v: string) => updateData({ youtube: v })} />
      </div>
    </div>
  );

  const renderStepInspo = () => (
    <div className="space-y-6">
      <h2 className="text-4xl font-black mb-8 border-b-4 border-brutal-purple pb-4">INSPIRACIÓN 🎨</h2>
      <p className="font-mono text-lg mb-8">¿Has visto alguna página que te haya gustado? Dime cuál y qué fue lo que te llamó la atención (colores, fotos, orden).</p>
      
      <BrutalInput 
        label="URL o nombre del sitio que te gusta" 
        placeholder="Ej: www.vivero-ejemplo.cl" 
        value={data.inspirationUrl} 
        onChange={(v: string) => updateData({ inspirationUrl: v })} 
      />
      
      <BrutalTextarea 
        label="¿Qué fue lo que más te gustó de esa página?" 
        placeholder="Me gustó mucho cómo mostraban las fotos y el color de fondo..." 
        value={data.inspirationLikes} 
        onChange={(v: string) => updateData({ inspirationLikes: v })} 
      />
    </div>
  );

  const renderStepColors = () => (
    <div className="space-y-6">
      <div className="bg-brutal-red p-6 brutal-shadow text-brutal-white mb-8 border-4 border-brutal-white -rotate-1">
        <h2 className="text-4xl font-black uppercase">Colores y Estilo Visual ✨</h2>
      </div>
      
      <BrutalTextarea 
        label="¿Qué colores representan tu negocio?" 
        helpText="Ej: Verde oscuro, amarillo, blanco, rojo, negro..."
        placeholder="Me gustaría que la página resalte en..." 
        value={data.colorLikes} 
        onChange={(v: string) => updateData({ colorLikes: v })} 
      />
      
      <BrutalInput 
        label="Colores que NO te gustan" 
        helpText="Ej: No me gusta el rosado, cero colores chillones..."
        placeholder="Evitemos usar..." 
        value={data.colorDislikes} 
        onChange={(v: string) => updateData({ colorDislikes: v })} 
      />
    </div>
  );

  const renderStepExtras = () => (
    <div className="space-y-6">
      <h2 className="text-4xl font-black mb-8 border-b-4 border-brutal-white pb-4">IDEAS EXTRA 🚀</h2>
      <p className="font-mono text-lg mb-8 text-brutal-red font-bold uppercase">Marca lo que te gustaría incluir en tu web para hacerla única:</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BrutalCheckbox label="🛵 Sección de ENVÍOS" checked={data.featShipping} onChange={(v: boolean) => updateData({ featShipping: v })} />
        <BrutalCheckbox label="💳 Precios visibles" checked={data.featPrices} onChange={(v: boolean) => updateData({ featPrices: v })} />
        <BrutalCheckbox label="🗓️ Horario de festivos" checked={data.featHolidays} onChange={(v: boolean) => updateData({ featHolidays: v })} />
        <BrutalCheckbox label="💡 Blog con tips" checked={data.featBlog} onChange={(v: boolean) => updateData({ featBlog: v })} />
        <BrutalCheckbox label="🎁 Tarjetas de regalo" checked={data.featGiftCard} onChange={(v: boolean) => updateData({ featGiftCard: v })} />
        <BrutalCheckbox label="⭐ Testimonios" checked={data.featTestimonials} onChange={(v: boolean) => updateData({ featTestimonials: v })} />
        <BrutalCheckbox label="📞 Botón WhatsApp" checked={data.featWhatsappBtn} onChange={(v: boolean) => updateData({ featWhatsappBtn: v })} />
        <BrutalCheckbox label="🗺️ Mapa de Google" checked={data.featGoogleMap} onChange={(v: boolean) => updateData({ featGoogleMap: v })} />
        <BrutalCheckbox label="🌐 Gran galería" checked={data.featGallery} onChange={(v: boolean) => updateData({ featGallery: v })} />
        <BrutalCheckbox label="📄 Catálogo PDF" checked={data.featPdfCatalog} onChange={(v: boolean) => updateData({ featPdfCatalog: v })} />
        <BrutalCheckbox label="🔍 Buscador" checked={data.featSearch} onChange={(v: boolean) => updateData({ featSearch: v })} />
      </div>

      <div className="mt-8">
        <BrutalInput label="Otra idea loca que tengas" placeholder="Escribe aquí..." value={data.featOther} onChange={(v: string) => updateData({ featOther: v })} />
      </div>
    </div>
  );

  const renderStepFinish = () => (
    <div className="flex flex-col items-center text-center space-y-8 py-12">
      <CheckCircle size={100} className="text-brutal-purple" strokeWidth={1.5} />
      <div className="bg-brutal-white text-brutal-black p-8 border-8 border-brutal-red brutal-shadow w-full max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-black uppercase mb-4">¡TODO LISTO!</h1>
        <p className="text-xl font-mono font-bold mb-8">
          Revisa y envía tus respuestas.
        </p>

        {/* Resumen section */}
        <div className="text-left bg-brutal-black text-brutal-white p-6 border-4 border-brutal-black max-h-96 overflow-y-auto mb-8 relative group">
          <button 
            onClick={handleCopyToClipboard}
            className="absolute top-4 right-4 bg-brutal-white text-brutal-black p-2 hover:bg-brutal-red hover:text-brutal-white transition-colors"
            title="Copiar todo"
          >
            {copied ? <CheckCircle size={20} /> : <Copy size={20} />}
          </button>
          <pre className="font-mono text-sm whitespace-pre-wrap">{buildSummaryText()}</pre>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => {
              const mailto = `mailto:correo@tudominio.com?subject=Datos para Web - ${data.businessName || 'Nuevo Cliente'}&body=${encodeURIComponent(buildSummaryText())}`;
              window.location.href = mailto;
            }}
            className="w-full md:w-auto bg-transparent text-brutal-black border-4 border-brutal-black text-xl font-black px-8 py-4 uppercase brutal-shadow-hover transition-all flex justify-center items-center gap-3 hover:bg-brutal-black hover:text-brutal-white"
          >
            ENVÍO POR CORREO <Share2 size={24} />
          </button>

          <button 
            onClick={handleSendToN8n}
            disabled={isSubmitting || submitSuccess === true}
            className={cn(
              "w-full md:w-auto text-brutal-white border-4 border-brutal-black text-xl font-black px-8 py-4 uppercase transition-all flex justify-center items-center gap-3",
              isSubmitting ? "bg-gray-500 cursor-not-allowed" : 
              submitSuccess === true ? "bg-green-600 cursor-default" : 
              "bg-brutal-purple hover:bg-brutal-red brutal-shadow-hover active:brutal-shadow-active"
            )}
          >
            {isSubmitting ? 'ENVIANDO...' : 
             submitSuccess === true ? '¡ENVIADO A N8N!' : 
             <>ENVIAR A N8N <Send size={24} /></>}
          </button>
        </div>

        {submitSuccess === false && (
          <p className="mt-4 text-brutal-red font-bold font-mono">
            Hubo un error al enviar. Asegúrate de que el webhook de n8n esté bien configurado en las variables de entorno.
          </p>
        )}
      </div>
    </div>
  );

  const stepRenders = [
    renderStepIntro,
    renderStepBasic,
    renderStepPhotos,
    renderStepTexts,
    renderStepSocials,
    renderStepInspo,
    renderStepColors,
    renderStepExtras,
    renderStepFinish
  ];

  const currentStepData = STEPS[step];
  const StepIcon = currentStepData.icon;

  return (
    <div className="min-h-screen bg-brutal-black selection:bg-brutal-red selection:text-brutal-white flex flex-col">
      {/* Top Progress Bar */}
      {step > 0 && step < STEPS.length - 1 && (
        <div className="w-full bg-brutal-black border-b-4 border-brutal-white flex shadow-[0_4px_0_#ff003c]">
          {STEPS.map((s, idx) => (
            <div 
              key={s.id} 
              className={cn(
                "flex-1 h-3 transition-colors",
                idx <= step ? "bg-brutal-red" : "bg-transparent",
                idx > 0 && "border-l border-brutal-white/20"
              )}
            />
          ))}
        </div>
      )}

      {/* Header Overlay */}
      {step > 0 && step < STEPS.length - 1 && (
        <header className="p-4 md:p-8 flex items-center justify-between pointer-events-none sticky top-0 z-10 w-full max-w-5xl mx-auto">
          <div className="flex items-center gap-3 bg-brutal-black/80 p-2 border-2 border-brutal-purple backdrop-blur-sm pointer-events-auto">
            <StepIcon className="text-brutal-purple" />
            <span className="font-black tracking-widest text-sm md:text-xl">{currentStepData.title}</span>
          </div>
          <span className="font-mono text-xl md:text-2xl font-bold bg-brutal-white text-brutal-black px-4 py-1 border-2 border-brutal-black pointer-events-auto">
            {step} / {STEPS.length - 2}
          </span>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden max-w-5xl w-full mx-auto p-4 md:p-8 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ x: 100, opacity: 0, scale: 0.95 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: -100, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex-1"
          >
            {stepRenders[step]()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      {step > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-brutal-black border-t-8 border-brutal-white z-20">
          <div className="max-w-5xl mx-auto p-4 md:p-6 flex justify-between items-center gap-4">
            <button
              onClick={prevStep}
              className={cn(
                "px-6 py-4 font-black uppercase text-lg md:text-xl border-4 transition-all flex items-center gap-2",
                step === 0 ? "opacity-0 pointer-events-none" : "bg-transparent text-brutal-white border-brutal-white hover:bg-brutal-white hover:text-brutal-black"
              )}
            >
              <ArrowLeft size={24} /> <span className="hidden sm:inline">ATRÁS</span>
            </button>
            
            {step < STEPS.length - 1 && (
              <button
                onClick={nextStep}
                className="bg-brutal-red text-brutal-black border-4 border-brutal-white px-8 py-4 font-black uppercase text-xl md:text-2xl flex items-center gap-3 brutal-shadow brutal-shadow-hover transition-all hover:bg-brutal-white active:brutal-shadow-active"
              >
                {step === STEPS.length - 2 ? 'FINALIZAR' : 'SIGUIENTE'} <ArrowRight size={28} />
              </button>
            )}
            
            {step === STEPS.length - 1 && (
              <button
                onClick={() => setStep(0)}
                className="text-brutal-white font-mono underline hover:text-brutal-red"
              >
                Volver al inicio
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
