import { getTextDirection, normalizeText, LimitText } from "./common";

describe("Common Utils", () => {
  describe("getTextDirection", () => {
    it("should return 'rtl' for 'fa'", () => {
      expect(getTextDirection("fa")).toBe("rtl");
    });

    it("should return 'rtl' for 'ar'", () => {
      expect(getTextDirection("ar")).toBe("rtl");
    });

    it("should return 'ltr' for 'en'", () => {
      expect(getTextDirection("en")).toBe("ltr");
    });

    it("should return 'ltr' for other locales", () => {
      expect(getTextDirection("fr")).toBe("ltr");
    });
  });

  describe("normalizeText", () => {
    it("should normalize arabic characters to persian", () => {
      expect(normalizeText("ي")).toBe("ی");
      expect(normalizeText("ك")).toBe("ک");
    });
  });

  describe("LimitText", () => {
    it("should truncate text longer than maxLength", () => {
      expect(LimitText("Hello World", 5)).toBe("Hello...");
    });

    it("should return original text if shorter than maxLength", () => {
      expect(LimitText("Hello", 10)).toBe("Hello");
    });
  });
});
