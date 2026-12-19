import { useAppState } from "../lib/store";
import { mount } from "../mount";
import Study from "../pages/Study";

// Gün dönünce kart baştan kurulur
mount(() => <Study key={useAppState().day} />);
