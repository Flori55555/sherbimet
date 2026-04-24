export interface Service {
  name: string;
  category: string;
  city: string;
  phone: string;
}

export const services: Service[] = [
  {
    name: "Elektricist AL",
    category: "Elektricist",
    city: "Tiranë",
    phone: "+355699720669",
  },
  {
    name: "Hydro Service",
    category: "Hidraulik",
    city: "Durrës",
    phone: "+355694452233",
  },
  {
    name: "Elektro Pro",
    category: "Elektricist",
    city: "Shkodër",
    phone: "+355695123456",
  },
  {
    name: "Ujësjellësi Plus",
    category: "Hidraulik",
    city: "Tiranë",
    phone: "+355696789012",
  },
  {
    name: "Auto Fix",
    category: "Mekanik",
    city: "Vlorë",
    phone: "+355697345678",
  },
  {
    name: "Motor Service",
    category: "Mekanik",
    city: "Tiranë",
    phone: "+355698901234",
  },
  {
    name: "Clean Home",
    category: "Pastrim",
    city: "Durrës",
    phone: "+355692345678",
  },
  {
    name: "Brishtë Pastrim",
    category: "Pastrim",
    city: "Tiranë",
    phone: "+355693456789",
  },
  {
    name: "Klima Expert",
    category: "Kondicioner",
    city: "Tiranë",
    phone: "+355694567890",
  },
  {
    name: "Fresh Air AC",
    category: "Kondicioner",
    city: "Sarandë",
    phone: "+355695678901",
  },
  {
    name: "Rrjeti Elektrik",
    category: "Elektricist",
    city: "Elbasan",
    phone: "+355696789012",
  },
  {
    name: "Tubat e Artë",
    category: "Hidraulik",
    city: "Fier",
    phone: "+355697890123",
  },
  {
    name: "Garazh 24",
    category: "Mekanik",
    city: "Korçë",
    phone: "+355698901234",
  },
  {
    name: "Shkëlqim Pastrim",
    category: "Pastrim",
    city: "Shkodër",
    phone: "+355699012345",
  },
  {
    name: "Cool Breeze",
    category: "Kondicioner",
    city: "Durrës",
    phone: "+355691234567",
  },
];

export const categories = [
  "Elektricist",
  "Hidraulik",
  "Mekanik",
  "Pastrim",
  "Kondicioner",
] as const;

export const cities = [...new Set(services.map((s) => s.city))].sort();
