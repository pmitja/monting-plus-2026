/** Company facts shared by every locale. */

export const sharedContact = {
  phone: "+386 31 711 346",
  whatsapp: "+386 31 711 346",
  email: "info@monting-plus.eu",
  managingDirector: "Miroslav Milincic",
};

export const companyName = "Monting Plus d.o.o.";
export const vatNumber = "SI56273703";
export const street = "Krajgerjeva ulica 19D";
export const town = "2230 Lenart v Slov. Goricah";
export const copyright = "© Monting Plus d.o.o. 2026";

export const tel = (phone: string) => `tel:${phone.replaceAll(" ", "")}`;
export const whatsapp = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;
