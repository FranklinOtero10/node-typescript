import { findHeroById } from "./services/hero.service";



const hero = findHeroById(2);

console.log(hero?.name ?? 'Hero not found');

//? npx nodemon src/app node package execute