import { readFile } from "node:fs/promises";
import { DEPARTMENT_CAPITALS, isValidRuc } from "@abitechdev/openchasqui-data-es-pe";
import type { ApiModel, Operation } from "@abitechdev/openchasqui-plugin-kit";
import { describe, expect, it } from "vitest";
import { parseDocument } from "../../../src/core/index.js";
import { examplesGenerator } from "../../../src/plugins/generator-examples/index.js";
import { openApiLoader } from "../../../src/plugins/loader-openapi/index.js";

const reader = { readText: async () => "" };

async function petstore(data = "generic"): Promise<ApiModel> {
  const text = await readFile(
    new URL("../../../../../fixtures/petstore.yaml", import.meta.url),
    "utf8",
  );
  const model = await openApiLoader.load(parseDocument(text), { reader, options: {} });
  return examplesGenerator.generate(model, { reader, options: { data } });
}

function op(model: ApiModel, id: string): Operation {
  return model.operations.find((candidate) => candidate.id === id) as Operation;
}

const customer = {
  openapi: "3.1.0",
  info: { title: "Customers", version: "1" },
  paths: {
    "/customers": {
      post: {
        operationId: "createCustomer",
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  nombre: { type: "string" },
                  apellidos: { type: "string" },
                  nombreCompleto: { type: "string" },
                  apellidoPaterno: { type: "string" },
                  apellidoMaterno: { type: "string" },
                  correo: { type: "string" },
                  dni: { type: "string" },
                  ruc: { type: "string" },
                  telefono: { type: "string" },
                  ubigeo: { type: "string" },
                  departamento: { type: "string" },
                  distrito: { type: "string" },
                  codigo: { type: "string", maxLength: 3 },
                },
              },
            },
          },
        },
        responses: {},
      },
    },
  },
};

const PNG_PIXEL =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

const registration = {
  openapi: "3.1.0",
  info: { title: "Registration", version: "1" },
  paths: {
    "/registrations": {
      post: {
        operationId: "register",
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  country: { type: "string" },
                  departament: { type: "string" },
                  province: { type: "string" },
                  region: { type: "string" },
                  codigoPostal: { type: "string" },
                  accountNumber: { type: "string" },
                  accountNumberCci: { type: "string" },
                  fileBase64: { type: "string" },
                  documentPhotoFrontByte: { type: "string" },
                  motivo: { type: "string" },
                  estado: { type: "string" },
                  accion: { type: "string" },
                  contacto: { type: "string", format: "email" },
                  empresa: {
                    type: "object",
                    properties: {
                      ruc: { type: "string" },
                      name: { type: "string" },
                      tradeName: { type: "string" },
                    },
                  },
                },
              },
            },
          },
        },
        responses: {},
      },
    },
  },
};

async function registrationBody(data: string): Promise<Record<string, any>> {
  const loaded = await openApiLoader.load(registration, { reader, options: {} });
  const model = await examplesGenerator.generate(loaded, { reader, options: { data } });
  return op(model, "register").requestBody?.content[0]?.example as Record<string, any>;
}

describe("examplesGenerator", () => {
  it("fills Peruvian place, bank and file fields with values of the right format", async () => {
    const body = await registrationBody("es-pe");
    const place = DEPARTMENT_CAPITALS.find((capital) => capital.department === body.departament);

    expect(body.country).toBe("Perú");
    expect(place).toBeDefined();
    expect(body.province).toBe(place?.province);
    expect(body.region).toBe(body.departament);
    expect(body.codigoPostal).toBe(`${place?.code.slice(0, 2)}001`);
    expect(body.accountNumber).toMatch(/^\d{13}$/);
    expect(body.accountNumberCci).toMatch(/^\d{20}$/);
    expect(body.fileBase64).toBe(PNG_PIXEL);
    expect(body.documentPhotoFrontByte).toBe(PNG_PIXEL);
  });

  it("gives an email-format field the Peruvian person's address", async () => {
    const { contacto } = await registrationBody("es-pe");
    expect(contacto).toMatch(/^[a-z]+\.[a-z]+@example\.com$/);
    expect(contacto).not.toBe("jane.doe@example.com");
  });

  it("names a company after a company when the object carries a RUC", async () => {
    const peruvian = (await registrationBody("es-pe")).empresa;
    expect(peruvian.name).toMatch(/ S\.A\.C\.$/);
    expect(peruvian.tradeName).toBe(peruvian.name);
    expect((await registrationBody("generic")).empresa.name).toBe("Example S.A.C.");
  });

  it("leaves a visible placeholder where the value depends on the case", async () => {
    const body = await registrationBody("es-pe");
    expect(body.motivo).toBe("string");
    expect(body.estado).toBe("string");
    expect(body.accion).toBe("string");
  });

  it("keeps the examples the contract already declares", async () => {
    const model = await petstore();
    expect(op(model, "listPets").parameters[0]?.example).toBe(20);
    expect(op(model, "createPet").requestBody?.content[0]?.example).toEqual({
      name: "Fido",
      species: "dog",
    });
  });

  it("fills missing parameters with a value of their type or the first enum value", async () => {
    const model = await petstore();
    expect(op(model, "showPet").parameters.map((p) => p.example)).toEqual([1, "string"]);
    expect(op(model, "listPets").parameters[1]?.example).toBe("dog");
  });

  it("builds Peruvian data that keeps one person and place per object", async () => {
    const loaded = await openApiLoader.load(customer, { reader, options: {} });
    const model = await examplesGenerator.generate(loaded, { reader, options: { data: "es-pe" } });
    const body = op(model, "createCustomer").requestBody?.content[0]?.example as Record<
      string,
      string
    >;

    expect(body.nombreCompleto).toBe(`${body.nombre} ${body.apellidos}`);
    expect(body.apellidos).toBe(`${body.apellidoPaterno} ${body.apellidoMaterno}`);
    expect(body.dni).toMatch(/^[1-9]\d{7}$/);
    expect(isValidRuc(body.ruc ?? "")).toBe(true);
    expect(body.telefono).toMatch(/^9\d{8}$/);
    expect(DEPARTMENT_CAPITALS).toContainEqual(
      expect.objectContaining({
        code: body.ubigeo,
        department: body.departamento,
        district: body.distrito,
      }),
    );
    expect(body.correo?.endsWith("@example.com")).toBe(true);
    expect(
      body.correo?.startsWith(
        body.nombre
          ?.split(" ")[0]
          ?.normalize("NFD")
          .replace(/\p{Diacritic}/gu, "")
          .toLowerCase() ?? "?",
      ),
    ).toBe(true);
    expect(body.codigo?.length).toBeLessThanOrEqual(3);
  });

  it("produces the same examples on every run", async () => {
    expect(await petstore("es-pe")).toEqual(await petstore("es-pe"));
  });

  it("stops at recursive schemas instead of looping", async () => {
    const loaded = await petstore();
    const recursive: ApiModel = {
      ...loaded,
      operations: loaded.operations.map((operation) =>
        operation.id === "createPet"
          ? {
              ...operation,
              requestBody: {
                required: true,
                content: [
                  { mediaType: "application/json", schema: { $ref: "#/components/schemas/Pet" } },
                ],
              },
            }
          : operation,
      ),
    };

    const model = await examplesGenerator.generate(recursive, { reader, options: {} });
    const pet = op(model, "createPet").requestBody?.content[0]?.example as any;
    expect(pet).toMatchObject({ name: "Jane", species: "dog", id: 1 });
    expect(pet.owner.pets).toEqual([]);
  });
});
