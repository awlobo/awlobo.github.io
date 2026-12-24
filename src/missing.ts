import code from "./art/code.svg";
import fern from "./art/fern.svg";
import star from "./art/star.svg";
import { stickOn } from "./extras";

stickOn(document.querySelector<HTMLElement>(".missing")!, { star, code, fern });
