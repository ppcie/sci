import atividades from '../../data/normativas/para/atividades.piloto.json' with {type:'json'};
import regras from '../../data/normativas/para/criterios.piloto.json' with {type:'json'};
import {criarMotor} from './motor.mjs';
export const motor = criarMotor(atividades,regras);
