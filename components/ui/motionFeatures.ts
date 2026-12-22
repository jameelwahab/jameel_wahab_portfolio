// Animation features for <LazyMotion>, split into their own chunk so they
// load after the page is interactive instead of in the initial bundle.
import { domAnimation } from "framer-motion";

export default domAnimation;
