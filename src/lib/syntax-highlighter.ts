import { PrismLight } from "react-syntax-highlighter";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";

PrismLight.registerLanguage("python", python);
PrismLight.registerLanguage("typescript", typescript);

export const SyntaxHighlighter = PrismLight;
