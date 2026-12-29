// Elite Glam Studio PWA v2 Configuration
window.ELITE_CONFIG = {
  APP_VERSION: "v2.0.0",
  // Paste your Google Apps Script Web App URL here (ends with /exec)
  APPS_SCRIPT_URL: "",
  STUDIO_NAME: "Elite Glam Studio & Fancy Collections",
  BOUTIQUE_NAME: "Elite Designer Boutique",
  LOCATION_EN: "Syamala Nagar, near Abdulkalam Shadikhana, Guntur, AP",
  LOCATION_TE: "శ్యామల నగర్, అబ్దుల్ కలాం షాదీఖానా దగ్గర, గుంటూరు",
  WHATSAPP_PRIMARY: "916302682115",
  WHATSAPP_SECONDARY: "917013644335",
  LOYALTY_TARGET: 5,
  DEFAULT_ADMIN_PIN: "2026",
  // Smart Bridal & Festival Package Builder Items (customize prices anytime)
  PACKAGE_ITEMS: [
    { id: "hd_bridal", wing: "Parlour", te: "HD బ్రైడల్ మేకప్ & హెయిర్ స్టైల్", en: "HD Bridal Makeup & Hairstyling", price: 12000 },
    { id: "party_makeup", wing: "Parlour", te: "పార్టీ / ఈవెంట్ మేకప్ & శారీ డ్రేపింగ్", en: "Party / Event Makeup & Saree Draping", price: 3500 },
    { id: "gold_facial", wing: "Parlour", te: "రాయల్ గోల్డ్ / బ్రైడల్ గ్లో ఫేషియల్", en: "Royal Gold / Bridal Glow Facial", price: 1500 },
    { id: "maggam_blouse", wing: "Tailoring", te: "బ్రైడల్ మగ్గం వర్క్ బ్లౌజ్ స్టిచింగ్", en: "Bridal Maggam Work Blouse Stitching", price: 2500 },
    { id: "designer_blouse", wing: "Tailoring", te: "డిజైనర్ లైనింగ్ బ్లౌజ్ & టాసెల్స్", en: "Designer Lining Blouse & Tassels", price: 900 },
    { id: "lehenga_stitch", wing: "Tailoring", te: "కస్టమ్ లెహంగా / లాంగ్ ఫ్రాక్ స్టిచింగ్", en: "Custom Lehenga / Long Frock Stitching", price: 2200 },
    { id: "bridal_jewellery", wing: "Jewellery", te: "1-గ్రామ్ గోల్డ్ బ్రైడల్ సెట్ (రెంట్ / సేల్)", en: "1-Gram Gold Bridal Jewellery Set", price: 3000 },
    { id: "hip_belt_bangles", wing: "Jewellery", te: "వడ్డాణం & మ్యాచింగ్ బ్రైడల్ బ్యాంగిల్స్", en: "Vaddanam & Matching Bridal Bangles", price: 1200 }
  ],
  COMBO_DISCOUNT_3WINGS_PCT: 10,
  GALLERY_ITEMS: [
    { img: "./assets/bridal-1.jpg", tag: "PARLOUR", titleTe: "సంగీత గారి బ్రైడల్ మేకప్", titleEn: "Signature Bridal Makeup by Sameera", fallbackIcon: "💄" },
    { img: "./assets/blouse-1.jpg", tag: "BOUTIQUE", titleTe: "మగ్గం & డిజైనర్ బ్లౌజులు", titleEn: "Maggam & Designer Blouses", fallbackIcon: "✂️" },
    { img: "./assets/jewellery-1.jpg", tag: "JEWELLERY", titleTe: "1-గ్రామ్ గోల్డ్ & ఫ్యాన్సీ", titleEn: "1-Gram Gold & Bridal Sets", fallbackIcon: "💎" }
  ],
  SPIN_PRIZES: [
    { label: "₹100 OFF Facial", labelTe: "ఫేషియల్ ₹100 తగ్గింపు", color: "#D4AF37", text: "#0B090E" },
    { label: "Free Eyebrows", labelTe: "ఉచిత ఐబ్రోస్", color: "#2A1F3D", text: "#F3D36B" },
    { label: "10% OFF Jewellery", labelTe: "జ్యువెలరీ 10% ఆఫ్", color: "#B8860B", text: "#FFFFFF" },
    { label: "₹150 OFF Blouse", labelTe: "బ్లౌజ్ ₹150 తగ్గింపు", color: "#3A2857", text: "#F8F2E6" },
    { label: "+1 Bonus Stamp", labelTe: "+1 బోనస్ స్టాంప్", color: "#E6C15A", text: "#0B090E" },
    { label: "Free Hair Spa", labelTe: "ఉచిత హెయిర్ స్పా", color: "#1E162B", text: "#C5A3FF" }
  ]
};
