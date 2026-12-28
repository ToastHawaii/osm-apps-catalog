import { plainText } from "@shared/utils/plainText";

export function getDelimiter(desc = "") {
  desc = plainText(desc);
  return desc
    ? desc.endsWith(".") || desc.endsWith("?") || desc.endsWith("!")
      ? " "
      : " – "
    : "";
}
