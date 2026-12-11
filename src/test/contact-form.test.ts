import { describe, expect, it } from "vitest";
import { buildMailto, validateContact } from "@/components/portfolio/contact-form";

describe("formulaire de contact", () => {
  it("refuse un email invalide", () => {
    expect(validateContact({ name: "Awa", email: "awa@", message: "Bonjour, je vous écris." }).email).toBeTruthy();
  });
  it("accepte un formulaire complet", () => {
    expect(validateContact({ name: "Awa", email: "awa@mail.com", message: "Bonjour, je vous écris." })).toEqual({});
  });
  it("ouvre un mail vers la bonne adresse", () => {
    expect(buildMailto("x@y.com", { name: "Awa", email: "a@b.co", message: "Salut à toi" })).toMatch(/^mailto:x@y\.com\?subject=/);
  });
});
