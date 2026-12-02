import type { Random } from "./random.js";

export interface Ubigeo {
  /** Six-digit INEI code of the district. */
  readonly code: string;
  readonly department: string;
  readonly province: string;
  readonly district: string;
}

/** Capital district of each department, coded as department plus 0101. */
export const DEPARTMENT_CAPITALS: readonly Ubigeo[] = [
  { code: "010101", department: "Amazonas", province: "Chachapoyas", district: "Chachapoyas" },
  { code: "020101", department: "Áncash", province: "Huaraz", district: "Huaraz" },
  { code: "030101", department: "Apurímac", province: "Abancay", district: "Abancay" },
  { code: "040101", department: "Arequipa", province: "Arequipa", district: "Arequipa" },
  { code: "050101", department: "Ayacucho", province: "Huamanga", district: "Ayacucho" },
  { code: "060101", department: "Cajamarca", province: "Cajamarca", district: "Cajamarca" },
  { code: "070101", department: "Callao", province: "Callao", district: "Callao" },
  { code: "080101", department: "Cusco", province: "Cusco", district: "Cusco" },
  {
    code: "090101",
    department: "Huancavelica",
    province: "Huancavelica",
    district: "Huancavelica",
  },
  { code: "100101", department: "Huánuco", province: "Huánuco", district: "Huánuco" },
  { code: "110101", department: "Ica", province: "Ica", district: "Ica" },
  { code: "120101", department: "Junín", province: "Huancayo", district: "Huancayo" },
  { code: "130101", department: "La Libertad", province: "Trujillo", district: "Trujillo" },
  { code: "140101", department: "Lambayeque", province: "Chiclayo", district: "Chiclayo" },
  { code: "150101", department: "Lima", province: "Lima", district: "Lima" },
  { code: "160101", department: "Loreto", province: "Maynas", district: "Iquitos" },
  { code: "170101", department: "Madre de Dios", province: "Tambopata", district: "Tambopata" },
  { code: "180101", department: "Moquegua", province: "Mariscal Nieto", district: "Moquegua" },
  { code: "190101", department: "Pasco", province: "Pasco", district: "Chaupimarca" },
  { code: "200101", department: "Piura", province: "Piura", district: "Piura" },
  { code: "210101", department: "Puno", province: "Puno", district: "Puno" },
  { code: "220101", department: "San Martín", province: "Moyobamba", district: "Moyobamba" },
  { code: "230101", department: "Tacna", province: "Tacna", district: "Tacna" },
  { code: "240101", department: "Tumbes", province: "Tumbes", district: "Tumbes" },
  { code: "250101", department: "Ucayali", province: "Coronel Portillo", district: "Callería" },
];

export function ubigeo(random: Random): Ubigeo {
  return random.pick(DEPARTMENT_CAPITALS);
}

/** Postal code of the capital; its first two digits are the INEI department. */
export function postalCode(place: Ubigeo): string {
  return `${place.code.slice(0, 2)}001`;
}
